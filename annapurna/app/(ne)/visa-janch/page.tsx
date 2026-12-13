import { VisaPage } from "@/components/pages/VisaPage";
import { servicePageMetadata } from "@/lib/seo";

export const metadata = servicePageMetadata("ne", "visa");

export default function Page() {
  return <VisaPage lang="ne" />;
}
