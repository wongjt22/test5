import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const initiatives = pgTable("initiatives", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  title: text("title").notNull(),
  description: text("description").notNull(),
  team: text("team").notNull(),
  priority: text("priority").notNull(),
  quarter: text("quarter").notNull(),
  duration: text("duration").notNull(),
  position: integer("position").default(0),
});

export const insertInitiativeSchema = createInsertSchema(initiatives).omit({
  id: true,
});

export type InsertInitiative = z.infer<typeof insertInitiativeSchema>;
export type Initiative = typeof initiatives.$inferSelect;
