import { ReturningHomePage } from "@/components/pages/ReturningHomePage";
import { servicePageMetadata } from "@/lib/seo";

export const metadata = servicePageMetadata("en", "returning");

export default function Page() {
  return <ReturningHomePage lang="en" />;
}
