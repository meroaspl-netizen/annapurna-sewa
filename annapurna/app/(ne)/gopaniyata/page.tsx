import { PrivacyPage } from "@/components/pages/PrivacyPage";
import { servicePageMetadata } from "@/lib/seo";

export const metadata = servicePageMetadata("ne", "privacy");

export default function Page() {
  return <PrivacyPage lang="ne" />;
}
