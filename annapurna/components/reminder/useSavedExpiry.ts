"use client";

import { useEffect, useSyncExternalStore } from "react";
import { parseSaved, type SavedExpiry } from "@/lib/permit-reminder";

const KEY = "annapurna-permit-expiry";
const EVENT = "annapurna-permit";
/** Used when the browser does not let the site keep anything (private windows): lasts until the page is closed. */
let memory = "";

function read(): string {
  try {
    return localStorage.getItem(KEY) ?? memory;
  } catch {
    return memory;
  }
}

function subscribe(onChange: () => void) {
  for (const name of ["storage", EVENT]) window.addEventListener(name, onChange);
  return () => {
    for (const name of ["storage", EVENT]) window.removeEventListener(name, onChange);
  };
}

/** Keeps the date in this browser only; null forgets it. */
export function saveExpiry(expiry: string | null) {
  memory = expiry ? JSON.stringify({ expiry, savedAt: Date.now() }) : "";
  try {
    if (memory) localStorage.setItem(KEY, memory);
    else localStorage.removeItem(KEY);
  } catch {
    // The memory copy above is enough for this visit.
  }
  window.dispatchEvent(new Event(EVENT));
}

export function useSavedExpiry(): SavedExpiry | null {
  const raw = useSyncExternalStore(subscribe, read, () => "");
  const saved = parseSaved(raw);
  // Its month is over (or it is damaged): really remove it, as the privacy page says.
  const over = raw !== "" && saved === null;
  useEffect(() => {
    if (over) saveExpiry(null);
  }, [over]);
  return saved;
}
