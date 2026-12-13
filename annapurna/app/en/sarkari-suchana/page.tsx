import { OfficialPage } from "@/components/pages/OfficialPage";
import { servicePageMetadata } from "@/lib/seo";

export const metadata = servicePageMetadata("en", "official");

export default function Page() {
  return <OfficialPage lang="en" />;
}
