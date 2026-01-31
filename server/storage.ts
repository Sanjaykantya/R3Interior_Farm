import {
  inquiries, projects, materials, services, users,
  type InsertInquiry, type Inquiry,
  type Project, type Material, type Service,
  type User, type InsertUser
} from "@shared/schema";
import { db } from "./db";
import { eq } from "drizzle-orm";
import session from "express-session";
import createMemoryStore from "memorystore";

const MemoryStore = createMemoryStore(session);

export interface IStorage {
  // Users
  getUser(id: number): Promise<User | undefined>;
  getUsers(): Promise<User[]>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser & { role?: string }): Promise<User>;
  updateUser(id: number, data: Partial<User>): Promise<User>;

  // Inquiries
  getInquiries(): Promise<Inquiry[]>;
  createInquiry(inquiry: InsertInquiry): Promise<Inquiry>;

  // Projects
  getProjects(): Promise<Project[]>;
  getProject(id: number): Promise<Project | undefined>;
  createProject(project: Omit<Project, "id">): Promise<Project>;

  // Materials
  getMaterials(): Promise<Material[]>;
  createMaterial(material: Omit<Material, "id">): Promise<Material>;

  // Services
  getServices(): Promise<Service[]>;
  createService(service: Omit<Service, "id">): Promise<Service>;

  sessionStore: session.Store;
}

export class DatabaseStorage implements IStorage {
  sessionStore: session.Store;

  constructor() {
    this.sessionStore = new MemoryStore({
      checkPeriod: 86400000,
    });
  }

  async getUser(id: number): Promise<User | undefined> {
    const [user] = db.select().from(users).where(eq(users.id, id)).all();
    return user;
  }

  async getUsers(): Promise<User[]> {
    return db.select().from(users).all();
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const [user] = db.select().from(users).where(eq(users.username, username)).all();
    return user;
  }

  async createUser(insertUser: InsertUser & { role?: string }): Promise<User> {
    const [user] = db.insert(users).values({
      username: insertUser.username,
      password: insertUser.password,
      email: insertUser.email,
      phone: insertUser.phone,
      role: insertUser.role ?? "user"
    }).returning().all();
    return user;
  }

  async updateUser(id: number, data: Partial<User>): Promise<User> {
    const [updated] = db.update(users).set(data).where(eq(users.id, id)).returning().all();
    return updated;
  }

  async getInquiries(): Promise<Inquiry[]> {
    return db.select().from(inquiries).all();
  }

  async createInquiry(insertInquiry: InsertInquiry): Promise<Inquiry> {
    const [inquiry] = db.insert(inquiries).values({
      name: insertInquiry.name,
      email: insertInquiry.email,
      phone: insertInquiry.phone,
      city: insertInquiry.city,
      requirement: insertInquiry.requirement,
      source: insertInquiry.source ?? "website",
    }).returning().all();
    return inquiry;
  }

  async getProjects(): Promise<Project[]> {
    return db.select().from(projects).all();
  }

  async getProject(id: number): Promise<Project | undefined> {
    const [project] = db.select().from(projects).where(eq(projects.id, id)).all();
    return project;
  }

  async createProject(project: Omit<Project, "id">): Promise<Project> {
    const [newProject] = db.insert(projects).values(project).returning().all();
    return newProject;
  }

  async getMaterials(): Promise<Material[]> {
    return db.select().from(materials).all();
  }

  async createMaterial(material: Omit<Material, "id">): Promise<Material> {
    const [newMaterial] = db.insert(materials).values(material).returning().all();
    return newMaterial;
  }

  async getServices(): Promise<Service[]> {
    return db.select().from(services).all();
  }

  async createService(service: Omit<Service, "id">): Promise<Service> {
    const [newService] = db.insert(services).values(service).returning().all();
    return newService;
  }
}

export const storage = new DatabaseStorage();
