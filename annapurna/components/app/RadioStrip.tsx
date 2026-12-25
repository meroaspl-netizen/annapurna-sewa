"use client";

import Image from "next/image";
import { Play } from "lucide-react";
import { useLang } from "@/components/ui/LangProvider";
import { RadioPicture } from "./RadioPicture";
import { RadioIcon, useRadio } from "./RadioProvider";

/** One slim line that starts and stops the Baideshik Rojgar app's online radio, right here on the page. */
export function RadioStrip() {
  const { t } = useLang();
  const { state, toggle } = useRadio();
  const on = state !== "off";

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={on ? t.radioStopLabel : t.radioTitle}
      className="flex w-full items-center gap-3 rounded-2xl border border-red-200 bg-white/95 px-3 py-2 text-left shadow-sm hover:border-red-400"
    >
      <Image src="/images/rojgar-radio-logo.jpg" alt="" width={56} height={56} className="size-14 shrink-0 rounded-xl" />
      <RadioPicture className="h-9 w-11 shrink-0" />
      <span className="min-w-0 flex-1 text-sm font-bold leading-snug text-dark sm:text-base">{t.radioTitle}</span>
      <span className="flex shrink-0 items-center gap-1.5 rounded-full bg-red-600 px-3 py-1.5 text-sm font-bold text-white">
        {on ? <RadioIcon state={state} className="size-4" /> : <Play className="size-4" fill="currentColor" aria-hidden="true" />}
        {on ? t.radioStop : t.radioListen}
      </span>
    </button>
  );
}
