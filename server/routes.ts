import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertBookingInquirySchema } from "@shared/schema";
import { sendEmail } from "./sendgrid";
import { z } from "zod";

export async function registerRoutes(app: Express): Promise<Server> {
  // Booking inquiry endpoint
  app.post("/api/booking", async (req, res) => {
    try {
      const validatedData = insertBookingInquirySchema.parse(req.body);
      const inquiry = await storage.createBookingInquiry(validatedData);
      
      // Send email notification to cloudyheadco@gmail.com
      const emailSuccess = await sendEmail({
        to: "cloudyheadco@gmail.com",
        from: "cloudyheadco@gmail.com", // Use the same verified email as sender
        subject: `New Consultation Request from ${validatedData.name}`,
        text: `
New consultation booking request:

Name: ${validatedData.name}
Email: ${validatedData.email}
Service: ${validatedData.service}
Project: ${validatedData.project}
Budget: ${validatedData.budget}
Timeline: ${validatedData.timeline}

Message:
${validatedData.message}
        `,
        html: `
<h2>New Consultation Request</h2>
<p><strong>Name:</strong> ${validatedData.name}</p>
<p><strong>Email:</strong> ${validatedData.email}</p>
<p><strong>Service:</strong> ${validatedData.service}</p>
<p><strong>Project:</strong> ${validatedData.project}</p>
<p><strong>Budget:</strong> ${validatedData.budget}</p>
<p><strong>Timeline:</strong> ${validatedData.timeline}</p>
<p><strong>Message:</strong></p>
<p>${validatedData.message}</p>
        `
      });

      if (!emailSuccess) {
        console.warn("Failed to send email notification, but booking was saved");
      }
      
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
