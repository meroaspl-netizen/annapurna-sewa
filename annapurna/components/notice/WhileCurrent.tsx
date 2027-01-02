"use client";

import { useSyncExternalStore, type ReactNode } from "react";
import { isCurrent } from "@/lib/notice-date";

const noChange = () => () => {};

/** Hides a news update after its last day, also on a page built before that day. */
export function WhileCurrent({ update, children }: { update?: { until: string }; children: ReactNode }) {
  const show = useSyncExternalStore(noChange, () => isCurrent({ update }), () => true);
  return show ? children : null;
}
