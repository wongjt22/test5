import { type Initiative, type InsertInitiative } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getInitiatives(): Promise<Initiative[]>;
  getInitiative(id: string): Promise<Initiative | undefined>;
  createInitiative(initiative: InsertInitiative): Promise<Initiative>;
  updateInitiative(id: string, updates: Partial<InsertInitiative>): Promise<Initiative | undefined>;
  deleteInitiative(id: string): Promise<boolean>;
}

export class MemStorage implements IStorage {
  private initiatives: Map<string, Initiative>;

  constructor() {
    this.initiatives = new Map();
    
    // Add some initial data
    const sampleInitiatives: Initiative[] = [
      {
        id: "1",
        title: "Mobile App Redesign",
        description: "Complete overhaul of mobile user experience with new design system",
        team: "Engineering",
        priority: "High",
        quarter: "Q1",
        duration: "8 weeks",
        position: 0,
      },
      {
        id: "2",
        title: "Design System v2",
        description: "Update component library and design tokens for better consistency",
        team: "Design",
        priority: "Medium",
        quarter: "Q1",
        duration: "6 weeks",
        position: 1,
      },
      {
        id: "3",
        title: "API Platform v3",
        description: "GraphQL implementation and performance improvements",
        team: "Engineering",
        priority: "High",
        quarter: "Q2",
        duration: "12 weeks",
        position: 0,
      },
      {
        id: "4",
        title: "Brand Refresh Campaign",
        description: "Launch new brand identity across all marketing channels",
        team: "Marketing",
        priority: "Medium",
        quarter: "Q2",
        duration: "10 weeks",
        position: 1,
      },
      {
        id: "5",
        title: "Enterprise Features",
        description: "Advanced analytics and team management capabilities",
        team: "Sales",
        priority: "High",
        quarter: "Q3",
        duration: "14 weeks",
        position: 0,
      },
      {
        id: "6",
        title: "Performance Optimization",
        description: "Infrastructure improvements and caching layer",
        team: "Engineering",
        priority: "Low",
        quarter: "Q3",
        duration: "6 weeks",
        position: 1,
      },
      {
        id: "7",
        title: "User Research Program",
        description: "Comprehensive user research and testing initiative",
        team: "Design",
        priority: "Medium",
        quarter: "Q4",
        duration: "8 weeks",
        position: 0,
      },
    ];

    sampleInitiatives.forEach(initiative => {
      this.initiatives.set(initiative.id, initiative);
    });
  }

  async getInitiatives(): Promise<Initiative[]> {
    return Array.from(this.initiatives.values()).sort((a, b) => {
      const quarterOrder = { Q1: 1, Q2: 2, Q3: 3, Q4: 4 };
      const aOrder = quarterOrder[a.quarter as keyof typeof quarterOrder] || 5;
      const bOrder = quarterOrder[b.quarter as keyof typeof quarterOrder] || 5;
      
      if (aOrder !== bOrder) {
        return aOrder - bOrder;
      }
      
      return (a.position || 0) - (b.position || 0);
    });
  }

  async getInitiative(id: string): Promise<Initiative | undefined> {
    return this.initiatives.get(id);
  }

  async createInitiative(insertInitiative: InsertInitiative): Promise<Initiative> {
    const id = randomUUID();
    const initiative: Initiative = { 
      ...insertInitiative, 
      id,
      position: insertInitiative.position || 0
    };
    this.initiatives.set(id, initiative);
    return initiative;
  }

  async updateInitiative(id: string, updates: Partial<InsertInitiative>): Promise<Initiative | undefined> {
    const existing = this.initiatives.get(id);
    if (!existing) {
      return undefined;
    }
    
    const updated: Initiative = { ...existing, ...updates };
    this.initiatives.set(id, updated);
    return updated;
  }

  async deleteInitiative(id: string): Promise<boolean> {
    return this.initiatives.delete(id);
  }
}

export const storage = new MemStorage();
