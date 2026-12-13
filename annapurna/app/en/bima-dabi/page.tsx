import { WelfarePage } from "@/components/pages/WelfarePage";
import { servicePageMetadata } from "@/lib/seo";

export const metadata = servicePageMetadata("en", "welfare");

export default function Page() {
  return <WelfarePage lang="en" />;
}
