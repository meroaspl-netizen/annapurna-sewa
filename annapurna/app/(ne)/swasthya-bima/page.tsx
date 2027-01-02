import { HealthInsurancePage } from "@/components/pages/HealthInsurancePage";
import { servicePageMetadata } from "@/lib/seo";

export const metadata = servicePageMetadata("ne", "healthInsurance");

export default function Page() {
  return <HealthInsurancePage lang="ne" />;
}
