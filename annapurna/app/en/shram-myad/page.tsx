import { ReminderPage } from "@/components/pages/ReminderPage";
import { servicePageMetadata } from "@/lib/seo";

export const metadata = servicePageMetadata("en", "reminder");

export default function Page() {
  return <ReminderPage lang="en" />;
}
