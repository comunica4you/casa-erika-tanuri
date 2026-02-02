import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, protectedProcedure, adminProcedure, router } from "./_core/trpc";
import { z } from "zod";
import * as notificationsDb from "./notifications";
import * as contactMessagesDb from "./contactMessages";
import * as leadsDb from "./leads";
import { sendEbookWelcomeEmail } from "./_core/email";
import { notifyOwner } from "./_core/notification";

export const appRouter = router({
    // if you need to use socket.io, read and register route in server/_core/index.ts, all api should start with '/api/' so that the gateway can route correctly
  system: systemRouter,
  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return {
        success: true,
      } as const;
    }),
  }),

  notifications: router({
    list: protectedProcedure.query(async ({ ctx }) => {
      return await notificationsDb.getUserNotifications(ctx.user.id);
    }),
    unreadCount: protectedProcedure.query(async ({ ctx }) => {
      return await notificationsDb.getUnreadCount(ctx.user.id);
    }),
    markAsRead: protectedProcedure
      .input(z.object({ id: z.number() }))
      .mutation(async ({ ctx, input }) => {
        return await notificationsDb.markAsRead(input.id, ctx.user.id);
      }),
    markAllAsRead: protectedProcedure.mutation(async ({ ctx }) => {
      return await notificationsDb.markAllAsRead(ctx.user.id);
    }),
    delete: protectedProcedure
      .input(z.object({ id: z.number() }))
      .mutation(async ({ ctx, input }) => {
        return await notificationsDb.deleteNotification(input.id, ctx.user.id);
      }),
    create: protectedProcedure
      .input(
        z.object({
          userId: z.number(),
          title: z.string(),
          message: z.string(),
          type: z.enum(["info", "success", "warning", "error"]).default("info"),
        })
      )
      .mutation(async ({ input }) => {
        return await notificationsDb.createNotification(input);
      }),
  }),

  contactMessages: router({
    // Public endpoint to submit contact form
    create: publicProcedure
      .input(
        z.object({
          name: z.string().min(2, "Nome deve ter pelo menos 2 caracteres"),
          email: z.string().email("Email inválido"),
          message: z.string().min(10, "Mensagem deve ter pelo menos 10 caracteres"),
        })
      )
      .mutation(async ({ input }) => {
        const result = await contactMessagesDb.createContactMessage(input);
        
        // Notify owner about new contact message (non-blocking)
        notifyOwner({
          title: "\u1F4E7 Nova Mensagem de Contato!",
          content: `Uma nova mensagem foi recebida:\n\n\u1F464 Nome: ${input.name}\n\u2709\uFE0F Email: ${input.email}\n\u1F4AC Mensagem: ${input.message.substring(0, 100)}${input.message.length > 100 ? '...' : ''}\n\nAcesse o painel administrativo para responder.`,
        }).catch((error) => {
          console.error("[ContactMessages] Failed to notify owner:", error);
        });
        
        return result;
      }),
    
    // Admin-only endpoints
    list: adminProcedure.query(async () => {
      return await contactMessagesDb.getAllContactMessages();
    }),
    unreadCount: adminProcedure.query(async () => {
      return await contactMessagesDb.getUnreadMessagesCount();
    }),
    unrepliedCount: adminProcedure.query(async () => {
      return await contactMessagesDb.getUnrepliedMessagesCount();
    }),
    markAsRead: adminProcedure
      .input(z.object({ id: z.number() }))
      .mutation(async ({ input }) => {
        return await contactMessagesDb.markMessageAsRead(input.id);
      }),
    markAsReplied: adminProcedure
      .input(z.object({ id: z.number() }))
      .mutation(async ({ input }) => {
        return await contactMessagesDb.markMessageAsReplied(input.id);
      }),
    delete: adminProcedure
      .input(z.object({ id: z.number() }))
      .mutation(async ({ input }) => {
        return await contactMessagesDb.deleteContactMessage(input.id);
      }),
  }),

  leads: router({
    // Public endpoint to capture leads
    create: publicProcedure
      .input(
        z.object({
          name: z.string().min(2, "Nome deve ter pelo menos 2 caracteres"),
          email: z.string().email("Email inválido"),
          whatsapp: z.string().optional(),
          source: z.string().default("ebook"),
        })
      )
      .mutation(async ({ input }) => {
        // Check if email already exists
        const exists = await leadsDb.emailExists(input.email);
        if (exists) {
          return { success: true, alreadyExists: true };
        }
        await leadsDb.createLead(input);
        
        // Send welcome email (non-blocking)
        sendEbookWelcomeEmail(input.name, input.email).catch((error) => {
          console.error("[Leads] Failed to send welcome email:", error);
        });
        
        // Notify owner about new lead (non-blocking)
        const whatsappInfo = input.whatsapp ? `\nWhatsApp: ${input.whatsapp}` : "";
        notifyOwner({
          title: "\u1F4E9 Novo Lead do E-book!",
          content: `Um novo lead acabou de baixar o e-book:\n\n\u1F464 Nome: ${input.name}\n\u2709\uFE0F Email: ${input.email}${whatsappInfo}\n\nAcesse o painel administrativo para mais detalhes.`,
        }).catch((error) => {
          console.error("[Leads] Failed to notify owner:", error);
        });
        
        return { success: true, alreadyExists: false };
      }),
    
    // Admin-only endpoints
    list: adminProcedure.query(async () => {
      return await leadsDb.getAllLeads();
    }),
    count: adminProcedure.query(async () => {
      return await leadsDb.getLeadsCount();
    }),
    uncontactedCount: adminProcedure.query(async () => {
      return await leadsDb.getUncontactedLeadsCount();
    }),
    markAsContacted: adminProcedure
      .input(z.object({ id: z.number() }))
      .mutation(async ({ input }) => {
        return await leadsDb.markLeadAsContacted(input.id);
      }),
    delete: adminProcedure
      .input(z.object({ id: z.number() }))
      .mutation(async ({ input }) => {
        return await leadsDb.deleteLead(input.id);
      }),
  }),
});

export type AppRouter = typeof appRouter;
