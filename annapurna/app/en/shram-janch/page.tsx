import { ShramCheckPage } from "@/components/pages/ShramCheckPage";
import { servicePageMetadata } from "@/lib/seo";

export const metadata = servicePageMetadata("en", "shramCheck");

export default function Page() {
  return <ShramCheckPage lang="en" />;
}
