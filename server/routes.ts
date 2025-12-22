import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";
import { setupAuth, registerAuthRoutes, isAuthenticated } from "./replit_integrations/auth";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  // Setup Auth FIRST
  await setupAuth(app);
  registerAuthRoutes(app);

  // Programs
  app.get(api.programs.list.path, async (req, res) => {
    const programs = await storage.getPrograms();
    res.json(programs);
  });

  app.get(api.programs.get.path, async (req, res) => {
    const program = await storage.getProgram(Number(req.params.id));
    if (!program) return res.status(404).json({ message: "Program not found" });
    res.json(program);
  });

  app.get(api.programs.modules.path, async (req, res) => {
    const modules = await storage.getModules(Number(req.params.id));
    res.json(modules);
  });

  // Tasks
  app.get(api.tasks.list.path, async (req, res) => {
    const tasks = await storage.getTasks();
    res.json(tasks);
  });

  app.post(api.tasks.create.path, isAuthenticated, async (req, res) => {
    try {
      const input = api.tasks.create.input.parse(req.body);
      const user = req.user as any;
      // In a real app, check if user is a partner
      const task = await storage.createTask({ ...input, partnerId: user.claims.sub });
      res.status(201).json(task);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({ message: err.errors[0].message });
      }
      res.status(500).json({ message: "Internal server error" });
    }
  });

  app.get(api.tasks.get.path, async (req, res) => {
    const task = await storage.getTask(Number(req.params.id));
    if (!task) return res.status(404).json({ message: "Task not found" });
    res.json(task);
  });

  // Submissions
  app.post(api.submissions.create.path, isAuthenticated, async (req, res) => {
    try {
      const { content } = req.body;
      const user = req.user as any;
      const taskId = Number(req.params.taskId);
      
      const submission = await storage.createSubmission({
        taskId,
        candidateId: user.claims.sub,
        content,
      });
      res.status(201).json(submission);
    } catch (err) {
      res.status(500).json({ message: "Internal server error" });
    }
  });

  app.get(api.submissions.list.path, isAuthenticated, async (req, res) => {
    const user = req.user as any;
    // Simplification: if query param 'all' is true, return all (Partner view), else return own (Candidate view)
    // For now, just return all if needed, or filter by user.
    // Let's assume the frontend decides what to show, but for security:
    // Ideally we check roles.
    const submissions = await storage.getSubmissions(); // Returns all. 
    res.json(submissions);
  });

  app.patch(api.submissions.review.path, isAuthenticated, async (req, res) => {
    try {
      const { status, feedback } = req.body;
      const submission = await storage.updateSubmissionStatus(Number(req.params.id), status, feedback);
      res.json(submission);
    } catch (err) {
      res.status(500).json({ message: "Internal server error" });
    }
  });

  // Seed data
  await seedDatabase();

  return httpServer;
}

async function seedDatabase() {
  const existingPrograms = await storage.getPrograms();
  if (existingPrograms.length === 0) {
    console.log("Seeding database...");
    
    // Create Seed User (Partner)
    const partnerId = "seed_partner_id";
    await storage.upsertUser({
      id: partnerId,
      email: "partner@example.com",
      firstName: "Demo",
      lastName: "Partner",
      profileImageUrl: null,
    });
    
    // Create Program
    const prog = await storage.createProgram({
      title: "Data Center Operations Readiness",
      description: "Prepare for a career in data center management. Covers basic networking, hardware maintenance, and safety protocols.",
      partnerId: partnerId,
    });

    // Create Modules
    await storage.createModule({
      programId: prog.id,
      title: "Module 1: Safety First",
      content: "# Safety Protocols\n\nAlways wear PPE. Follow lock-out tag-out procedures.",
      order: 1,
    });
    await storage.createModule({
      programId: prog.id,
      title: "Module 2: Server Hardware",
      content: "# Server Components\n\nCPU, RAM, Storage, PSU. How to replace a hot-swappable drive.",
      order: 2,
    });

    // Create Task
    
    await storage.createTask({
      title: "Audit Server Rack 4B",
      description: "Complete a full inventory audit of Rack 4B. Verify serial numbers against the log.",
      partnerId: partnerId,
      programId: prog.id,
    });

    await storage.createTask({
      title: "Update Firmware Log",
      description: "Check the firmware version of all switch units in Zone A and update the central log.",
      partnerId: partnerId,
      programId: prog.id,
    });

    console.log("Database seeded!");
  }
}
