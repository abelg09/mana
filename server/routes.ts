import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertContactSchema, insertNewsletterSchema } from "@shared/schema";
import { z } from "zod";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  app.post("/api/contact", async (req, res) => {
    try {
      const data = insertContactSchema.parse(req.body);
      const submission = await storage.createContactSubmission(data);
      res.status(201).json({
        success: true,
        message: "Contact form submitted successfully",
        data: submission,
      });
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({
          success: false,
          message: "Validation error",
          errors: error.errors,
        });
      } else {
        console.error("Contact form error:", error);
        res.status(500).json({
          success: false,
          message: "Failed to submit contact form",
        });
      }
    }
  });

  app.get("/api/contact", async (req, res) => {
    try {
      const submissions = await storage.getContactSubmissions();
      res.json({
        success: true,
        data: submissions,
      });
    } catch (error) {
      console.error("Get contacts error:", error);
      res.status(500).json({
        success: false,
        message: "Failed to get contact submissions",
      });
    }
  });

  app.post("/api/newsletter", async (req, res) => {
    try {
      const data = insertNewsletterSchema.parse(req.body);
      const isAlreadySubscribed = await storage.isEmailSubscribed(data.email);
      
      if (isAlreadySubscribed) {
        res.status(200).json({
          success: true,
          message: "You're already subscribed to our newsletter",
          alreadySubscribed: true,
        });
        return;
      }

      const subscription = await storage.createNewsletterSubscription({
        email: data.email.toLowerCase(),
      });
      res.status(201).json({
        success: true,
        message: "Successfully subscribed to newsletter",
        data: subscription,
      });
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({
          success: false,
          message: "Validation error",
          errors: error.errors,
        });
      } else {
        console.error("Newsletter subscription error:", error);
        res.status(500).json({
          success: false,
          message: "Failed to subscribe to newsletter",
        });
      }
    }
  });

  app.get("/api/newsletter", async (req, res) => {
    try {
      const subscriptions = await storage.getNewsletterSubscriptions();
      res.json({
        success: true,
        data: subscriptions,
      });
    } catch (error) {
      console.error("Get newsletter subscriptions error:", error);
      res.status(500).json({
        success: false,
        message: "Failed to get newsletter subscriptions",
      });
    }
  });

  return httpServer;
}
