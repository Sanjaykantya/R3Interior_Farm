import { sqliteTable, text, integer } from "drizzle-orm/sqlite-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// === USERS ===
export const users = sqliteTable("users", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
  role: text("role").notNull().default("user"), // "user" | "admin"
  email: text("email").notNull(),
  phone: text("phone").notNull(),
  avatar: text("avatar"),
  createdAt: text("created_at").default(new Date().toISOString()),
});

export const insertUserSchema = createInsertSchema(users, {
  username: z.string()
    .min(3, "Username must be at least 3 characters")
    .regex(/^\S+$/, "Username cannot contain spaces"),
  password: z.string()
    .min(8, "Password must be at least 8 characters")
    .regex(/^\S+$/, "Password cannot contain spaces"),
  email: z.string()
    .email("Invalid email address")
    .regex(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.(com|org|net|in|io|co)$/, "Email must end with a valid domain (e.g. .com, .in)"),
  phone: z.string().min(10, "Phone number must be at least 10 digits"),
}).pick({
  username: true,
  password: true,
  email: true,
  phone: true,
});

// === INQUIRIES (LEADS) ===
export const inquiries = sqliteTable("inquiries", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  name: text("name").notNull(),
  email: text("email").notNull(),
  phone: text("phone").notNull(),
  city: text("city").notNull(),
  requirement: text("requirement").notNull(),
  status: text("status").notNull().default("pending"),
  source: text("source").notNull().default("website"),
  createdAt: text("created_at").default(new Date().toISOString()),
});

export const insertInquirySchema = createInsertSchema(inquiries, {
  email: z.string()
    .email("Invalid email address")
    .regex(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.(com|org|net|in|io|co)$/, "Email must end with a valid domain"),
  name: z.string().min(2, "Name is required"),
  phone: z.string().min(10, "Phone number must be at least 10 digits"),
  source: z.enum(["website", "telegram", "api"]).default("website"),
}).pick({
  name: true,
  email: true,
  phone: true,
  city: true,
  requirement: true,
  source: true,
});

// === PROJECTS (PORTFOLIO) ===
export const projects = sqliteTable("projects", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  title: text("title").notNull(),
  category: text("category").notNull(),
  description: text("description").notNull(),
  imageUrl: text("image_url").notNull(),
  location: text("location").notNull(),
  isFeatured: integer("is_featured", { mode: "boolean" }).default(false),
});

// === MATERIALS (SHOWCASE) ===
export const materials = sqliteTable("materials", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  name: text("name").notNull(),
  type: text("type").notNull(),
  origin: text("origin").notNull(),
  imageUrl: text("image_url").notNull(),
  description: text("description").notNull(),
});

// === SERVICES ===
export const services = sqliteTable("services", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  title: text("title").notNull(),
  description: text("description").notNull(),
  icon: text("icon").notNull(),
  imageUrl: text("image_url").notNull(),
});

// === SCHEMAS ===
export type User = typeof users.$inferSelect;
export type InsertUser = z.infer<typeof insertUserSchema>;
export type Inquiry = typeof inquiries.$inferSelect;
export type InsertInquiry = z.infer<typeof insertInquirySchema>;
export type Project = typeof projects.$inferSelect;
export type Material = typeof materials.$inferSelect;
export type Service = typeof services.$inferSelect;
