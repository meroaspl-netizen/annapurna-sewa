"use client";

import { Briefcase } from "lucide-react";
import {
  newShramDocuments,
  type NewShramChoice,
} from "@/lib/document-services";
import { useLang } from "@/components/ui/LangProvider";
import { DocsCard } from "./DocsCard";

export function NewShramCard({ only }: { only?: NewShramChoice }) {
  const { lang, t } = useLang();
  const options: { id: NewShramChoice; label: string }[] = [
    { id: "firstTime", label: t.newShramFirst },
    { id: "changedCountry", label: t.newShramChanged },
  ];

  return (
    <DocsCard
      only={only}
      name="newShramCase"
      Icon={Briefcase}
      title={t.newShramTitle}
      subtitle={t.newShramSubtitle}
      legend={t.newShramCase}
      messageLabel={t.newShramMessageCase}
      options={options}
      before={(choice) =>
        choice === "firstTime" ? t.newShramFirstBefore : t.newShramChangedBefore
      }
      documents={(choice) => newShramDocuments(choice, lang)}
      note={t.kycMatch}
      message={t.newShramMessage}
      button={t.newShramButton}
    />
  );
}
