import type { ReactNode } from "react";
import Link from "next/link";
import { getDictionary, PATHS, type Lang } from "@/lib/i18n";
import { cn } from "@/lib/cn";
import { Footer } from "@/components/footer/Footer";
import { Header } from "@/components/layout/Header";

interface ServicePageProps {
  lang: Lang;
  page: "shram" | "newShram" | "ticket" | "ssf" | "police" | "passport" | "faq" | "refund" | "ask" | "ssfHospitals" | "reminder" | "welfare" | "fraud" | "documents" | "nid" | "healthInsurance" | "returning" | "bankIpo" | "licence" | "embassy" | "visa" | "official" | "app" | "medical" | "about" | "shramCheck" | "destinations" | "privacy";
  title: string;
  intro: string;
  children: ReactNode;
}

/** The heading is as wide as what is below it, so both start on the same line. The rest are max-w-3xl. */
const WIDE: Partial<Record<ServicePageProps["page"], string>> = {
  shram: "max-w-5xl",
  ssf: "max-w-5xl",
  ticket: "max-w-5xl",
  destinations: "max-w-5xl",
  ssfHospitals: "max-w-4xl",
};

/** One service on its own page, with its own link to share on WhatsApp. */
export function ServicePage({
  lang,
  page,
  title,
  intro,
  children,
}: ServicePageProps) {
  const t = getDictionary(lang);

  return (
    <div className="flex min-h-screen flex-col">
      <Header lang={lang} page={page} />
      <main className="flex-1 pb-16">
        <div className={cn("mx-auto max-w-3xl px-4 pt-8 sm:px-6", WIDE[page])}>
          <Link
            href={PATHS.home[lang]}
            className="text-sm font-semibold text-primary-dark underline"
          >
            ← {t.backHome}
          </Link>
          <h1 className="mt-4 text-2xl font-bold text-dark sm:text-3xl">
            {title}
          </h1>
          <p className="mt-2 max-w-2xl text-dark/75">{intro}</p>
        </div>
        {children}
      </main>
      <Footer lang={lang} />
    </div>
  );
}
