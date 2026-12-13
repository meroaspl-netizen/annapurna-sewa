import { VisaPage } from "@/components/pages/VisaPage";
import { servicePageMetadata } from "@/lib/seo";

export const metadata = servicePageMetadata("en", "visa");

export default function Page() {
  return <VisaPage lang="en" />;
}
