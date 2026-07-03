import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, router } from "./_core/trpc";
import { z } from "zod";
import * as contactMessagesDb from "./contactMessages";
import * as leadsDb from "./leads";
import { notifyOwner } from "./_core/notification";

export const appRouter = router({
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
        
        // Notify owner about new contact message (non-blocking, graceful failure)
        notifyOwner({
          title: "Nova Mensagem de Contato!",
          content: `Uma nova mensagem foi recebida:\n\nNome: ${input.name}\nEmail: ${input.email}\nMensagem: ${input.message.substring(0, 100)}${input.message.length > 100 ? '...' : ''}\n\nAcesse o painel administrativo para responder.`,
        }).catch((error) => {
          console.warn("[ContactMessages] Failed to notify owner:", error);
        });
        
        return result;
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
        
        // Notify owner about new lead (non-blocking, graceful failure)
        const whatsappInfo = input.whatsapp ? `\nWhatsApp: ${input.whatsapp}` : "";
        notifyOwner({
          title: "Novo Lead do E-book!",
          content: `Um novo lead acabou de baixar o e-book:\n\nNome: ${input.name}\nEmail: ${input.email}${whatsappInfo}\n\nAcesse o painel administrativo para mais detalhes.`,
        }).catch((error) => {
          console.warn("[Leads] Failed to notify owner:", error);
        });
        
        return { success: true, alreadyExists: false };
      }),
  }),
});

export type AppRouter = typeof appRouter;
