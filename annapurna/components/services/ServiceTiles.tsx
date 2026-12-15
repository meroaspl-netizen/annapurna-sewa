import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  BookUser,
  CalendarClock,
  HeartHandshake,
  Car,
  IdCard,
  Landmark,
  ShieldAlert,
  Stamp,
  ScanSearch,
  Newspaper,
  Stethoscope,
  CheckCircle2,
  Briefcase,
  FileText,
  FileSearch,
  Hospital,
  MessageCircleQuestion,
  Search,
  ReceiptText,
  Plane,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react";
import { fill, getDictionary, PATHS, type Lang } from "@/lib/i18n";
import { SSF_HOSPITALS } from "@/lib/ssf-hospitals";
import { cn } from "@/lib/cn";
import { REGISTRATION_NUMBER } from "@/lib/constants";
import { AppPromo } from "@/components/app/AppPromo";

interface Tile {
  page:
    | "shram"
    | "newShram"
    | "ticket"
    | "ssf"
    | "police"
    | "passport"
    | "faq"
    | "refund"
    | "ask"
    | "ssfHospitals"
    | "reminder"
    | "welfare"
    | "fraud"
    | "documents"
    | "nid"
    | "licence"
    | "embassy"
    | "visa"
    | "official"
    | "medical"
    | "shramCheck";
  Icon: LucideIcon;
  title: string;
  text: string;
  /** Badge colour, card tint and border. */
  tone: { badge: string; card: string };
}

