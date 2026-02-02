import { eq, desc, and } from "drizzle-orm";
import { contactMessages, type InsertContactMessage } from "../drizzle/schema";
import { getDb } from "./db";

/**
 * Create a new contact message
 */
export async function createContactMessage(message: InsertContactMessage) {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot create contact message: database not available");
    return null;
  }

  try {
    const result = await db.insert(contactMessages).values(message);
    return result;
  } catch (error) {
    console.error("[Database] Failed to create contact message:", error);
    throw error;
  }
}

/**
 * Get all contact messages (admin only)
 */
export async function getAllContactMessages(limit: number = 100) {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot get contact messages: database not available");
    return [];
  }

  try {
    const result = await db
      .select()
      .from(contactMessages)
      .orderBy(desc(contactMessages.createdAt))
      .limit(limit);
    return result;
  } catch (error) {
    console.error("[Database] Failed to get contact messages:", error);
    throw error;
  }
}

/**
 * Get unread contact messages count
 */
export async function getUnreadMessagesCount() {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot get unread count: database not available");
    return 0;
  }

  try {
    const result = await db
      .select()
      .from(contactMessages)
      .where(eq(contactMessages.read, 0));
    return result.length;
  } catch (error) {
    console.error("[Database] Failed to get unread count:", error);
    throw error;
  }
}

/**
 * Mark a contact message as read
 */
export async function markMessageAsRead(messageId: number) {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot mark message as read: database not available");
    return false;
  }

  try {
    await db
      .update(contactMessages)
      .set({ read: 1 })
      .where(eq(contactMessages.id, messageId));
    return true;
  } catch (error) {
    console.error("[Database] Failed to mark message as read:", error);
    throw error;
  }
}

/**
 * Mark a contact message as replied
 */
export async function markMessageAsReplied(messageId: number) {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot mark message as replied: database not available");
    return false;
  }

  try {
    await db
      .update(contactMessages)
      .set({ replied: 1, read: 1 })
      .where(eq(contactMessages.id, messageId));
    return true;
  } catch (error) {
    console.error("[Database] Failed to mark message as replied:", error);
    throw error;
  }
}

/**
 * Delete a contact message
 */
export async function deleteContactMessage(messageId: number) {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot delete contact message: database not available");
    return false;
  }

  try {
    await db
      .delete(contactMessages)
      .where(eq(contactMessages.id, messageId));
    return true;
  } catch (error) {
    console.error("[Database] Failed to delete contact message:", error);
    throw error;
  }
}

/**
 * Get unreplied messages count
 */
export async function getUnrepliedMessagesCount() {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot get unreplied count: database not available");
    return 0;
  }

  try {
    const result = await db
      .select()
      .from(contactMessages)
      .where(eq(contactMessages.replied, 0));
    return result.length;
  } catch (error) {
    console.error("[Database] Failed to get unreplied count:", error);
    throw error;
  }
}
