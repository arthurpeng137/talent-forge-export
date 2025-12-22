import { db } from "./db";
import {
  programs, modules, tasks, submissions,
  type Program, type Module, type Task, type Submission,
  type InsertProgram, type InsertModule, type InsertTask, type InsertSubmission
} from "@shared/schema";
import { eq, desc } from "drizzle-orm";
import { authStorage, IAuthStorage } from "./replit_integrations/auth/storage";

export interface IStorage extends IAuthStorage {
  // Programs
  getPrograms(): Promise<Program[]>;
  getProgram(id: number): Promise<Program | undefined>;
  createProgram(program: InsertProgram): Promise<Program>;
  
  // Modules
  getModules(programId: number): Promise<Module[]>;
  createModule(module: InsertModule): Promise<Module>;

  // Tasks
  getTasks(): Promise<Task[]>;
  getTask(id: number): Promise<Task | undefined>;
  createTask(task: InsertTask): Promise<Task>;

  // Submissions
  createSubmission(submission: InsertSubmission): Promise<Submission>;
  getSubmissions(userId?: string): Promise<Submission[]>; // If userId provided, filter by candidate, else all (for partner)
  getSubmission(id: number): Promise<Submission | undefined>;
  updateSubmissionStatus(id: number, status: string, feedback?: string): Promise<Submission>;
}

export class DatabaseStorage implements IStorage {
  // Inherit auth storage methods
  getUser = authStorage.getUser.bind(authStorage);
  upsertUser = authStorage.upsertUser.bind(authStorage);

  // Programs
  async getPrograms(): Promise<Program[]> {
    return await db.select().from(programs);
  }

  async getProgram(id: number): Promise<Program | undefined> {
    const [program] = await db.select().from(programs).where(eq(programs.id, id));
    return program;
  }

  async createProgram(program: InsertProgram): Promise<Program> {
    const [newProgram] = await db.insert(programs).values(program).returning();
    return newProgram;
  }

  // Modules
  async getModules(programId: number): Promise<Module[]> {
    return await db.select().from(modules)
      .where(eq(modules.programId, programId))
      .orderBy(modules.order);
  }

  async createModule(module: InsertModule): Promise<Module> {
    const [newModule] = await db.insert(modules).values(module).returning();
    return newModule;
  }

  // Tasks
  async getTasks(): Promise<Task[]> {
    return await db.select().from(tasks).orderBy(desc(tasks.createdAt));
  }

  async getTask(id: number): Promise<Task | undefined> {
    const [task] = await db.select().from(tasks).where(eq(tasks.id, id));
    return task;
  }

  async createTask(task: InsertTask): Promise<Task> {
    const [newTask] = await db.insert(tasks).values(task).returning();
    return newTask;
  }

  // Submissions
  async createSubmission(submission: InsertSubmission): Promise<Submission> {
    const [newSubmission] = await db.insert(submissions).values(submission).returning();
    return newSubmission;
  }

  async getSubmissions(userId?: string): Promise<Submission[]> {
    if (userId) {
      return await db.select().from(submissions)
        .where(eq(submissions.candidateId, userId))
        .orderBy(desc(submissions.createdAt));
    }
    return await db.select().from(submissions).orderBy(desc(submissions.createdAt));
  }

  async getSubmission(id: number): Promise<Submission | undefined> {
    const [submission] = await db.select().from(submissions).where(eq(submissions.id, id));
    return submission;
  }

  async updateSubmissionStatus(id: number, status: string, feedback?: string): Promise<Submission> {
    const [updated] = await db.update(submissions)
      .set({ status, feedback })
      .where(eq(submissions.id, id))
      .returning();
    return updated;
  }
}

export const storage = new DatabaseStorage();
