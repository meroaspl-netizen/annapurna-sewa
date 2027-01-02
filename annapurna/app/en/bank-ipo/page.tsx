import { BankIpoPage } from "@/components/pages/BankIpoPage";
import { servicePageMetadata } from "@/lib/seo";

export const metadata = servicePageMetadata("en", "bankIpo");

export default function Page() {
  return <BankIpoPage lang="en" />;
}
