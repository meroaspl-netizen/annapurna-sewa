import { AppPage } from "@/components/pages/AppPage";
import { servicePageMetadata } from "@/lib/seo";

export const metadata = servicePageMetadata("en", "app");

export default function Page() {
  return <AppPage lang="en" />;
}
