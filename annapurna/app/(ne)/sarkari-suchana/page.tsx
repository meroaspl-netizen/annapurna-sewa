import { OfficialPage } from "@/components/pages/OfficialPage";
import { servicePageMetadata } from "@/lib/seo";

export const metadata = servicePageMetadata("ne", "official");

export default function Page() {
  return <OfficialPage lang="ne" />;
}
