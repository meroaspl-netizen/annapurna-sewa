import { FraudPage } from "@/components/pages/FraudPage";
import { servicePageMetadata } from "@/lib/seo";

export const metadata = servicePageMetadata("en", "fraud");

export default function Page() {
  return <FraudPage lang="en" />;
}
