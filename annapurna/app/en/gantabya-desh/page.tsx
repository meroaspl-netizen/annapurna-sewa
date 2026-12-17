import { DestinationsPage } from "@/components/pages/DestinationsPage";
import { servicePageMetadata } from "@/lib/seo";

export const metadata = servicePageMetadata("en", "destinations");

export default function Page() {
  return <DestinationsPage lang="en" />;
}
