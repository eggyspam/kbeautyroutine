import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer } from "drizzle-orm/pg-core";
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

// Quiz and Routine Types
export interface QuizAnswer {
  questionId: string;
  answer: string;
  score?: number;
}

export interface SkinProfile {
  skinType: 'dry' | 'oily' | 'combination' | 'sensitive' | 'normal';
  concerns: string[];
  lifestyle: string;
  experience: string;
}

export interface RoutineStep {
  id: string;
  name: string;
  description: string;
  category: 'morning' | 'evening' | 'weekly';
  order: number;
  products: ProductRecommendation[];
}

export interface ProductRecommendation {
  id: string;
  name: string;
  brand: string;
  description: string;
  price?: string;
  why: string;
}

export interface KBeautyRoutine {
  id: string;
  skinProfile: SkinProfile;
  steps: RoutineStep[];
  createdAt: Date;
}

// Quiz data schema
export const quizQuestionSchema = z.object({
  id: z.string(),
  question: z.string(),
  type: z.enum(['single', 'multiple']),
  options: z.array(z.object({
    value: z.string(),
    label: z.string(),
    scores: z.record(z.number()).optional()
  })),
  category: z.string()
});

export type QuizQuestion = z.infer<typeof quizQuestionSchema>;