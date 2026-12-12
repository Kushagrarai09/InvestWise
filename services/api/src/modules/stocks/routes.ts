import { Router } from "express";
import { prisma } from "../../lib/prisma";

export const stocksRouter = Router();

// Starter catalogue only. Prices are illustrative DEMO values, not live quotes.
const demoPrices: Record<string, number> = {
  RELIANCE: 1280, TCS: 3650, HDFCBANK: 1710, INFY: 1540, ICICIBANK: 1320, ITC: 435
};

stocksRouter.get("/", async (_req, res, next) => {
  try {
    const stocks = await prisma.stock.findMany({ orderBy: { symbol: "asc" } });
    res.json({ data: stocks.map(s => ({ ...s, demoPrice: demoPrices[s.symbol] ?? null, priceType: "DEMO" })) });
  } catch (error) { next(error); }
});

stocksRouter.get("/:symbol", async (req, res, next) => {
  try {
    const symbol = req.params.symbol.toUpperCase();
    const stock = await prisma.stock.findUnique({ where: { symbol } });
    if (!stock) return res.status(404).json({ error: "Stock not found" });
    res.json({ data: { ...stock, demoPrice: demoPrices[symbol] ?? null, priceType: "DEMO" } });
  } catch (error) { next(error); }
});