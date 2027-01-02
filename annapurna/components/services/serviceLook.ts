import {
  BadgeCheck, Bell, BookUser, Briefcase, CalendarClock, Car, FileSearch, Globe, HeartHandshake, Hospital, IdCard,
  HeartPulse, Landmark, Luggage, MessageCircleQuestion, Newspaper, PiggyBank, Plane, RefreshCw, ScanSearch, ShieldAlert, ShieldCheck, Smartphone, Stamp, Stethoscope,
  UserCheck, Wallet, type LucideIcon,
} from "lucide-react";
import { HUB_CARDS, SERVICE_HUB, type HubGroup } from "@/lib/service-hub";

/** The icons and colours of the services, the same on the cards, in the menu and in the three-step window. */
export const SERVICE_ICONS: Record<string, LucideIcon> = {
  renew: RefreshCw, newShram: Briefcase, check: FileSearch, reminder: CalendarClock, visa: ScanSearch,
  medical: Stethoscope, destinations: Globe, kyc: UserCheck, ssf: ShieldCheck, pay: Wallet, hospital: Hospital,
  police: BadgeCheck, passport: BookUser, nid: IdCard, health: HeartPulse, returning: Luggage, bank: PiggyBank, licence: Car, documents: Stamp, official: Newspaper, ticket: Plane,
  embassy: Landmark, welfare: HeartHandshake, fraud: ShieldAlert, app: Smartphone, notices: Bell,
  support: MessageCircleQuestion,
};

export const SERVICE_TONES: Record<HubGroup["tone"], { card: string; open: string; badge: string; bar: string; option: string }> = {
  blue: {
    card: "border-blue-200 bg-blue-50/95 hover:border-blue-400",
    open: "border-primary-dark bg-blue-100",
    badge: "from-blue-500 to-blue-700",
    bar: "bg-primary-dark",
    option: "border-blue-300 bg-blue-50 hover:border-primary-dark hover:bg-blue-100",
  },
  emerald: {
    card: "border-emerald-200 bg-emerald-50/95 hover:border-emerald-400",
    open: "border-emerald-600 bg-emerald-100",
    badge: "from-emerald-500 to-emerald-700",
    bar: "bg-emerald-600",
    option: "border-emerald-300 bg-emerald-50 hover:border-emerald-600 hover:bg-emerald-100",
  },
  indigo: {
    card: "border-indigo-200 bg-indigo-50/95 hover:border-indigo-400",
    open: "border-indigo-600 bg-indigo-100",
    badge: "from-indigo-500 to-indigo-700",
    bar: "bg-indigo-600",
    option: "border-indigo-300 bg-indigo-50 hover:border-indigo-600 hover:bg-indigo-100",
  },
  orange: {
    card: "border-orange-200 bg-orange-50/95 hover:border-orange-400",
    open: "border-orange-600 bg-orange-100",
    badge: "from-orange-500 to-orange-700",
    bar: "bg-orange-600",
    option: "border-orange-300 bg-orange-50 hover:border-orange-600 hover:bg-orange-100",
  },
};

export const toneOf = (cardId: string) => {
  const group = SERVICE_HUB.find((g) => [...g.cards, ...(g.inside ?? [])].some((c) => c.id === cardId))!;
  return SERVICE_TONES[HUB_CARDS.find((c) => c.id === cardId)!.tone ?? group.tone];
};
