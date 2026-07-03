import { ENV } from "./env";

export type NotificationPayload = {
  title: string;
  content: string;
};

const TITLE_MAX_LENGTH = 1200;
const CONTENT_MAX_LENGTH = 20000;

const trimValue = (value: string): string => value.trim();
const isNonEmptyString = (value: unknown): value is string =>
  typeof value === "string" && value.trim().length > 0;

const buildEndpointUrl = (baseUrl: string): string => {
  const normalizedBase = baseUrl.endsWith("/")
    ? baseUrl
    : `${baseUrl}/`;
  return new URL(
    "webdevtoken.v1.WebDevService/SendNotification",
    normalizedBase
  ).toString();
};

/**
 * Dispatches a project-owner notification.
 * Returns `true` if the request was accepted, `false` when the service
 * is not configured or cannot be reached.
 * 
 * When running standalone (without Manus), this will simply log the
 * notification to console and return false gracefully.
 */
export async function notifyOwner(
  payload: NotificationPayload
): Promise<boolean> {
  const { title, content } = payload;

  if (!isNonEmptyString(title) || !isNonEmptyString(content)) {
    console.warn("[Notification] Title and content are required.");
    return false;
  }

  const trimmedTitle = trimValue(title).substring(0, TITLE_MAX_LENGTH);
  const trimmedContent = trimValue(content).substring(0, CONTENT_MAX_LENGTH);

  // If Forge API is not configured (standalone mode), log to console and return
  if (!ENV.forgeApiUrl || !ENV.forgeApiKey) {
    console.log("[Notification] (standalone mode) Notification not sent - service not configured:");
    console.log(`  Title: ${trimmedTitle}`);
    console.log(`  Content: ${trimmedContent.substring(0, 100)}...`);
    return false;
  }

  const endpoint = buildEndpointUrl(ENV.forgeApiUrl);

  try {
    const response = await fetch(endpoint, {
      method: "POST",
      headers: {
        accept: "application/json",
        authorization: `Bearer ${ENV.forgeApiKey}`,
        "content-type": "application/json",
        "connect-protocol-version": "1",
      },
      body: JSON.stringify({ title: trimmedTitle, content: trimmedContent }),
    });

    if (!response.ok) {
      const detail = await response.text().catch(() => "");
      console.warn(
        `[Notification] Failed to notify owner (${response.status} ${response.statusText})${
          detail ? `: ${detail}` : ""
        }`
      );
      return false;
    }

    return true;
  } catch (error) {
    console.warn("[Notification] Error calling notification service:", error);
    return false;
  }
}
