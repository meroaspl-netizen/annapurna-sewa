import { TEAM } from "@/lib/content";
import { getDictionary, type Lang } from "@/lib/i18n";
import { cn } from "@/lib/cn";
import Image from "next/image";
import { Reveal } from "@/components/ui/Reveal";

const ACCENT_CLASSES: Record<string, string> = {
  blue: "bg-primary",
  teal: "bg-mountain",
  amber: "bg-accent",
};

export function Team({ lang, className }: { lang: Lang; className?: string }) {
  const t = getDictionary(lang);

  return (
    <section className={cn("mx-auto max-w-5xl px-4 py-16 sm:px-6", className)}>
      <div className="flex items-baseline justify-between border-b border-black/10 pb-4">
        <div>
          <p className="text-xs font-semibold tracking-wide text-muted uppercase">{t.teamLabel}</p>
          <h2 className="mt-1 text-2xl font-bold text-dark sm:text-3xl">
            {t.teamTitle}
          </h2>
        </div>
        <p className="hidden max-w-[220px] text-right text-sm text-muted sm:block">
          {t.teamNote}
        </p>
      </div>

      <div className="mx-auto mt-8 grid max-w-2xl gap-x-6 gap-y-8 sm:grid-cols-2">
        {TEAM.map((member, index) => (
          <Reveal key={member.name.en} variant={index === 0 ? "left" : index === 2 ? "right" : "scale"}>
            <div className="flex items-center gap-4">
              {member.photo ? (
                <Image
                  src={member.photo}
                  alt={member.name[lang]}
                  width={56}
                  height={56}
                  className="size-14 shrink-0 rounded-full object-cover shadow ring-2 ring-white"
                />
              ) : (
                <div
                  className={`flex size-14 shrink-0 items-center justify-center rounded-full text-sm font-bold text-white ${ACCENT_CLASSES[member.accent]}`}
                >
                  {member.initials}
                </div>
              )}
              <div>
                <p className="font-semibold text-dark">{member.name[lang]}</p>
                <p className="text-sm text-muted">{member.role[lang]}</p>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