/** The services as big buttons, each opening its own page. */
export function ServiceTiles({ lang }: { lang: Lang }) {
  const t = getDictionary(lang);
  const allTiles: Tile[] = [
    {
      page: "shram",
      Icon: FileText,
      title: t.tileShramTitle,
      text: t.tileShramText,
      tone: {
        badge: "from-blue-500 to-blue-700",
        card: "border-blue-200 bg-blue-50/80 hover:border-blue-400",
      },
    },
    {
      page: "newShram",
      Icon: Briefcase,
      title: t.tileNewShramTitle,
      text: t.tileNewShramText,
      tone: {
        badge: "from-sky-500 to-sky-700",
        card: "border-sky-200 bg-sky-50/80 hover:border-sky-400",
      },
    },
    {
      page: "ticket",
      Icon: Plane,
      title: t.tileTicketTitle,
      text: t.tileTicketText,
      tone: {
        badge: "from-orange-400 to-orange-600",
        card: "border-orange-200 bg-orange-50/80 hover:border-orange-400",
      },
    },
    {
      page: "ssf",
      Icon: ShieldCheck,
      title: t.tileSsfTitle,
      text: t.tileSsfText,
      tone: {
        badge: "from-emerald-500 to-emerald-700",
        card: "border-emerald-200 bg-emerald-50/80 hover:border-emerald-400",
      },
    },
    {
      page: "ssfHospitals",
      Icon: Hospital,
      title: t.tileHospitalsTitle,
      text: fill(t.tileHospitalsText, { count: SSF_HOSPITALS.hospitals.length }),
      tone: {
        badge: "from-teal-500 to-cyan-700",
        card: "border-cyan-200 bg-cyan-50/80 hover:border-cyan-400",
      },
    },
    {
      page: "police",
      Icon: BadgeCheck,
      title: t.tilePoliceTitle,
      text: t.tilePoliceText,
      tone: {
        badge: "from-indigo-500 to-indigo-700",
        card: "border-indigo-200 bg-indigo-50/80 hover:border-indigo-400",
      },
    },
    {
      page: "passport",
      Icon: BookUser,
      title: t.tilePassportTitle,
      text: t.tilePassportText,
      tone: {
        badge: "from-rose-500 to-rose-700",
        card: "border-rose-200 bg-rose-50/80 hover:border-rose-400",
      },
    },
    {
      page: "reminder",
      Icon: CalendarClock,
      title: t.tileReminderTitle,
      text: t.tileReminderText,
      tone: {
        badge: "from-blue-500 to-indigo-700",
        card: "border-indigo-200 bg-indigo-50/80 hover:border-indigo-400",
      },
    },
    {
      page: "welfare",
      Icon: HeartHandshake,
      title: t.tileWelfareTitle,
      text: t.tileWelfareText,
      tone: {
        badge: "from-red-500 to-red-700",
        card: "border-red-200 bg-red-50/80 hover:border-red-400",
      },
    },
    {
      page: "fraud",
      Icon: ShieldAlert,
      title: t.tileFraudTitle,
      text: t.tileFraudText,
      tone: {
        badge: "from-orange-500 to-red-600",
        card: "border-orange-200 bg-orange-50/80 hover:border-orange-400",
      },
    },
    {
      page: "documents",
      Icon: Stamp,
      title: t.tileDocumentsTitle,
      text: t.tileDocumentsText,
      tone: {
        badge: "from-sky-500 to-blue-700",
        card: "border-sky-200 bg-sky-50/80 hover:border-sky-400",
      },
    },
    {
      page: "nid",
      Icon: IdCard,
      title: t.tileNidTitle,
      text: t.tileNidText,
      tone: {
        badge: "from-teal-500 to-teal-700",
        card: "border-teal-200 bg-teal-50/80 hover:border-teal-400",
      },
    },
    {
      page: "licence",
      Icon: Car,
      title: t.tileLicenceTitle,
      text: t.tileLicenceText,
      tone: {
        badge: "from-slate-500 to-slate-700",
        card: "border-slate-200 bg-slate-50/80 hover:border-slate-400",
      },
    },
    {
      page: "embassy",
      Icon: Landmark,
      title: t.tileEmbassyTitle,
      text: t.tileEmbassyText,
      tone: {
        badge: "from-rose-500 to-rose-700",
        card: "border-rose-200 bg-rose-50/80 hover:border-rose-400",
      },
    },
    {
      page: "visa",
      Icon: ScanSearch,
      title: t.tileVisaTitle,
      text: t.tileVisaText,
      tone: {
        badge: "from-emerald-500 to-green-700",
        card: "border-emerald-200 bg-emerald-50/80 hover:border-emerald-400",
      },
    },
    {
      page: "official",
      Icon: Newspaper,
      title: t.tileOfficialTitle,
      text: t.tileOfficialText,
      tone: {
        badge: "from-cyan-500 to-blue-700",
        card: "border-cyan-200 bg-cyan-50/80 hover:border-cyan-400",
      },
    },
    {
      page: "medical",
      Icon: Stethoscope,
      title: t.tileMedicalTitle,
      text: t.tileMedicalText,
      tone: {
        badge: "from-pink-500 to-rose-700",
        card: "border-pink-200 bg-pink-50/80 hover:border-pink-400",
      },
    },
    {
      page: "shramCheck",
      Icon: FileSearch,
      title: t.tileShramCheckTitle,
      text: t.tileShramCheckText,
      tone: {
        badge: "from-indigo-500 to-blue-700",
        card: "border-indigo-200 bg-indigo-50/80 hover:border-indigo-400",
      },
    },
    {
      page: "ask",
      Icon: Search,
      title: t.tileAskTitle,
      text: t.tileAskText,
      tone: {
        badge: "from-teal-500 to-teal-700",
        card: "border-teal-200 bg-teal-50/80 hover:border-teal-400",
      },
    },
    {
      page: "faq",
      Icon: MessageCircleQuestion,
      title: t.tileFaqTitle,
      text: t.tileFaqText,
      tone: {
        badge: "from-violet-500 to-violet-700",
        card: "border-violet-200 bg-violet-50/80 hover:border-violet-400",
      },
    },
    {
      page: "refund",
      Icon: ReceiptText,
      title: t.tileRefundTitle,
      text: t.tileRefundText,
      tone: {
        badge: "from-amber-500 to-amber-700",
        card: "border-amber-200 bg-amber-50/80 hover:border-amber-400",
      },
    },
  ];
  // Renewal, SSF KYC, the permit check, police reports and tickets are asked about most, so they come first.
  const MAIN: Tile["page"][] = ["shram", "ssf", "shramCheck", "police", "ticket"];
  const MORE: Tile["page"][] = ["newShram", "visa", "medical", "ssfHospitals", "passport", "embassy", "licence"];
  const INFO: Tile["page"][] = ["official", "reminder", "ask", "fraud", "welfare", "documents", "nid", "faq", "refund"];
  const byPage = (pages: Tile["page"][]) =>
    pages.map((page) => allTiles.find((tile) => tile.page === page)!);
  const mainTiles = byPage(MAIN);
  const infoTiles = byPage(INFO);
  const moreTiles = byPage(MORE);
  // Show the first row, keep the rest one tap away so the home page stays short.
  const SHOWN = 3;
  const collapsible = (tiles: Tile[]) => (
    <>
      {row(tiles.slice(0, SHOWN))}
      {tiles.length > SHOWN && (
        <details className="group mt-4">
          <summary className="mx-auto flex w-fit cursor-pointer list-none items-center gap-2 rounded-full border-2 border-primary/30 bg-white px-5 py-2.5 font-bold text-primary-dark shadow-sm hover:border-primary [&::-webkit-details-marker]:hidden">
            <span className="group-open:hidden">{fill(t.tilesShowAll, { count: tiles.length - SHOWN })} ▾</span>
            <span className="hidden group-open:inline">{t.tilesShowLess} ▴</span>
          </summary>
          {row(tiles.slice(SHOWN))}
        </details>
      )}
    </>
  );
  const row = (tiles: Tile[], perRow: 2 | 3 = 3) => (
    <div className="mt-4 flex flex-wrap justify-center gap-4">
      {tiles.map((tile) => (
        <div
          key={tile.page}
          className={cn("flex w-full", perRow === 2 ? "md:w-[calc((100%-1rem)/2)]" : "md:w-[calc((100%-2rem)/3)]")}
        >
          {renderTile(tile)}
        </div>
      ))}
    </div>
  );
  const trust = [t.trustFees, t.trustWhatsApp, t.trustTeach, t.trustRegistered];

  const renderTile = ({ page, Icon, title, text, tone }: Tile) => (
    <Link
      key={page}
      href={PATHS[page][lang]}
      className={cn(
        "glow-border group flex w-full items-center gap-4 rounded-2xl border-2 p-4 shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md md:flex-col md:items-start md:p-5",
        tone.card,
      )}
    >
      <span
        className={cn(
          "flex size-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br text-white shadow-md ring-4 ring-white",
          tone.badge,
        )}
      >
        <Icon className="size-7" aria-hidden="true" />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block text-base font-bold leading-snug text-dark sm:text-lg">
          {title}
        </span>
        <span className="mt-1 block text-sm leading-relaxed text-dark/75">
          {text}
        </span>
        <span className="mt-2 inline-flex items-center gap-1 text-sm font-semibold text-primary-dark">
          {t.tileOpen}
          <ArrowRight
            className="size-4 transition-transform group-hover:translate-x-1"
            aria-hidden="true"
          />
        </span>
      </span>
    </Link>
  );

  return (
    <section
      id="services"
      aria-labelledby="services-title"
      className="mx-auto max-w-5xl scroll-mt-40 px-4 pt-4 pb-12 sm:px-6"
    >
      <p className="text-center text-xs font-bold uppercase tracking-wide text-primary-dark">
        {t.tilesEyebrow}
      </p>
      <h2
        id="services-title"
        className="text-center text-2xl font-bold text-dark sm:text-3xl"
      >
        {t.tilesTitle}
      </h2>
      <p className="mx-auto mt-2 max-w-2xl text-center text-dark/75">
        {t.tilesIntro}
      </p>
      {/* Rows of three; a last, shorter row sits in the middle instead of leaving a gap on the right. */}
      <h3 className="mt-5 text-center text-lg font-bold text-dark">
        {t.tilesMainTitle}
      </h3>
      {row(mainTiles)}
      <ul className="mx-auto mt-5 flex max-w-3xl flex-wrap justify-center gap-2">
        {trust.map((item) => (
          <li
            key={item}
            className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-white/80 px-3 py-1 text-xs font-semibold text-emerald-800"
          >
            <CheckCircle2 className="size-3.5" aria-hidden="true" />
            {item === t.trustRegistered
              ? `${item} · ${REGISTRATION_NUMBER}`
              : item}
          </li>
        ))}
      </ul>
      <AppPromo lang={lang} />
      <h3 className="mt-10 text-center text-lg font-bold text-dark">
        {t.tilesMoreTitle}
      </h3>
      {collapsible(moreTiles)}
      <h3 className="mt-10 text-center text-lg font-bold text-dark">
        {t.tilesInfoTitle}
      </h3>
      {collapsible(infoTiles)}
    </section>
  );
}
