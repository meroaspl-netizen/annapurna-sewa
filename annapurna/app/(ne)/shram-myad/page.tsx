import { ReminderPage } from "@/components/pages/ReminderPage";
import { servicePageMetadata } from "@/lib/seo";

export const metadata = servicePageMetadata("ne", "reminder");

export default function Page() {
  return <ReminderPage lang="ne" />;
}
