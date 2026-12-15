import { ShramCheckPage } from "@/components/pages/ShramCheckPage";
import { servicePageMetadata } from "@/lib/seo";

export const metadata = servicePageMetadata("ne", "shramCheck");

export default function Page() {
  return <ShramCheckPage lang="ne" />;
}
