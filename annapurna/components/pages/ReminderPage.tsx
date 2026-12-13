import { getDictionary, type Lang } from "@/lib/i18n";
import { PermitReminder } from "@/components/reminder/PermitReminder";
import { ServicePage } from "./ServicePage";

export function ReminderPage({ lang }: { lang: Lang }) {
  const t = getDictionary(lang);
  return (
    <ServicePage lang={lang} page="reminder" title={t.reminderTitle} intro={t.reminderPageIntro}>
      <PermitReminder />
    </ServicePage>
  );
}
