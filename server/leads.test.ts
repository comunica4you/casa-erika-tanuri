import { describe, it, expect } from "vitest";
import { appRouter } from "./routers";
import type { TrpcContext } from "./_core/context";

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

describe("contactMessages.create", () => {
  it("allows public users to submit contact form", async () => {
    const ctx = createPublicContext();
    const caller = appRouter.createCaller(ctx);

    const result = await caller.contactMessages.create({
      name: "Maria Silva",
      email: `contato-${Date.now()}@example.com`,
      message: "Gostaria de agendar uma avaliação para meu filho.",
    });

    // Should return truthy result (created successfully)
    expect(result).toBeTruthy();
  });

  it("validates required fields", async () => {
    const ctx = createPublicContext();
    const caller = appRouter.createCaller(ctx);

    // Name too short
    await expect(
      caller.contactMessages.create({
        name: "A",
        email: "test@example.com",
        message: "Mensagem de teste com mais de 10 caracteres",
      })
    ).rejects.toThrow();

    // Invalid email
    await expect(
      caller.contactMessages.create({
        name: "Test User",
        email: "invalid-email",
        message: "Mensagem de teste com mais de 10 caracteres",
      })
    ).rejects.toThrow();

    // Message too short
    await expect(
      caller.contactMessages.create({
        name: "Test User",
        email: "test@example.com",
        message: "Curta",
      })
    ).rejects.toThrow();
  });
});
