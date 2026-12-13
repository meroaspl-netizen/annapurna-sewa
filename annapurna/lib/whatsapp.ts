import { WHATSAPP_NUMBER } from "./constants";

/**
 * The numbered list of documents a request message carries, so the team sees
 * at once what the customer is sending. Starts with a blank line.
 */
export function documentLines(title: string, documents: string[]): string[] {
  return ["", title, ...documents.map((item, index) => `${index + 1}. ${item}`)];
}

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
