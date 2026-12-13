import { DocumentsPage } from "@/components/pages/DocumentsPage";
import { servicePageMetadata } from "@/lib/seo";

export const metadata = servicePageMetadata("en", "documents");

export default function Page() {
  return <DocumentsPage lang="en" />;
}
