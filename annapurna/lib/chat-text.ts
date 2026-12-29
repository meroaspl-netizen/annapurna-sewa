import { SITE_URL } from "./constants";

export type ChatPart =
  | { kind: "text"; text: string }
  | { kind: "bold"; text: string }
  | { kind: "link"; text: string; href: string; own: boolean };

/** An assistant's answer as parts to draw: *bold* and web addresses, the rest plain text. */
export function chatParts(text: string): ChatPart[] {
  const parts: ChatPart[] = [];
  let from = 0;
  for (const match of text.matchAll(/https?:\/\/[^\s*<>"]+[^\s*<>".,;:!?)।]|\*([^*\n]+)\*/g)) {
    if (match.index > from) parts.push({ kind: "text", text: text.slice(from, match.index) });
    if (match[1] !== undefined) parts.push({ kind: "bold", text: match[1] });
    else {
      const url = match[0];
      const own = url === SITE_URL || url.startsWith(`${SITE_URL}/`);
      parts.push({ kind: "link", text: url.replace(/^https?:\/\/(www\.)?/, ""), href: own ? url.slice(SITE_URL.length) || "/" : url, own });
    }
    from = match.index + match[0].length;
  }
  if (from < text.length) parts.push({ kind: "text", text: text.slice(from) });
  return parts;
}
