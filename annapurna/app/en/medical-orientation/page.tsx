import { MedicalPage } from "@/components/pages/MedicalPage";
import { servicePageMetadata } from "@/lib/seo";

export const metadata = servicePageMetadata("en", "medical");

export default function Page() {
  return <MedicalPage lang="en" />;
}
