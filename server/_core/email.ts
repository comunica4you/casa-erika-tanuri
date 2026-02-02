import { TRPCError } from "@trpc/server";
import { ENV } from "./env";

export type EmailPayload = {
  to: string;
  subject: string;
  html: string;
};

const buildEmailEndpointUrl = (baseUrl: string): string => {
  const normalizedBase = baseUrl.endsWith("/") ? baseUrl : `${baseUrl}/`;
  return new URL("webdevtoken.v1.WebDevService/SendEmail", normalizedBase).toString();
};

/**
 * Send email using Manus Email Service
 * Returns `true` if email was sent successfully, `false` otherwise
 */
export async function sendEmail(payload: EmailPayload): Promise<boolean> {
  const { to, subject, html } = payload;

  if (!to || !subject || !html) {
    throw new TRPCError({
      code: "BAD_REQUEST",
      message: "Email to, subject, and html are required.",
    });
  }

  if (!ENV.forgeApiUrl) {
    console.warn("[Email] Forge API URL is not configured.");
    return false;
  }

  if (!ENV.forgeApiKey) {
    console.warn("[Email] Forge API key is not configured.");
    return false;
  }

  const endpoint = buildEmailEndpointUrl(ENV.forgeApiUrl);

  try {
    const response = await fetch(endpoint, {
      method: "POST",
      headers: {
        accept: "application/json",
        authorization: `Bearer ${ENV.forgeApiKey}`,
        "content-type": "application/json",
        "connect-protocol-version": "1",
      },
      body: JSON.stringify({ to, subject, html }),
    });

    if (!response.ok) {
      const detail = await response.text().catch(() => "");
      console.warn(
        `[Email] Failed to send email (${response.status} ${response.statusText})${
          detail ? `: ${detail}` : ""
        }`
      );
      return false;
    }

    console.log(`[Email] Successfully sent email to ${to}`);
    return true;
  } catch (error) {
    console.warn("[Email] Error calling email service:", error);
    return false;
  }
}

/**
 * Send welcome email after ebook download
 */
export async function sendEbookWelcomeEmail(name: string, email: string): Promise<boolean> {
  const subject = "Bem-vinda(o) à Casa Érika Tanuri! 🌟";
  
  const html = `
<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Bem-vinda(o)!</title>
</head>
<body style="margin: 0; padding: 0; font-family: Arial, sans-serif; background-color: #f5f5f5;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background-color: #f5f5f5; padding: 20px;">
    <tr>
      <td align="center">
        <table width="600" cellpadding="0" cellspacing="0" style="background-color: #ffffff; border-radius: 8px; overflow: hidden; box-shadow: 0 2px 4px rgba(0,0,0,0.1);">
          <!-- Header -->
          <tr>
            <td style="background: linear-gradient(135deg, #8FBC8F 0%, #9ACD32 100%); padding: 40px 20px; text-align: center;">
              <h1 style="color: #ffffff; margin: 0; font-size: 28px;">Casa Érika Tanuri</h1>
              <p style="color: #ffffff; margin: 10px 0 0 0; font-size: 14px; opacity: 0.9;">Reabilitação Visual Infantil</p>
            </td>
          </tr>
          
          <!-- Content -->
          <tr>
            <td style="padding: 40px 30px;">
              <h2 style="color: #333333; margin: 0 0 20px 0; font-size: 24px;">Olá, ${name}! 👋</h2>
              
              <p style="color: #666666; line-height: 1.6; margin: 0 0 15px 0;">
                Que alegria ter você conosco! Obrigada por baixar nosso e-book <strong>"Desvendando o Mundo com Novos Olhos"</strong>.
              </p>
              
              <p style="color: #666666; line-height: 1.6; margin: 0 0 15px 0;">
                Este material foi criado com muito carinho para ajudar famílias a entenderem melhor o desenvolvimento visual infantil e descobrirem formas práticas de estimular seus filhos em casa.
              </p>
              
              <div style="background-color: #f9f9f9; border-left: 4px solid #8FBC8F; padding: 20px; margin: 25px 0;">
                <h3 style="color: #333333; margin: 0 0 15px 0; font-size: 18px;">📚 O que você vai encontrar:</h3>
                <ul style="color: #666666; line-height: 1.8; margin: 0; padding-left: 20px;">
                  <li>10 atividades práticas passo a passo</li>
                  <li>Cartões de alto contraste para imprimir</li>
                  <li>Explicações sobre diagnósticos comuns</li>
                  <li>Dicas de adaptação do ambiente</li>
                </ul>
              </div>
              
              <p style="color: #666666; line-height: 1.6; margin: 0 0 25px 0;">
                Lembre-se: este material é educativo e não substitui uma avaliação especializada. Se você tiver dúvidas ou quiser um acompanhamento personalizado, estamos aqui para ajudar!
              </p>
              
              <!-- CTA Button -->
              <table width="100%" cellpadding="0" cellspacing="0">
                <tr>
                  <td align="center" style="padding: 10px 0;">
                    <a href="https://wa.me/5562999884398" style="display: inline-block; background-color: #8FBC8F; color: #ffffff; text-decoration: none; padding: 15px 40px; border-radius: 25px; font-weight: bold; font-size: 16px;">
                      Agendar Avaliação
                    </a>
                  </td>
                </tr>
              </table>
              
              <p style="color: #999999; font-size: 14px; line-height: 1.6; margin: 25px 0 0 0; text-align: center;">
                Estamos à disposição para qualquer dúvida!<br>
                <strong>WhatsApp:</strong> (62) 99988-4398
              </p>
            </td>
          </tr>
          
          <!-- Footer -->
          <tr>
            <td style="background-color: #f9f9f9; padding: 30px; text-align: center; border-top: 1px solid #eeeeee;">
              <p style="color: #999999; font-size: 12px; line-height: 1.6; margin: 0 0 10px 0;">
                <strong>Casa Érika Tanuri</strong><br>
                Rua J-03, Nº 42, Qd. 14, Lt. 16 - Setor Jaó, Goiânia – GO<br>
                CREFITO 19-36518F
              </p>
              
              <div style="margin: 20px 0;">
                <a href="https://www.instagram.com/reabilitacaovisual.erikatanuri/" style="display: inline-block; margin: 0 10px;">
                  <img src="https://cdn-icons-png.flaticon.com/512/174/174855.png" alt="Instagram" width="24" height="24">
                </a>
                <a href="https://www.facebook.com/erikatanuri.fisio/" style="display: inline-block; margin: 0 10px;">
                  <img src="https://cdn-icons-png.flaticon.com/512/174/174848.png" alt="Facebook" width="24" height="24">
                </a>
                <a href="https://www.youtube.com/channel/UCvfCZCZaF5VMW8Af5yvOeJA" style="display: inline-block; margin: 0 10px;">
                  <img src="https://cdn-icons-png.flaticon.com/512/174/174883.png" alt="YouTube" width="24" height="24">
                </a>
              </div>
              
              <p style="color: #cccccc; font-size: 11px; margin: 15px 0 0 0;">
                Desenvolvido com ❤️ e Acessibilidade por <a href="https://www.comunica4you.com/" style="color: #8FBC8F; text-decoration: none;">Comunica 4 You</a>
              </p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>
  `;

  return await sendEmail({ to: email, subject, html });
}
