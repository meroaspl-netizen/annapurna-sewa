"use client";

import { BadgeCheck } from "lucide-react";
import { policeDocuments, type PoliceChoice } from "@/lib/document-services";
import { useLang } from "@/components/ui/LangProvider";
import { DocsCard, SelfHelpNote } from "./DocsCard";

export const POLICE_SITE = "https://opcr.nepalpolice.gov.np/";

export function PoliceCard({ only }: { only?: PoliceChoice }) {
  const { lang, t } = useLang();
  const options: { id: PoliceChoice; label: string }[] = [
    { id: "married", label: t.kycMarried },
    { id: "unmarried", label: t.kycUnmarried },
  ];

  return (
    <DocsCard
      only={only}
      name="policeStatus"
      Icon={BadgeCheck}
      title={t.policeTitle}
      subtitle={t.policeSubtitle}
      legend={t.kycStatus}
      messageLabel={t.kycMessageStatus}
      options={options}
      documents={(choice) => policeDocuments(choice, lang)}
      note={t.kycMatch}
      message={t.policeMessage}
      button={t.policeButton}
      footer={
        <SelfHelpNote
          text={t.policeSelfHelp}
          href={POLICE_SITE}
          linkLabel={t.selfHelpLink}
        />
      }
    />
  );
}
