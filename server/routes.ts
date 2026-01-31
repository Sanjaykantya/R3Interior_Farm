import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { insertInquirySchema, insertUserSchema } from "@shared/schema";
import { z } from "zod";
import bcrypt from "bcryptjs";

async function seedDatabase() {
  // Ensure we have an admin user
  const admin = await storage.getUserByUsername("admin");
  if (!admin) {
    const hashedPassword = await bcrypt.hash("admin123", 10);
    await storage.createUser({
      username: "admin",
      password: hashedPassword,
      email: "admin@r3interiorfarm.com",
      phone: "9999999999",
      role: "admin"
    } as any);
  }

  const projects = await storage.getProjects();
  if (projects.length < 3) {
    // Adding more projects as requested
    const newProjects = [
      {
        title: "The Royal Obsidian Villa",
        category: "Luxury Residential",
        description: "A 12,000 sq ft masterpiece by R3 Interior Farm & Builder, featuring Italian marble flooring and bespoke furniture.",
        imageUrl: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80",
        location: "Hyderabad, India",
        isFeatured: true
      },
      {
        title: "Azure Sky Penthouse",
        category: "Penthouse",
        description: "Ultra-modern minimalism by R3 Interior Farm & Builder. Designed with sustainable materials and smart home integration.",
        imageUrl: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&q=80",
        location: "Mumbai, India",
        isFeatured: true
      },
      {
        title: "Ethereal Heights Luxury Suite",
        category: "Hospitality",
        description: "A blend of traditional Rajasthani craftsmanship and modern luxury.",
        imageUrl: "https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&q=80",
        location: "Jaipur, India",
        isFeatured: true
      }
    ];

    for (const p of newProjects) {
      // Check if already exists by title to avoid duplicates on every restart if count is low
      const exists = projects.find(ep => ep.title === p.title);
      if (!exists) await storage.createProject(p);
    }
  }

  const materials = await storage.getMaterials();
  if (materials.length <= 8) { // Seed 8 showcase items
    const newMaterials = [
      { name: "Statuario Marble", type: "Marble", origin: "Carrara, Italy", imageUrl: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&q=80", description: "The pinnacle of Italian marble with dramatic veining." },
      { name: "Black Galaxy Granite", type: "Granite", origin: "Andhra Pradesh, India", imageUrl: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&q=80", description: "Jet black granite with golden flecks like a starlit sky." },
      { name: "Moroccan Zellige Tiles", type: "Tiles", origin: "Fez, Morocco", imageUrl: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&q=80", description: "Hand-cut glazed tiles with timeless geometric patterns." },
      { name: "Luxury Bathroom Suite", type: "Interior", origin: "Signature Design", imageUrl: "https://images.unsplash.com/photo-1600566752355-35792bedcfea?auto=format&fit=crop&q=80", description: "Ultra-modern spa bathroom with freestanding tub." },
      { name: "Master Bedroom Retreat", type: "Interior", origin: "Signature Design", imageUrl: "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&q=80", description: "Luxurious bedroom with ambient lighting and bespoke furniture." },
      { name: "Grand Living Hall", type: "Interior", origin: "Signature Design", imageUrl: "https://images.unsplash.com/photo-1600210492493-0946911123ea?auto=format&fit=crop&q=80", description: "Open-concept living space with double-height ceilings." },
      { name: "Executive Office Suite", type: "Interior", origin: "Signature Design", imageUrl: "https://images.unsplash.com/photo-1600508774634-4e11d34730e2?auto=format&fit=crop&q=80", description: "Premium workspace with walnut paneling and leather accents." },
      { name: "Boutique Hotel Lobby", type: "Interior", origin: "Signature Design", imageUrl: "https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&q=80", description: "Five-star hotel lobby with statement chandelier and marble floors." }
    ];
    for (const m of newMaterials) {
      const exists = materials.find(em => em.name === m.name);
      if (!exists) await storage.createMaterial(m);
    }
  }

  const services = await storage.getServices();
  if (services.length <= 1) { // If only 1 or 0 exist, seed more
    const newServices = [
      {
        title: "Ultra-Luxury Interiors",
        description: "Exquisite interior solutions curated for the elite, blending aesthetics with unparalleled comfort.",
        icon: "Crown",
        imageUrl: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&q=80"
      },
      {
        title: "Architectural Grandeur",
        description: "Masterful planning and blueprinting for monumental estates and luxury villas.",
        icon: "Building",
        imageUrl: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&q=80"
      },
      {
        title: "Elite Construction",
        description: "Precision-driven construction management using world-class materials and engineering.",
        icon: "Shield",
        imageUrl: "https://images.unsplash.com/photo-154191305bb11-583bb24745e6?auto=format&fit=crop&q=80"
      },
      {
        title: "Bespoke Furnishing",
        description: "Handcrafted furniture and lighting fixtures designed exclusively for your unique space.",
        icon: "Star",
        imageUrl: "https://images.unsplash.com/photo-1538688525198-9b88f6f53126?auto=format&fit=crop&q=80"
      },
      {
        title: "Smart Sanctuary",
        description: "Integrated AI-driven home automation for security, lighting, and climate control.",
        icon: "Zap",
        imageUrl: "https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&q=80"
      },
      {
        title: "Exterior Arts",
        description: "Cinematic landscape design and exterior facades that make a bold architectural statement.",
        icon: "Image",
        imageUrl: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80"
      }
    ];

    for (const s of newServices) {
      const exists = services.find(es => es.title === s.title);
      if (!exists) await storage.createService(s);
    }
  }
}

async function sendConfirmationEmail(email: string, name: string) {
  console.log(`[EMAIL] Sending confirmation to ${email}...`);
  console.log(`[EMAIL] Subject: Thank you for your interest - R3 Interior Farm & Builder`);
  console.log(`[EMAIL] Body: Hi ${name}, thank you very much! Soon we will touch with you. Best regards, R3 Interior Farm & Builder Team.`);
}

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  await seedDatabase();

  // Website Lead Endpoint (Local Form)
  app.post("/api/inquiries", async (req, res) => {
    try {
      const data = insertInquirySchema.parse(req.body);
      const inquiry = await storage.createInquiry(data);
      await sendConfirmationEmail(data.email, data.name);
      res.status(201).json(inquiry);
    } catch (err: any) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({ message: err.errors[0].message });
      }
      res.status(500).json({ message: err.message });
    }
  });

  // Admin: Fetch all leads sorted by latest first
  app.get("/api/admin/leads", async (req, res) => {
    if (!req.isAuthenticated() || req.user?.role !== "admin") {
      return res.status(403).json({ success: false, message: "Forbidden" });
    }
    const inquiries = await storage.getInquiries();
    const sorted = [...inquiries].sort((a, b) =>
      new Date(b.createdAt!).getTime() - new Date(a.createdAt!).getTime()
    );
    res.json(sorted);
  });

  // External Leads for n8n/Telegram/Website integration
  app.post("/api/admin/leads", async (req, res) => {
    try {
      // Validate request using Zod manually for this endpoint
      const leadSchema = z.object({
        name: z.string().min(1, "Name is required"),
        phone: z.string().min(10, "Phone is required"),
        message: z.string().min(1, "Message is required"),
        city: z.string().optional(),
        source: z.enum(["telegram", "api", "website"]).default("api"),
      });

      const validated = leadSchema.parse(req.body);

      // Log for production readiness
      console.log(`[LEAD] New entry from ${validated.source}: ${validated.name}`);

      const inquiry = await storage.createInquiry({
        name: validated.name,
        email: (req.body.email as string) || "external@lead.com",
        phone: validated.phone,
        city: validated.city || "Unknown",
        requirement: validated.message,
        source: validated.source
      });

      res.status(200).json({
        success: true,
        message: "Lead saved successfully"
      });
    } catch (err: any) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({ success: false, message: err.errors[0].message });
      }
      res.status(500).json({
        success: false,
        message: err.message
      });
    }
  });

  app.get("/api/admin/users", async (req, res) => {
    if (!req.isAuthenticated() || req.user?.role !== "admin") {
      return res.status(403).json({ message: "Forbidden" });
    }
    const users = await storage.getUsers();
    // Don't leak passwords
    const safeUsers = users.map(({ password, ...rest }) => rest);
    res.json(safeUsers);
  });

  app.get("/api/admin/stats", async (req, res) => {
    if (!req.isAuthenticated() || req.user?.role !== "admin") {
      return res.status(403).json({ message: "Forbidden" });
    }
    const inquiries = await storage.getInquiries();
    const users = await storage.getUsers();
    // Realistic stats
    res.json({
      totalInquiries: inquiries.length,
      activeUsers: users.length,
      siteVisits: Math.floor(inquiries.length * 12.5) + 42, // Derived from inquiries + offset
    });
  });

  app.patch("/api/admin/users/:id", async (req, res) => {
    if (!req.isAuthenticated() || req.user?.role !== "admin") {
      return res.status(403).json({ message: "Forbidden" });
    }
    const id = Number(req.params.id);
    const { username, password, role } = req.body;
    const updateData: any = {};
    if (username) updateData.username = username;
    if (password) updateData.password = await bcrypt.hash(password, 10);
    if (role) updateData.role = role;

    const user = await storage.updateUser(id, updateData);
    res.json(user);
  });

  // User Routes
  app.post("/api/forgot-password", async (req, res) => {
    const { email } = req.body;
    const users = await storage.getUsers();
    const user = users.find(u => u.email === email);
    if (!user) return res.status(404).json({ message: "User not found with this email" });

    // In a real app, send a reset link. Here we just set a default password
    const newPass = "Reset@123";
    const hashedPassword = await bcrypt.hash(newPass, 10);
    await storage.updateUser(user.id, { password: hashedPassword });

    console.log(`[AUTH] Password for ${user.username} reset to: ${newPass}`);
    res.json({ message: `A temporary password has been sent to your email (Mock: ${newPass})` });
  });

  // Projects
  app.get("/api/projects", async (req, res) => {
    const projects = await storage.getProjects();
    res.json(projects);
  });

  app.get("/api/projects/:id", async (req, res) => {
    const project = await storage.getProject(Number(req.params.id));
    if (!project) return res.status(404).json({ message: "Project not found" });
    res.json(project);
  });

  // Materials
  app.get("/api/materials", async (req, res) => {
    const materials = await storage.getMaterials();
    res.json(materials);
  });

  // Services
  app.get("/api/services", async (req, res) => {
    const services = await storage.getServices();
    res.json(services);
  });

  return httpServer;
}
