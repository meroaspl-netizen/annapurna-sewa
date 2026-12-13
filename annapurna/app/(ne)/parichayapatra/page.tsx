import { NidPage } from "@/components/pages/NidPage";
import { servicePageMetadata } from "@/lib/seo";

export const metadata = servicePageMetadata("ne", "nid");

export default function Page() {
  return <NidPage lang="ne" />;
}
