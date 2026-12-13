import { LicencePage } from "@/components/pages/LicencePage";
import { servicePageMetadata } from "@/lib/seo";

export const metadata = servicePageMetadata("en", "licence");

export default function Page() {
  return <LicencePage lang="en" />;
}
