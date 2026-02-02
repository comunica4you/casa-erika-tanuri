import { describe, expect, it } from "vitest";
import { appRouter } from "./routers";
import type { TrpcContext } from "./_core/context";

type AuthenticatedUser = NonNullable<TrpcContext["user"]>;

function createAuthContext(userId: number = 1): { ctx: TrpcContext } {
  const user: AuthenticatedUser = {
    id: userId,
    openId: `test-user-${userId}`,
    email: `user${userId}@example.com`,
    name: `Test User ${userId}`,
    loginMethod: "manus",
    role: "user",
    createdAt: new Date(),
    updatedAt: new Date(),
    lastSignedIn: new Date(),
  };

  const ctx: TrpcContext = {
    user,
    req: {
      protocol: "https",
      headers: {},
    } as TrpcContext["req"],
    res: {} as TrpcContext["res"],
  };

  return { ctx };
}

describe("notifications system", () => {
  it("should create a notification successfully", async () => {
    const { ctx } = createAuthContext(1);
    const caller = appRouter.createCaller(ctx);

    const result = await caller.notifications.create({
      userId: 1,
      title: "Test Notification",
      message: "This is a test notification",
      type: "info",
    });

    expect(result).toBeDefined();
  });

  it("should list user notifications", async () => {
    const { ctx } = createAuthContext(1);
    const caller = appRouter.createCaller(ctx);

    // Create a notification first
    await caller.notifications.create({
      userId: 1,
      title: "Test Notification",
      message: "This is a test notification",
      type: "info",
    });

    // List notifications
    const notifications = await caller.notifications.list();

    expect(Array.isArray(notifications)).toBe(true);
    expect(notifications.length).toBeGreaterThan(0);
  });

  it("should get unread count", async () => {
    const { ctx } = createAuthContext(2);
    const caller = appRouter.createCaller(ctx);

    // Create an unread notification
    await caller.notifications.create({
      userId: 2,
      title: "Unread Test",
      message: "This notification is unread",
      type: "info",
    });

    const count = await caller.notifications.unreadCount();

    expect(typeof count).toBe("number");
    expect(count).toBeGreaterThan(0);
  });

  it("should mark notification as read", async () => {
    const { ctx } = createAuthContext(3);
    const caller = appRouter.createCaller(ctx);

    // Create a notification
    await caller.notifications.create({
      userId: 3,
      title: "Mark as Read Test",
      message: "This will be marked as read",
      type: "info",
    });

    // Get the notification
    const notifications = await caller.notifications.list();
    const notificationId = notifications[0]?.id;

    if (notificationId) {
      const result = await caller.notifications.markAsRead({ id: notificationId });
      expect(result).toBe(true);
    }
  });

  it("should mark all notifications as read", async () => {
    const { ctx } = createAuthContext(4);
    const caller = appRouter.createCaller(ctx);

    // Create multiple notifications
    await caller.notifications.create({
      userId: 4,
      title: "Notification 1",
      message: "First notification",
      type: "info",
    });

    await caller.notifications.create({
      userId: 4,
      title: "Notification 2",
      message: "Second notification",
      type: "success",
    });

    const result = await caller.notifications.markAllAsRead();
    expect(result).toBe(true);

    // Check unread count should be 0
    const count = await caller.notifications.unreadCount();
    expect(count).toBe(0);
  });

  it("should delete a notification", async () => {
    const { ctx } = createAuthContext(5);
    const caller = appRouter.createCaller(ctx);

    // Create a notification
    await caller.notifications.create({
      userId: 5,
      title: "Delete Test",
      message: "This will be deleted",
      type: "warning",
    });

    // Get the notification
    const notificationsBefore = await caller.notifications.list();
    const notificationId = notificationsBefore[0]?.id;

    if (notificationId) {
      const result = await caller.notifications.delete({ id: notificationId });
      expect(result).toBe(true);

      // Verify it's deleted
      const notificationsAfter = await caller.notifications.list();
      expect(notificationsAfter.length).toBe(notificationsBefore.length - 1);
    }
  });

  it("should support different notification types", async () => {
    const { ctx } = createAuthContext(6);
    const caller = appRouter.createCaller(ctx);

    const types: Array<"info" | "success" | "warning" | "error"> = [
      "info",
      "success",
      "warning",
      "error",
    ];

    for (const type of types) {
      await caller.notifications.create({
        userId: 6,
        title: `${type} notification`,
        message: `This is a ${type} notification`,
        type,
      });
    }

    const notifications = await caller.notifications.list();
    const createdTypes = notifications.map((n) => n.type);

    types.forEach((type) => {
      expect(createdTypes).toContain(type);
    });
  });
});
