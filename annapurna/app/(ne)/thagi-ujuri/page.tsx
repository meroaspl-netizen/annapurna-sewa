import { FraudPage } from "@/components/pages/FraudPage";
import { servicePageMetadata } from "@/lib/seo";

export const metadata = servicePageMetadata("ne", "fraud");

export default function Page() {
  return <FraudPage lang="ne" />;
}
