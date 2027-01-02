import {
  Accessibility, ArrowLeftRight, Award, BadgeCheck, Banknote, BookOpen, Briefcase, Building2, Car, ChartNoAxesCombined, CircleHelp,
  ClipboardList, Download, Eye, FileCheck2, FilePen, Fingerprint, Gift, GraduationCap, HandHeart, Hash, HeartPulse, Hospital, IdCard, Info,
  Landmark, LayoutGrid, LifeBuoy, ListChecks, MapPin, MessageSquareWarning, MoveRight, PencilLine, Plane, PlaneTakeoff, Radio, RefreshCw,
  Repeat, ScrollText, Search, ShieldAlert, ShieldCheck, Siren, Stamp, TrendingUp, Undo2, User, UserCheck, UserPlus, Users, Wallet,
  type LucideIcon,
} from "lucide-react";
import type { FlowOption } from "@/lib/service-flows";
import { HUB_CARDS, POLICE_FOLDER, type HubCard } from "@/lib/service-hub";
import { SERVICE_ICONS } from "./serviceLook";

const MARITAL = { married: Users, unmarried: User };

/** The picture in the circle of each option, by card and option id (owner, 2027-01-02). */
const OPTION_ICONS: Record<string, Record<string, LucideIcon>> = {
  "naya-shram": { firstTime: PlaneTakeoff, changedCountry: Repeat },
  "shram-janch": { done: FileCheck2, ssid: Hash },
  visa: { thagi: ShieldAlert },
  medical: { 1: Hospital, 2: GraduationCap, 3: ListChecks },
  thagi: { 1: Building2, 2: ClipboardList, 3: ShieldAlert, 4: Siren },
  "ssf-kyc": MARITAL,
  "ssf-jamma": { tirne: Wallet, herne: Eye },
  "ssf-aspatal": { 1: MapPin, 2: MapPin, 3: MapPin, 4: MapPin, 5: MapPin, 6: MapPin, 7: MapPin },
  [POLICE_FOLDER]: { "uae-mofa": Stamp, "uae-report": ScrollText },
  police: MARITAL,
  passport: { new: UserPlus, renewal: RefreshCw },
  nid: { 1: Info, 2: ClipboardList, 3: Fingerprint, 4: Search, 5: PencilLine },
  "bank-ipo": { 1: Landmark, 2: ChartNoAxesCombined, 3: FilePen },
  "ghar-farkanda": { 1: Gift, 2: Banknote, 3: GraduationCap, 4: PlaneTakeoff },
  "swasthya-bima": { 1: UserPlus, 2: UserCheck, 3: RefreshCw, 4: Wallet, 5: Hospital, 6: MessageSquareWarning },
  license: { renew: RefreshCw, bidesh: Car },
  kagajat: { 1: Users, 2: Stamp, 3: Award, 4: ScrollText, 5: BookOpen },
  "sarkari-suchana": { 1: Briefcase, 2: ShieldCheck, 3: BookOpen, 4: BadgeCheck, 5: IdCard, 6: ArrowLeftRight, 7: TrendingUp },
  ticket: { "one-way": MoveRight, return: ArrowLeftRight },
  bima: { death: HandHeart, injury: Accessibility, illness: HeartPulse, body: Plane, scholarship: GraduationCap, other: LifeBuoy },
  app: { download: Download, features: LayoutGrid, radio: Radio },
  support: { search: Search, "faq-permit": CircleHelp, "faq-flight": Plane, "faq-ssf": ShieldCheck, gunaso: MessageSquareWarning, refund: Undo2, about: Building2 },
};

/** The option's own picture, or that of the service it opens, or that of its card. */
export function optionIcon(card: HubCard, option: FlowOption): LucideIcon {
  const leadsTo = HUB_CARDS.find((c) => c.id === option.go);
  return OPTION_ICONS[card.id]?.[option.id] ?? SERVICE_ICONS[(leadsTo ?? card).icon]!;
}

/** The circle shows the picture, so the small one written before some labels is left out. */
export const withoutEmoji = (label: string) => label.replace(/^\p{Extended_Pictographic}\uFE0F?\s*/u, "");
