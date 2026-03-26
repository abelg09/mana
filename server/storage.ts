import { db } from "./db";
import { eq } from "drizzle-orm";
import {
  contactSubmissions,
  newsletterSubscriptions,
  type InsertContact,
  type Contact,
  type InsertNewsletter,
  type Newsletter,
} from "@shared/schema";

export interface IStorage {
  createContactSubmission(data: InsertContact): Promise<Contact>;
  getContactSubmissions(): Promise<Contact[]>;
  createNewsletterSubscription(data: InsertNewsletter): Promise<Newsletter>;
  getNewsletterSubscriptions(): Promise<Newsletter[]>;
  isEmailSubscribed(email: string): Promise<boolean>;
}

export class DatabaseStorage implements IStorage {
  async createContactSubmission(data: InsertContact): Promise<Contact> {
    const [submission] = await db
      .insert(contactSubmissions)
      .values(data)
      .returning();
    return submission;
  }

  async getContactSubmissions(): Promise<Contact[]> {
    return db.select().from(contactSubmissions).orderBy(contactSubmissions.createdAt);
  }

  async createNewsletterSubscription(data: InsertNewsletter): Promise<Newsletter> {
    const [subscription] = await db
      .insert(newsletterSubscriptions)
      .values(data)
      .returning();
    return subscription;
  }

  async getNewsletterSubscriptions(): Promise<Newsletter[]> {
    return db.select().from(newsletterSubscriptions).orderBy(newsletterSubscriptions.subscribedAt);
  }

  async isEmailSubscribed(email: string): Promise<boolean> {
    const result = await db
      .select()
      .from(newsletterSubscriptions)
      .where(eq(newsletterSubscriptions.email, email.toLowerCase()));
    return result.length > 0;
  }
}

export const storage = new DatabaseStorage();
