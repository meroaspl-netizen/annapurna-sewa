// The WhatsApp Cloud API side: check that a call really comes from Meta, read it, and send a reply.

import { createHmac, timingSafeEqual } from "node:crypto";

export interface Incoming {
  kind: "customer";
  /** WhatsApp's own ID of the message, for spotting repeats. */
  id: string;
  /** The customer: a phone number, or Meta's user ID when the customer hides the number behind a username. */
  customer: string;
  sentAt: number;
  type: string;
  text: string;
}

/** Our own team answered this customer from the WhatsApp Business app. */
export interface TeamReply {
  kind: "team";
  customers: string[];
  sentAt: number;
}

export type BotEvent = Incoming | TeamReply;

export function isFromMeta(body: string, header: string | null, secret: string): boolean {
  const expected = Buffer.from(`sha256=${createHmac("sha256", secret).update(body, "utf8").digest("hex")}`);
  const given = Buffer.from(header ?? "");
  return given.length === expected.length && timingSafeEqual(given, expected);
}

type Json = Record<string, unknown>;
const object = (value: unknown): Json => (typeof value === "object" && value !== null ? (value as Json) : {});
const array = (value: unknown): Json[] => (Array.isArray(value) ? value.map(object) : []);
const string = (value: unknown): string => (typeof value === "string" ? value : "");

/** The text a customer typed, tapped or wrote under a photo. */
function readText(message: Json): string {
  const type = string(message.type);
  if (type === "text") return string(object(message.text).body);
  if (type === "button") return string(object(message.button).text);
  if (type === "interactive") {
    const interactive = object(message.interactive);
    return string(object(interactive.button_reply).title) || string(object(interactive.list_reply).title);
  }
  return string(object(message[type]).caption);
}

/** Everything in one webhook call that concerns our number. Delivery receipts are left out. */
export function readEvents(payload: unknown, phoneNumberId: string): BotEvent[] {
  const events: BotEvent[] = [];
  for (const entry of array(object(payload).entry)) {
    for (const change of array(entry.changes)) {
      const value = object(change.value);
      if (string(object(value.metadata).phone_number_id) !== phoneNumberId) continue;

      if (change.field === "messages") {
        for (const message of array(value.messages)) {
          const customer = string(message.from) || string(message.from_user_id);
          const id = string(message.id);
          if (!customer || !id || message.group_id) continue;
          events.push({
            kind: "customer",
            id,
            customer,
            sentAt: Number(message.timestamp) * 1000,
            type: string(message.type),
            text: readText(message).trim(),
          });
        }
      }

      if (change.field === "smb_message_echoes") {
        for (const echo of array(value.message_echoes)) {
          const customers = [string(echo.to), string(echo.to_user_id)].filter(Boolean);
          if (customers.length) events.push({ kind: "team", customers, sentAt: Number(echo.timestamp) * 1000 });
        }
      }
    }
  }
  return events;
}

export async function sendText(customer: string, text: string): Promise<void> {
  const version = process.env.WHATSAPP_API_VERSION || "v23.0";
  const address = /^\d+$/.test(customer) ? { to: customer } : { recipient: customer };
  const response = await fetch(`https://graph.facebook.com/${version}/${process.env.WHATSAPP_PHONE_NUMBER_ID}/messages`, {
    method: "POST",
    headers: { Authorization: `Bearer ${process.env.WHATSAPP_TOKEN}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      messaging_product: "whatsapp",
      recipient_type: "individual",
      ...address,
      type: "text",
      text: { body: text.slice(0, 4096), preview_url: false },
    }),
    signal: AbortSignal.timeout(15_000),
  });
  if (!response.ok) {
    const code = object(object(await response.json().catch(() => null)).error).code;
    throw new Error(`WhatsApp send failed: ${response.status} code ${String(code)}`);
  }
}
