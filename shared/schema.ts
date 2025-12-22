import { pgTable, text, serial, integer, boolean, timestamp, jsonb } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";
import { users } from "./models/auth";
import { relations } from "drizzle-orm";

export * from "./models/auth";

// Programs (Training tracks)
export const programs = pgTable("programs", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  description: text("description").notNull(),
  partnerId: text("partner_id"), // Optional: if a program is specific to a partner
  createdAt: timestamp("created_at").defaultNow(),
});

// Training Modules
export const modules = pgTable("modules", {
  id: serial("id").primaryKey(),
  programId: integer("program_id").references(() => programs.id).notNull(),
  title: text("title").notNull(),
  content: text("content").notNull(), // Markdown content
  order: integer("order").notNull(),
});

// Tasks (Real-world work)
export const tasks = pgTable("tasks", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  description: text("description").notNull(),
  programId: integer("program_id").references(() => programs.id), // Optional link to program
  partnerId: text("partner_id").references(() => users.id).notNull(), // Who posted it
  status: text("status").notNull().default("open"), // open, closed
  createdAt: timestamp("created_at").defaultNow(),
});

// Submissions
export const submissions = pgTable("submissions", {
  id: serial("id").primaryKey(),
  taskId: integer("task_id").references(() => tasks.id).notNull(),
  candidateId: text("candidate_id").references(() => users.id).notNull(),
  content: text("content").notNull(), // Submission text or URL
  status: text("status").notNull().default("pending"), // pending, approved, rejected
  feedback: text("feedback"),
  createdAt: timestamp("created_at").defaultNow(),
});

// Schemas
export const insertProgramSchema = createInsertSchema(programs).omit({ id: true, createdAt: true });
export const insertModuleSchema = createInsertSchema(modules).omit({ id: true });
export const insertTaskSchema = createInsertSchema(tasks).omit({ id: true, createdAt: true, status: true });
export const insertSubmissionSchema = createInsertSchema(submissions).omit({ id: true, createdAt: true, status: true, feedback: true });
export const reviewSubmissionSchema = z.object({
  status: z.enum(["approved", "rejected"]),
  feedback: z.string().optional(),
});

// Types
export type Program = typeof programs.$inferSelect;
export type Module = typeof modules.$inferSelect;
export type Task = typeof tasks.$inferSelect;
export type Submission = typeof submissions.$inferSelect;
export type InsertProgram = z.infer<typeof insertProgramSchema>;
export type InsertModule = z.infer<typeof insertModuleSchema>;
export type InsertTask = z.infer<typeof insertTaskSchema>;
export type InsertSubmission = z.infer<typeof insertSubmissionSchema>;
