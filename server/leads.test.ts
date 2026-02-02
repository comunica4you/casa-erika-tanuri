import { describe, expect, it } from "vitest";
import { appRouter } from "./routers";
import type { TrpcContext } from "./_core/context";

type AuthenticatedUser = NonNullable<TrpcContext["user"]>;

function createPublicContext(): TrpcContext {
  const ctx: TrpcContext = {
    user: null,
    req: {
      protocol: "https",
      headers: {},
    } as TrpcContext["req"],
    res: {} as TrpcContext["res"],
  };

  return ctx;
}

function createAdminContext(): TrpcContext {
  const user: AuthenticatedUser = {
    id: 1,
    openId: "admin-user",
    email: "admin@example.com",
    name: "Admin User",
    loginMethod: "manus",
    role: "admin",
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

  return ctx;
}

describe("leads.create", () => {
  it("allows public users to create leads", async () => {
    const ctx = createPublicContext();
    const caller = appRouter.createCaller(ctx);

    const result = await caller.leads.create({
      name: "Test User",
      email: `test-${Date.now()}@example.com`,
      whatsapp: "(62) 99999-9999",
      source: "ebook",
    });

    expect(result).toEqual({ success: true, alreadyExists: false });
  });

  it("detects duplicate emails", async () => {
    const ctx = createPublicContext();
    const caller = appRouter.createCaller(ctx);

    const email = `duplicate-${Date.now()}@example.com`;

    // First submission
    await caller.leads.create({
      name: "First User",
      email,
      whatsapp: "(62) 99999-9999",
      source: "ebook",
    });

    // Second submission with same email
    const result = await caller.leads.create({
      name: "Second User",
      email,
      whatsapp: "(62) 88888-8888",
      source: "ebook",
    });

    expect(result).toEqual({ success: true, alreadyExists: true });
  });

  it("validates required fields", async () => {
    const ctx = createPublicContext();
    const caller = appRouter.createCaller(ctx);

    await expect(
      caller.leads.create({
        name: "A", // Too short
        email: "test@example.com",
        source: "ebook",
      })
    ).rejects.toThrow();

    await expect(
      caller.leads.create({
        name: "Test User",
        email: "invalid-email", // Invalid email
        source: "ebook",
      })
    ).rejects.toThrow();
  });
});

describe("leads.list", () => {
  it("requires admin role", async () => {
    const ctx = createPublicContext();
    const caller = appRouter.createCaller(ctx);

    await expect(caller.leads.list()).rejects.toThrow();
  });

  it("allows admin to list leads", async () => {
    const ctx = createAdminContext();
    const caller = appRouter.createCaller(ctx);

    const result = await caller.leads.list();

    expect(Array.isArray(result)).toBe(true);
  });
});

describe("leads.count", () => {
  it("requires admin role", async () => {
    const ctx = createPublicContext();
    const caller = appRouter.createCaller(ctx);

    await expect(caller.leads.count()).rejects.toThrow();
  });

  it("returns leads count for admin", async () => {
    const ctx = createAdminContext();
    const caller = appRouter.createCaller(ctx);

    const result = await caller.leads.count();

    expect(typeof result).toBe("number");
    expect(result).toBeGreaterThanOrEqual(0);
  });
});

describe("leads.uncontactedCount", () => {
  it("requires admin role", async () => {
    const ctx = createPublicContext();
    const caller = appRouter.createCaller(ctx);

    await expect(caller.leads.uncontactedCount()).rejects.toThrow();
  });

  it("returns uncontacted count for admin", async () => {
    const ctx = createAdminContext();
    const caller = appRouter.createCaller(ctx);

    const result = await caller.leads.uncontactedCount();

    expect(typeof result).toBe("number");
    expect(result).toBeGreaterThanOrEqual(0);
  });
});
