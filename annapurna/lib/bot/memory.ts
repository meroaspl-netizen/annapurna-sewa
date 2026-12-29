// Short memory of a chat, kept in Vercel's Runtime Cache for a few hours. There is no database:
// if the memory is lost, the assistant only forgets the earlier part of the chat.

import { getCache } from "@vercel/functions";

export interface Memory {
  get: (key: string) => Promise<unknown>;
  set: (key: string, value: unknown, seconds: number) => Promise<void>;
}

export function vercelMemory(): Memory {
  const cache = getCache({ namespace: "whatsapp-bot" });
  return {
    get: (key) => cache.get(key),
    set: (key, value, seconds) => cache.set(key, value, { ttl: seconds }),
  };
}

export function testMemory(): Memory {
  const map = new Map<string, unknown>();
  return {
    get: async (key) => map.get(key),
    set: async (key, value) => void map.set(key, value),
  };
}
