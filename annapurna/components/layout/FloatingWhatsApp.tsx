"use client";

import { usePathname } from "next/navigation";
import { PHONE_DISPLAY, WHATSAPP_MESSAGES } from "@/lib/constants";
import { PATHS } from "@/lib/i18n";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { useLang } from "@/components/ui/LangProvider";
import { useCooldown } from "@/components/ui/useCooldown";
import { useToast } from "@/components/ui/ToastProvider";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";

/** Information-only pages send people to the government office, not to us, so they have no WhatsApp button. */
export function isInfoOnlyPage(pathname: string): boolean {
  const pages = [PATHS.welfare, PATHS.fraud, PATHS.documents, PATHS.nid, PATHS.embassy, PATHS.visa, PATHS.official, PATHS.medical];
  return pages.some((p) => pathname === p.ne || pathname === p.en);
}

/** The AI chat fills the whole screen and has its own WhatsApp button. */
export function isChatPage(pathname: string): boolean {
  return pathname === PATHS.ai.ne || pathname === PATHS.ai.en;
}

export function FloatingWhatsApp() {
  const { t } = useLang();
  const attempt = useCooldown();
  const { showToast } = useToast();
  const pathname = usePathname();

  if (isInfoOnlyPage(pathname) || isChatPage(pathname)) return null;

  return (
    <button
      type="button"
      aria-label={t.whatsAppLabel}
      onClick={() => {
        if (!attempt()) {
          showToast(t.toastWait);
          return;
        }
        window.open(buildWhatsAppUrl(WHATSAPP_MESSAGES.general), "_blank", "noopener,noreferrer");
        showToast(t.toastWhatsApp);
      }}
      className="fixed bottom-0 right-0 z-40 flex h-14 w-1/2 items-center justify-center gap-2 bg-[#25D366] text-sm font-semibold text-white sm:bottom-6 sm:right-6 sm:size-14 sm:rounded-full sm:shadow-brand sm:transition-transform sm:hover:scale-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#25D366]"
    >
      <WhatsAppIcon className="size-5 sm:size-7" />
      <span className="flex flex-col items-start leading-tight sm:hidden">
        <span>WhatsApp</span>
        <span className="text-[11px] font-medium opacity-95">
          {PHONE_DISPLAY.replace("+977 ", "")} · {t.whatsAppTapHint}
        </span>
      </span>
    </button>
  );
}
