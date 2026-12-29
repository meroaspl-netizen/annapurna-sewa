import { Poppins, Noto_Sans_Devanagari } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import type { Lang } from "@/lib/i18n";
import { FeeCalculator } from "@/components/calculator/FeeCalculator";
import { ServiceWorkspace } from "@/components/services/ServiceWorkspace";
import { getNotices, toNoticeView } from "@/lib/notices";
import { BackgroundLayer } from "@/components/layout/BackgroundLayer";
import { FloatingAi } from "@/components/layout/FloatingAi";
import { FloatingWhatsApp } from "@/components/layout/FloatingWhatsApp";
import { AppSideBadge } from "@/components/app/AppSideBadge";
import { RadioProvider } from "@/components/app/RadioProvider";
import { BackToTop } from "@/components/layout/BackToTop";
import { LangProvider } from "@/components/ui/LangProvider";
import { ToastProvider } from "@/components/ui/ToastProvider";
import "@/app/globals.css";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-poppins",
  display: "swap",
});

const notoDevanagari = Noto_Sans_Devanagari({
  subsets: ["devanagari"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-noto-devanagari",
  display: "swap",
});

/** The document shell shared by both root layouts; they differ only in `lang`. */
export function RootShell({ lang, children }: { lang: Lang; children: React.ReactNode }) {
  return (
    <html lang={lang} className={`${poppins.variable} ${notoDevanagari.variable}`}>
      <body className="relative min-h-screen">
        <noscript>
          <style>{`.js-reveal { opacity: 1 !important; transform: none !important; }`}</style>
        </noscript>
        <LangProvider lang={lang}>
          <ToastProvider>
            <RadioProvider>
              <BackgroundLayer />
              {children}
              <FeeCalculator />
              <ServiceWorkspace notices={getNotices().map((notice) => toNoticeView(notice, lang))} />
              <FloatingAi />
              <FloatingWhatsApp />
              <AppSideBadge />
              <BackToTop lang={lang} />
            </RadioProvider>
          </ToastProvider>
        </LangProvider>
        {/* Visitor counts for the owner's Vercel dashboard only: no cookies, nothing shown on the site. */}
        <Analytics />
      </body>
    </html>
  );
}
