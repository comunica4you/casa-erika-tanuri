import { eq, desc } from "drizzle-orm";
import { leads, type InsertLead } from "../drizzle/schema";
import { getDb } from "./db";

/**
 * Create a new lead
 */
export async function createLead(lead: InsertLead) {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot create lead: database not available");
    return null;
  }

  try {
    const result = await db.insert(leads).values(lead);
    return result;
  } catch (error) {
    console.error("[Database] Failed to create lead:", error);
    throw error;
  }
}

/**
 * Get all leads (admin only)
 */
export async function getAllLeads(limit: number = 500) {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot get leads: database not available");
    return [];
  }

  try {
    const result = await db
      .select()
      .from(leads)
      .orderBy(desc(leads.createdAt))
      .limit(limit);
    return result;
  } catch (error) {
    console.error("[Database] Failed to get leads:", error);
    throw error;
  }
}

/**
 * Get leads count
 */
export async function getLeadsCount() {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot get leads count: database not available");
    return 0;
  }

  try {
    const result = await db.select().from(leads);
    return result.length;
  } catch (error) {
    console.error("[Database] Failed to get leads count:", error);
    throw error;
  }
}

/**
 * Get uncontacted leads count
 */
export async function getUncontactedLeadsCount() {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot get uncontacted count: database not available");
    return 0;
  }

  try {
    const result = await db
      .select()
      .from(leads)
      .where(eq(leads.contacted, 0));
    return result.length;
  } catch (error) {
    console.error("[Database] Failed to get uncontacted count:", error);
    throw error;
  }
}

/**
 * Mark a lead as contacted
 */
export async function markLeadAsContacted(leadId: number) {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot mark lead as contacted: database not available");
    return false;
  }

  try {
    await db
      .update(leads)
      .set({ contacted: 1 })
      .where(eq(leads.id, leadId));
    return true;
  } catch (error) {
    console.error("[Database] Failed to mark lead as contacted:", error);
    throw error;
  }
}

/**
 * Delete a lead
 */
export async function deleteLead(leadId: number) {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot delete lead: database not available");
    return false;
  }

  try {
    await db
      .delete(leads)
      .where(eq(leads.id, leadId));
    return true;
  } catch (error) {
    console.error("[Database] Failed to delete lead:", error);
    throw error;
  }
}

/**
 * Check if email already exists
 */
export async function emailExists(email: string) {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot check email: database not available");
    return false;
  }

  try {
    const result = await db
      .select()
      .from(leads)
      .where(eq(leads.email, email))
      .limit(1);
    return result.length > 0;
  } catch (error) {
    console.error("[Database] Failed to check email:", error);
    throw error;
  }
}
