import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";

async function seedDatabase() {
  const projects = await storage.getProjects();
  if (projects.length === 0) {
    await storage.createProject({
      title: "The Royal Obsidian Villa",
      category: "Luxury Residential",
      description: "A 12,000 sq ft masterpiece in Jubilee Hills, featuring Italian marble flooring, automated lighting, and bespoke furniture.",
      imageUrl: "https://images.unsplash.com/photo-1600596542815-e328701102b9?auto=format&fit=crop&q=80",
      location: "Hyderabad, India",
      isFeatured: true
    });
    await storage.createProject({
      title: "Azure Sky Penthouse",
      category: "Penthouse",
      description: "Ultra-modern minimalism meets panoramic city views. Designed with sustainable materials and smart home integration.",
      imageUrl: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&q=80",
      location: "Mumbai, India",
      isFeatured: true
    });
    await storage.createProject({
      title: "Vertex Corporate HQ",
      category: "Commercial",
      description: "A futuristic office space designed for collaboration and productivity, featuring open layouts and biophilic design.",
      imageUrl: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80",
      location: "Bangalore, India",
      isFeatured: false
    });
  }

  const materials = await storage.getMaterials();
  if (materials.length === 0) {
    await storage.createMaterial({
      name: "Turkish Grey Marble",
      type: "Marble",
      origin: "Turkey",
      description: "Exquisite grey veins on a pristine white background, perfect for expansive flooring.",
      imageUrl: "https://images.unsplash.com/photo-1615800098779-1be82877ddb7?auto=format&fit=crop&q=80"
    });
    await storage.createMaterial({
      name: "Rajasthan Black Granite",
      type: "Granite",
      origin: "Rajasthan, India",
      description: "Deep, intense black granite with high durability, ideal for countertops and exterior cladding.",
      imageUrl: "https://images.unsplash.com/photo-1596489392231-6e3e571c19b6?auto=format&fit=crop&q=80"
    });
    await storage.createMaterial({
      name: "Italian Statuario",
      type: "Marble",
      origin: "Italy",
      description: "The gold standard of marble. Bold grey veining that creates dramatic patterns.",
      imageUrl: "https://images.unsplash.com/photo-1598555230919-482d8c39e99a?auto=format&fit=crop&q=80"
    });
  }

  const services = await storage.getServices();
  if (services.length === 0) {
    await storage.createService({
      title: "Luxury Home Interior Design",
      description: "Bespoke interior solutions that reflect your personality and status.",
      icon: "Crown",
      imageUrl: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&q=80"
    });
    await storage.createService({
      title: "Corporate & Office Interiors",
      description: "Productive, inspiring, and brand-aligned workspaces.",
      icon: "Briefcase",
      imageUrl: "https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&q=80"
    });
    await storage.createService({
      title: "Turnkey Construction",
      description: "End-to-end execution from raw materials to final finishing.",
      icon: "Hammer",
      imageUrl: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&q=80"
    });
    await storage.createService({
      title: "Premium Materials Sourcing",
      description: "Direct access to the world's finest stones and finishes.",
      icon: "Gem",
      imageUrl: "https://images.unsplash.com/photo-1617094042852-5198d0426b6f?auto=format&fit=crop&q=80"
    });
  }
}

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  // Seed data on startup
  await seedDatabase();

  // Inquiries
  app.post(api.inquiries.create.path, async (req, res) => {
    try {
      const input = api.inquiries.create.input.parse(req.body);
      const inquiry = await storage.createInquiry(input);
      res.status(201).json(inquiry);
    } catch (err) {
      if (err instanceof z.ZodError) {
        res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join('.'),
        });
      } else {
        res.status(500).json({ message: "Internal server error" });
      }
    }
  });

  // Projects
  app.get(api.projects.list.path, async (req, res) => {
    const projects = await storage.getProjects();
    res.json(projects);
  });

  app.get(api.projects.get.path, async (req, res) => {
    const project = await storage.getProject(Number(req.params.id));
    if (!project) {
      return res.status(404).json({ message: "Project not found" });
    }
    res.json(project);
  });

  // Materials
  app.get(api.materials.list.path, async (req, res) => {
    const materials = await storage.getMaterials();
    res.json(materials);
  });

  // Services
  app.get(api.services.list.path, async (req, res) => {
    const services = await storage.getServices();
    res.json(services);
  });

  return httpServer;
}
