"use client";

import { BookUser } from "lucide-react";
import {
  passportDocuments,
  type PassportChoice,
} from "@/lib/document-services";
import { useLang } from "@/components/ui/LangProvider";
import { DocsCard, SelfHelpNote } from "./DocsCard";

export const PASSPORT_SITE = "https://emrtds.nepalpassport.gov.np/";

export function PassportCard({ only }: { only?: PassportChoice }) {
  const { lang, t } = useLang();
  const options: { id: PassportChoice; label: string }[] = [
    { id: "new", label: t.passportNew },
    { id: "renewal", label: t.passportRenewal },
  ];

  return (
    <DocsCard
      only={only}
      name="passportKind"
      Icon={BookUser}
      title={t.passportTitle}
      subtitle={t.passportSubtitle}
      legend={t.passportKind}
      messageLabel={t.passportMessageKind}
      options={options}
      documents={(choice) => passportDocuments(choice, lang)}
      note={t.kycMatch}
      message={t.passportMessage}
      button={t.passportButton}
      footer={
        <SelfHelpNote
          text={t.passportSelfHelp}
          href={PASSPORT_SITE}
          linkLabel={t.selfHelpLink}
        />
      }
    />
  );
}
