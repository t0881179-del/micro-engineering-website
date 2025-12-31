import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import {
  insertProductSchema, insertSolutionSchema, insertServiceSchema,
  insertIndustrySchema, insertGalleryImageSchema, insertContactSubmissionSchema
} from "@shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {
  // Products
  app.get("/api/products", async (req, res) => {
    const products = await storage.getProducts();
    res.json(products);
  });

  app.get("/api/products/:id", async (req, res) => {
    const product = await storage.getProduct(req.params.id);
    if (!product) return res.status(404).json({ error: "Product not found" });
    res.json(product);
  });

  app.post("/api/products", async (req, res) => {
    const parsed = insertProductSchema.safeParse(req.body);
    if (!parsed.success) return res.status(400).json({ error: parsed.error.message });
    const product = await storage.createProduct(parsed.data);
    res.status(201).json(product);
  });

  app.patch("/api/products/:id", async (req, res) => {
    const product = await storage.updateProduct(req.params.id, req.body);
    if (!product) return res.status(404).json({ error: "Product not found" });
    res.json(product);
  });

  app.delete("/api/products/:id", async (req, res) => {
    const deleted = await storage.deleteProduct(req.params.id);
    if (!deleted) return res.status(404).json({ error: "Product not found" });
    res.json({ success: true });
  });

  // Solutions
  app.get("/api/solutions", async (req, res) => {
    const solutions = await storage.getSolutions();
    res.json(solutions);
  });

  app.get("/api/solutions/:id", async (req, res) => {
    const solution = await storage.getSolution(req.params.id);
    if (!solution) return res.status(404).json({ error: "Solution not found" });
    res.json(solution);
  });

  app.post("/api/solutions", async (req, res) => {
    const parsed = insertSolutionSchema.safeParse(req.body);
    if (!parsed.success) return res.status(400).json({ error: parsed.error.message });
    const solution = await storage.createSolution(parsed.data);
    res.status(201).json(solution);
  });

  app.patch("/api/solutions/:id", async (req, res) => {
    const solution = await storage.updateSolution(req.params.id, req.body);
    if (!solution) return res.status(404).json({ error: "Solution not found" });
    res.json(solution);
  });

  app.delete("/api/solutions/:id", async (req, res) => {
    const deleted = await storage.deleteSolution(req.params.id);
    if (!deleted) return res.status(404).json({ error: "Solution not found" });
    res.json({ success: true });
  });

  // Services
  app.get("/api/services", async (req, res) => {
    const services = await storage.getServices();
    res.json(services);
  });

  app.get("/api/services/:id", async (req, res) => {
    const service = await storage.getService(req.params.id);
    if (!service) return res.status(404).json({ error: "Service not found" });
    res.json(service);
  });

  app.post("/api/services", async (req, res) => {
    const parsed = insertServiceSchema.safeParse(req.body);
    if (!parsed.success) return res.status(400).json({ error: parsed.error.message });
    const service = await storage.createService(parsed.data);
    res.status(201).json(service);
  });

  app.patch("/api/services/:id", async (req, res) => {
    const service = await storage.updateService(req.params.id, req.body);
    if (!service) return res.status(404).json({ error: "Service not found" });
    res.json(service);
  });

  app.delete("/api/services/:id", async (req, res) => {
    const deleted = await storage.deleteService(req.params.id);
    if (!deleted) return res.status(404).json({ error: "Service not found" });
    res.json({ success: true });
  });

  // Industries
  app.get("/api/industries", async (req, res) => {
    const industries = await storage.getIndustries();
    res.json(industries);
  });

  app.get("/api/industries/:id", async (req, res) => {
    const industry = await storage.getIndustry(req.params.id);
    if (!industry) return res.status(404).json({ error: "Industry not found" });
    res.json(industry);
  });

  app.post("/api/industries", async (req, res) => {
    const parsed = insertIndustrySchema.safeParse(req.body);
    if (!parsed.success) return res.status(400).json({ error: parsed.error.message });
    const industry = await storage.createIndustry(parsed.data);
    res.status(201).json(industry);
  });

  app.patch("/api/industries/:id", async (req, res) => {
    const industry = await storage.updateIndustry(req.params.id, req.body);
    if (!industry) return res.status(404).json({ error: "Industry not found" });
    res.json(industry);
  });

  app.delete("/api/industries/:id", async (req, res) => {
    const deleted = await storage.deleteIndustry(req.params.id);
    if (!deleted) return res.status(404).json({ error: "Industry not found" });
    res.json({ success: true });
  });

  // Gallery
  app.get("/api/gallery", async (req, res) => {
    const images = await storage.getGalleryImages();
    res.json(images);
  });

  app.post("/api/gallery", async (req, res) => {
    const parsed = insertGalleryImageSchema.safeParse(req.body);
    if (!parsed.success) return res.status(400).json({ error: parsed.error.message });
    const image = await storage.createGalleryImage(parsed.data);
    res.status(201).json(image);
  });

  app.delete("/api/gallery/:id", async (req, res) => {
    const deleted = await storage.deleteGalleryImage(req.params.id);
    if (!deleted) return res.status(404).json({ error: "Image not found" });
    res.json({ success: true });
  });

  // Contact Submissions
  app.get("/api/inquiries", async (req, res) => {
    const submissions = await storage.getContactSubmissions();
    res.json(submissions);
  });

  app.post("/api/inquiries", async (req, res) => {
    const parsed = insertContactSubmissionSchema.safeParse(req.body);
    if (!parsed.success) return res.status(400).json({ error: parsed.error.message });
    const submission = await storage.createContactSubmission(parsed.data);
    res.status(201).json(submission);
  });

  app.delete("/api/inquiries/:id", async (req, res) => {
    const deleted = await storage.deleteContactSubmission(req.params.id);
    if (!deleted) return res.status(404).json({ error: "Inquiry not found" });
    res.json({ success: true });
  });

  // Stats for dashboard
  app.get("/api/stats", async (req, res) => {
    const [products, solutions, services, industries, gallery, inquiries] = await Promise.all([
      storage.getProducts(),
      storage.getSolutions(),
      storage.getServices(),
      storage.getIndustries(),
      storage.getGalleryImages(),
      storage.getContactSubmissions(),
    ]);
    res.json({
      products: products.length,
      solutions: solutions.length,
      services: services.length,
      industries: industries.length,
      gallery: gallery.length,
      inquiries: inquiries.length,
    });
  });

  const httpServer = createServer(app);
  return httpServer;
}
