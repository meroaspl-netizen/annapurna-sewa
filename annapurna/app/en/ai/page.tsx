import { AiPage } from "@/components/pages/AiPage";
import { servicePageMetadata } from "@/lib/seo";

export const metadata = servicePageMetadata("en", "ai");

export default function Page() {
  return <AiPage lang="en" />;
}
