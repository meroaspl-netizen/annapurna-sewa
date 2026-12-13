import { AskPage } from "@/components/pages/AskPage";
import { servicePageMetadata } from "@/lib/seo";

export const metadata = servicePageMetadata("en", "ask");

export default function Page() {
  return <AskPage lang="en" />;
}
