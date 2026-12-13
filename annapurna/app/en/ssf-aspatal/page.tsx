import { SsfHospitalsPage } from "@/components/pages/SsfHospitalsPage";
import { servicePageMetadata } from "@/lib/seo";

export const metadata = servicePageMetadata("en", "ssfHospitals");

export default function Page() {
  return <SsfHospitalsPage lang="en" />;
}
