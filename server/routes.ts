import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertBookingInquirySchema } from "@shared/schema";
import { z } from "zod";

export async function registerRoutes(app: Express): Promise<Server> {
  // Booking inquiry endpoint
  app.post("/api/booking", async (req, res) => {
    try {
      const validatedData = insertBookingInquirySchema.parse(req.body);
      const inquiry = await storage.createBookingInquiry(validatedData);
      res.json({ success: true, data: inquiry });
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ message: "Invalid form data", errors: error.errors });
      } else {
        res.status(500).json({ message: "Failed to submit booking inquiry" });
      }
    }
  });

  // Get all booking inquiries (for admin purposes)
  app.get("/api/booking", async (req, res) => {
    try {
      const inquiries = await storage.getBookingInquiries();
      res.json(inquiries);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch booking inquiries" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
