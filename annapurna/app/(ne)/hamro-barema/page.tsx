import { AboutPage } from "@/components/pages/AboutPage";
import { servicePageMetadata } from "@/lib/seo";

export const metadata = servicePageMetadata("ne", "about");

export default function Page() {
  return <AboutPage lang="ne" />;
}
