import { sql } from "drizzle-orm";
import { pgTable, text, varchar } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;

export const predictionRequestSchema = z.object({
  soilMoisture: z.number().min(0).max(100),
  nitrogen: z.number().min(0).max(200),
  phosphorus: z.number().min(0).max(200),
  potassium: z.number().min(0).max(200),
  cropType: z.enum(["wheat", "corn", "rice", "soybean", "cotton", "potato", "tomato"]),
  acreage: z.number().min(0.1).max(10000),
  predictionType: z.enum(["fertilizer", "water", "both"]),
  unitSystem: z.enum(["metric", "imperial"]).default("metric"),
  temperature: z.number().min(-20).max(50).optional(),
  rainfall: z.number().min(0).max(500).optional(),
});

export type PredictionRequest = z.infer<typeof predictionRequestSchema>;

export const predictionResponseSchema = z.object({
  fertilizer: z.object({
    value: z.number(),
    unit: z.string(),
    totalValue: z.number(),
    totalUnit: z.string(),
    currentValue: z.number(),
    nitrogenValue: z.number(),
    phosphorusValue: z.number(),
    potassiumValue: z.number(),
    severity: z.enum(["low", "medium", "high"]),
    recommendation: z.string(),
  }).optional(),
  water: z.object({
    value: z.number(),
    unit: z.string(),
    totalValue: z.number(),
    totalUnit: z.string(),
    currentValue: z.number(),
    severity: z.enum(["low", "medium", "high"]),
    recommendation: z.string(),
  }).optional(),
  alerts: z.array(z.object({
    type: z.enum(["warning", "info", "danger"]),
    message: z.string(),
  })),
  confidence: z.number(),
});

export type PredictionResponse = z.infer<typeof predictionResponseSchema>;
