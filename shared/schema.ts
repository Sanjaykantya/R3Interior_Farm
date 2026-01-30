import { pgTable, text, serial, timestamp, varchar, boolean } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// === INQUIRIES (LEADS) ===
export const inquiries = pgTable("inquiries", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  phone: varchar("phone", { length: 20 }).notNull(),
  city: text("city").notNull(),
  requirement: text("requirement").notNull(),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertInquirySchema = createInsertSchema(inquiries).pick({
  name: true,
  phone: true,
  city: true,
  requirement: true,
});

// === PROJECTS (PORTFOLIO) ===
export const projects = pgTable("projects", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  category: text("category").notNull(), // e.g., "Luxury Villa", "Corporate"
  description: text("description").notNull(),
  imageUrl: text("image_url").notNull(),
  location: text("location").notNull(),
  isFeatured: boolean("is_featured").default(false),
});

// === MATERIALS (SHOWCASE) ===
export const materials = pgTable("materials", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  type: text("type").notNull(), // e.g., "Granite", "Marble"
  origin: text("origin").notNull(), // e.g., "Turkey", "Italy"
  imageUrl: text("image_url").notNull(),
  description: text("description").notNull(),
});

// === SERVICES ===
export const services = pgTable("services", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  description: text("description").notNull(),
  icon: text("icon").notNull(), // Lucide icon name
  imageUrl: text("image_url").notNull(),
});

// === SCHEMAS ===
export type InsertInquiry = z.infer<typeof insertInquirySchema>;
export type Inquiry = typeof inquiries.$inferSelect;
export type Project = typeof projects.$inferSelect;
export type Material = typeof materials.$inferSelect;
export type Service = typeof services.$inferSelect;
