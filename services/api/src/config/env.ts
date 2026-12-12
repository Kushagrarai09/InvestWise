import dotenv from "dotenv";
import { z } from "zod";

dotenv.config({ path: "../../.env" });
dotenv.config();

const schema = z.object({
  PORT: z.coerce.number().default(4000),
  DATABASE_URL: z.string().min(1),
  JWT_ACCESS_SECRET: z.string().min(32, "JWT_ACCESS_SECRET must contain at least 32 characters"),
  JWT_ACCESS_TTL: z.string().default("15m"),
  CORS_ORIGINS: z.string().default("http://localhost:3000,http://localhost:3001")
});
export const env = schema.parse(process.env);