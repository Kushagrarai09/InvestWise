import { Router } from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { z } from "zod";
import { prisma } from "../../lib/prisma";
import { env } from "../../config/env";
import { requireAuth } from "../../middleware/auth";

export const authRouter = Router();

const registerSchema = z.object({
  name: z.string().trim().min(2).max(80),
  email: z.string().trim().email().transform(v => v.toLowerCase()),
  password: z.string().min(10).max(100)
});

authRouter.post("/register", async (req, res, next) => {
  try {
    const input = registerSchema.parse(req.body);
    const existing = await prisma.user.findUnique({ where: { email: input.email } });
    if (existing) return res.status(409).json({ error: "An account with this email already exists" });
    const passwordHash = await bcrypt.hash(input.password, 12);
    const user = await prisma.user.create({
      data: { name: input.name, email: input.email, passwordHash },
      select: { id: true, name: true, email: true }
    });
    const accessToken = jwt.sign({}, env.JWT_ACCESS_SECRET, {
      subject: user.id,
      expiresIn: env.JWT_ACCESS_TTL as jwt.SignOptions["expiresIn"]
    });
    res.status(201).json({ user, accessToken });
  } catch (error) { next(error); }
});

authRouter.post("/login", async (req, res, next) => {
  try {
    const input = z.object({
      email: z.string().email().transform(v => v.toLowerCase()),
      password: z.string().min(1)
    }).parse(req.body);
    const user = await prisma.user.findUnique({ where: { email: input.email } });
    if (!user || !(await bcrypt.compare(input.password, user.passwordHash))) {
      return res.status(401).json({ error: "Invalid email or password" });
    }
    const accessToken = jwt.sign({}, env.JWT_ACCESS_SECRET, {
      subject: user.id,
      expiresIn: env.JWT_ACCESS_TTL as jwt.SignOptions["expiresIn"]
    });
    res.json({ user: { id: user.id, name: user.name, email: user.email }, accessToken });
  } catch (error) { next(error); }
});

authRouter.get("/me", requireAuth, async (req, res, next) => {
  try {
    const user = await prisma.user.findUnique({
      where: { id: req.userId },
      select: { id: true, name: true, email: true, createdAt: true }
    });
    if (!user) return res.status(404).json({ error: "User not found" });
    res.json({ user });
  } catch (error) { next(error); }
});