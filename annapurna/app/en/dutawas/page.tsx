import { EmbassyPage } from "@/components/pages/EmbassyPage";
import { servicePageMetadata } from "@/lib/seo";

export const metadata = servicePageMetadata("en", "embassy");

export default function Page() {
  return <EmbassyPage lang="en" />;
}
