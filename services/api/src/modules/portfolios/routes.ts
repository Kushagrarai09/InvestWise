import { Router } from "express";
import { z } from "zod";
import { TransactionType } from "@prisma/client";
import { prisma } from "../../lib/prisma";
import { requireAuth } from "../../middleware/auth";

export const portfoliosRouter = Router();
portfoliosRouter.use(requireAuth);

portfoliosRouter.get("/", async (req, res, next) => {
  try {
    const portfolios = await prisma.portfolio.findMany({
      where: { userId: req.userId },
      include: { _count: { select: { transactions: true } } },
      orderBy: { createdAt: "desc" }
    });
    res.json({ data: portfolios });
  } catch (error) { next(error); }
});

portfoliosRouter.post("/", async (req, res, next) => {
  try {
    const input = z.object({
      name: z.string().trim().min(2).max(80),
      description: z.string().max(300).optional()
    }).parse(req.body);
    const portfolio = await prisma.portfolio.create({
      data: { ...input, userId: req.userId! }
    });
    res.status(201).json({ data: portfolio });
  } catch (error) { next(error); }
});

portfoliosRouter.get("/:id", async (req, res, next) => {
  try {
    const portfolio = await prisma.portfolio.findFirst({
      where: { id: req.params.id, userId: req.userId },
      include: {
        transactions: {
          include: { stock: true },
          orderBy: { tradedAt: "desc" }
        }
      }
    });
    if (!portfolio) return res.status(404).json({ error: "Portfolio not found" });
    res.json({ data: portfolio });
  } catch (error) { next(error); }
});

const transactionSchema = z.object({
  symbol: z.string().trim().min(1).max(30).transform(v => v.toUpperCase()),
  type: z.nativeEnum(TransactionType),
  quantity: z.number().positive().max(1_000_000),
  price: z.number().positive().max(10_000_000),
  charges: z.number().min(0).default(0),
  tradedAt: z.string().datetime().optional(),
  notes: z.string().max(500).optional()
});

portfoliosRouter.post("/:id/transactions", async (req, res, next) => {
  try {
    const input = transactionSchema.parse(req.body);
    const portfolio = await prisma.portfolio.findFirst({
      where: { id: req.params.id, userId: req.userId },
      select: { id: true }
    });
    if (!portfolio) return res.status(404).json({ error: "Portfolio not found" });
    const stock = await prisma.stock.findUnique({ where: { symbol: input.symbol } });
    if (!stock) return res.status(404).json({ error: "Unknown stock symbol. Add it to the stock catalogue first." });

    if (input.type === "SELL") {
      const previous = await prisma.transaction.findMany({
        where: { portfolioId: portfolio.id, stockId: stock.id },
        orderBy: { tradedAt: "asc" }
      });
      let quantityHeld = 0;
      for (const tx of previous) quantityHeld += tx.type === "BUY" ? Number(tx.quantity) : -Number(tx.quantity);
      if (input.quantity > quantityHeld) {
        return res.status(400).json({ error: `Cannot sell ${input.quantity} shares; available quantity is ${quantityHeld}.` });
      }
    }

    const transaction = await prisma.transaction.create({
      data: {
        portfolioId: portfolio.id,
        stockId: stock.id,
        type: input.type,
        quantity: input.quantity,
        price: input.price,
        charges: input.charges,
        tradedAt: input.tradedAt ? new Date(input.tradedAt) : new Date(),
        notes: input.notes
      },
      include: { stock: true }
    });
    res.status(201).json({ data: transaction });
  } catch (error) { next(error); }
});

portfoliosRouter.get("/:id/holdings", async (req, res, next) => {
  try {
    const portfolio = await prisma.portfolio.findFirst({
      where: { id: req.params.id, userId: req.userId },
      include: {
        transactions: {
          include: { stock: true },
          orderBy: { tradedAt: "asc" }
        }
      }
    });
    if (!portfolio) return res.status(404).json({ error: "Portfolio not found" });

    const positions = new Map<string, {
      symbol: string; companyName: string; quantity: number; netCost: number
    }>();
    for (const tx of portfolio.transactions) {
      const key = tx.stock.symbol;
      const position = positions.get(key) ?? {
        symbol: key, companyName: tx.stock.companyName, quantity: 0, netCost: 0
      };
      const q = Number(tx.quantity);
      const gross = q * Number(tx.price);
      if (tx.type === "BUY") {
        position.netCost += gross + Number(tx.charges);
        position.quantity += q;
      } else {
        // Educational MVP baseline: weighted-average cost for shares sold.
        const averageCost = position.quantity > 0 ? position.netCost / position.quantity : 0;
        position.netCost -= averageCost * q;
        position.quantity -= q;
      }
      positions.set(key, position);
    }
    const data = [...positions.values()]
      .filter(p => p.quantity > 0)
      .map(p => ({
        ...p,
        averageCost: p.quantity ? p.netCost / p.quantity : 0,
        investedValue: p.netCost,
        priceType: "DEMO_MARKET_PRICE_NOT_CONNECTED"
      }));
    res.json({
      data,
      note: "Connect a licensed market-data provider to calculate live market value and unrealized P&L."
    });
  } catch (error) { next(error); }
});