"use client";

import type { MouseEvent, ReactNode } from "react";
import { EMAIL } from "@/lib/constants";

interface EmailLinkProps {
  subject: string;
  body: string;
  className?: string;
  children: ReactNode;
}

/** iPads call themselves Macs, so the touch points tell them apart. */
function isPhoneOrTablet(): boolean {
  return /Android|iPhone|iPad|iPod/i.test(navigator.userAgent) || (/Mac/.test(navigator.userAgent) && navigator.maxTouchPoints > 1);
}

/**
 * Starts an email to us. On a computer it opens Gmail in the browser, because a mailto link there
 * opens Outlook (owner, 2026-12-25). Phones keep mailto, which opens the phone's own mail app.
 */
export function EmailLink({ subject, body, className, children }: EmailLinkProps) {
  const su = encodeURIComponent(subject);
  const text = encodeURIComponent(body);

  function handleClick(event: MouseEvent<HTMLAnchorElement>) {
    if (isPhoneOrTablet()) return;
    event.preventDefault();
    window.open(
      `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(EMAIL)}&su=${su}&body=${text}`,
      "_blank",
      "noopener,noreferrer",
    );
  }

  return (
    <a href={`mailto:${EMAIL}?subject=${su}&body=${text}`} onClick={handleClick} className={className}>
      {children}
    </a>
  );
}
