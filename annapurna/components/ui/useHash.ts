"use client";

import { useSyncExternalStore } from "react";

const EVENT = "annapurna-hash";

function subscribe(onChange: () => void) {
  for (const name of ["hashchange", "popstate", EVENT]) window.addEventListener(name, onChange);
  return () => {
    for (const name of ["hashchange", "popstate", EVENT]) window.removeEventListener(name, onChange);
  };
}

/** The part of the address after "#", without the "#". Empty on the server. */
export function useHash(): string {
  return useSyncExternalStore(subscribe, () => window.location.hash.slice(1), () => "");
}

/** Changes only the "#" part of the address, without loading or scrolling. */
export function setHash(hash: string, how: "push" | "replace", state: object | null = null) {
  const url = window.location.pathname + window.location.search + hash;
  if (how === "push") window.history.pushState(state, "", url);
  else window.history.replaceState(state, "", url);
  window.dispatchEvent(new Event(EVENT));
}
