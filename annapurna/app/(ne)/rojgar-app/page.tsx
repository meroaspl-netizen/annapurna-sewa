import { AppPage } from "@/components/pages/AppPage";
import { servicePageMetadata } from "@/lib/seo";

export const metadata = servicePageMetadata("ne", "app");

export default function Page() {
  return <AppPage lang="ne" />;
}
