import type { LucideIcon } from "lucide-react";
import { AlertTriangle, Briefcase, FileText, Hospital, Plane, ShieldCheck } from "lucide-react";
import type { Localized, PATHS } from "./i18n";

/** The sliding notices at the top of the home page, in the owner's order (2026-12-13). */
export interface NoticeSlide {
  Icon: LucideIcon;
  page: keyof typeof PATHS;
  title: Localized;
  action: Localized;
  /** Tailwind classes for the box, its icon tile and its text. */
  box: string;
  tile: string;
}

export const NOTICE_SLIDES: NoticeSlide[] = [
  {
    Icon: FileText,
    page: "shram",
    title: { ne: "श्रम नवीकरण गर्नु छ?", en: "Need to renew your labour permit?" },
    action: { ne: "उमेरअनुसार जम्मा शुल्क हेर्नुहोस्", en: "See the total fee for your age" },
    box: "border-amber-300 bg-amber-50 text-amber-950",
    tile: "bg-amber-400 text-white",
  },
  {
    Icon: Briefcase,
    page: "newShram",
    title: { ne: "नयाँ श्रमबारे बुझ्न खोज्नुभएको छ?", en: "Want to know about a new labour approval?" },
    action: { ne: "यहाँ हेर्नुहोस्", en: "See here" },
    box: "border-emerald-300 bg-emerald-50 text-emerald-950",
    tile: "bg-emerald-500 text-white",
  },
  {
    Icon: Plane,
    page: "ticket",
    title: { ne: "सस्तो हवाई टिकट चाहिएको छ?", en: "Looking for a cheap flight ticket?" },
    action: { ne: "अहिले बुक गर्नुहोस्", en: "Book now" },
    box: "border-sky-300 bg-sky-50 text-sky-950",
    tile: "bg-sky-500 text-white",
  },
  {
    Icon: Hospital,
    page: "ssfHospitals",
    title: { ne: "SSF मा आबद्ध अस्पताल कुन-कुन छन्?", en: "Which hospitals work with SSF?" },
    action: { ne: "अहिले हेर्नुहोस्", en: "See them now" },
    box: "border-teal-300 bg-teal-50 text-teal-950",
    tile: "bg-teal-500 text-white",
  },
  {
    Icon: ShieldCheck,
    page: "ssf",
    title: { ne: "SSF KYC अपडेट गर्नुभयो? के छन् फाइदा?", en: "Updated your SSF KYC? See the benefits" },
    action: { ne: "KYC र फाइदा हेर्नुहोस्", en: "KYC and benefits" },
    box: "border-violet-300 bg-violet-50 text-violet-950",
    tile: "bg-violet-500 text-white",
  },
  {
    Icon: AlertTriangle,
    page: "fraud",
    title: { ne: "ठगीबाट बच्नुहोस्", en: "Protect yourself from fraud" },
    action: { ne: "उजुरी यसरी दिनुहोस्", en: "How to file a complaint" },
    box: "border-rose-300 bg-rose-50 text-rose-950",
    tile: "bg-rose-500 text-white",
  },
];
