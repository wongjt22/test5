import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertInitiativeSchema } from "@shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {
  // Get all initiatives
  app.get("/api/initiatives", async (req, res) => {
    try {
      const initiatives = await storage.getInitiatives();
      res.json(initiatives);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch initiatives" });
    }
  });

  // Get single initiative
  app.get("/api/initiatives/:id", async (req, res) => {
    try {
      const initiative = await storage.getInitiative(req.params.id);
      if (!initiative) {
        return res.status(404).json({ message: "Initiative not found" });
      }
      res.json(initiative);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch initiative" });
    }
  });

  // Create new initiative
  app.post("/api/initiatives", async (req, res) => {
    try {
      const validatedData = insertInitiativeSchema.parse(req.body);
      const initiative = await storage.createInitiative(validatedData);
      res.status(201).json(initiative);
    } catch (error) {
      if (error instanceof Error) {
        res.status(400).json({ message: error.message });
      } else {
        res.status(500).json({ message: "Failed to create initiative" });
      }
    }
  });

  // Update initiative
  app.patch("/api/initiatives/:id", async (req, res) => {
    try {
      const updates = insertInitiativeSchema.partial().parse(req.body);
      const initiative = await storage.updateInitiative(req.params.id, updates);
      if (!initiative) {
        return res.status(404).json({ message: "Initiative not found" });
      }
      res.json(initiative);
    } catch (error) {
      if (error instanceof Error) {
        res.status(400).json({ message: error.message });
      } else {
        res.status(500).json({ message: "Failed to update initiative" });
      }
    }
  });

  // Delete initiative
  app.delete("/api/initiatives/:id", async (req, res) => {
    try {
      const success = await storage.deleteInitiative(req.params.id);
      if (!success) {
        return res.status(404).json({ message: "Initiative not found" });
      }
      res.status(204).send();
    } catch (error) {
      res.status(500).json({ message: "Failed to delete initiative" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
