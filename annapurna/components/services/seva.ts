import type { MouseEvent } from "react";
import { setHash } from "@/components/ui/useHash";
import { parseSevaHash, sevaHash } from "@/lib/service-hub";

/** How many steps of the window this visitor opened from here, so Back and Close know how far to go. */
export const sevaDepth = (): number => Number(window.history.state?.sevaDepth) || 0;

/** Opens a service at its question, or at an answer. The page behind stays where it is. */
export function openSeva(cardId: string, optionId?: string) {
  setHash(sevaHash(cardId, optionId), "push", { sevaDepth: sevaDepth() + 1 });
}

/** One step back: the same as the phone's Back button. A shared link has nothing behind it, so it goes to the question, or to `before`. */
export function backSeva(cardId: string, before?: string) {
  if (sevaDepth() > 0) window.history.back();
  else setHash(sevaHash(cardId, before), "replace");
}

export function closeSeva() {
  const clear = () => {
    if (parseSevaHash(window.location.hash.slice(1))) setHash("", "replace");
  };
  const depth = sevaDepth();
  if (depth === 0) return clear();
  window.addEventListener("popstate", clear, { once: true });
  window.history.go(-depth);
}

/** For real links to a service's page: a plain tap opens the window, "open in a new tab" still opens the page. */
export function onSevaLink(event: MouseEvent, cardId: string) {
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
  event.preventDefault();
  openSeva(cardId);
}
