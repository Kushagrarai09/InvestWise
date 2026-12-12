import express, { NextFunction, Request, Response } from "express";
import cors from "cors";
import helmet from "helmet";
import { ZodError } from "zod";
import { env } from "./config/env";
import { authRouter } from "./modules/auth/routes";
import { stocksRouter } from "./modules/stocks/routes";
import { portfoliosRouter } from "./modules/portfolios/routes";

export const app = express();
app.use(helmet());
app.use(cors({ origin: env.CORS_ORIGINS.split(",").map(v => v.trim()) }));
app.use(express.json({ limit: "1mb" }));

app.get("/health", (_req, res) => res.json({ status: "ok", service: "investwise-api" }));
app.use("/api/auth", authRouter);
app.use("/api/stocks", stocksRouter);
app.use("/api/portfolios", portfoliosRouter);
app.use((_req, res) => res.status(404).json({ error: "Route not found" }));

app.use((error: unknown, _req: Request, res: Response, _next: NextFunction) => {
  if (error instanceof ZodError) return res.status(400).json({ error: "Validation failed", details: error.flatten() });
  console.error(error);
  return res.status(500).json({ error: "Internal server error" });
});