"use client";

import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import { Loader2, Square } from "lucide-react";
import { APP_RADIO_URL } from "@/lib/constants";
import { useLang } from "@/components/ui/LangProvider";
import { useToast } from "@/components/ui/ToastProvider";
import { RadioPicture } from "./RadioPicture";

type RadioState = "off" | "loading" | "playing";

interface RadioContextValue {
  state: RadioState;
  toggle: () => void;
}

const RadioContext = createContext<RadioContextValue | null>(null);

/** Give up when the station has not started by then. */
const START_LIMIT_MS = 20_000;

/**
 * Plays the Baideshik Rojgar radio inside our own site (owner, 2026-12-25: no new tab). It sits in the
 * site shell, so the sound goes on from page to page. A stop button stays in sight: this small bar on phones, the
 * app badge on computers.
 */
export function RadioProvider({ children }: { children: React.ReactNode }) {
  const { t } = useLang();
  const { showToast } = useToast();
  const audioRef = useRef<HTMLAudioElement>(null);
  const [state, setState] = useState<RadioState>("off");

  const stop = useCallback(() => {
    const audio = audioRef.current;
    if (audio) {
      // Dropping the address ends the download; the next start is live again, not where it stopped.
      audio.pause();
      audio.removeAttribute("src");
      audio.load();
    }
    setState("off");
  }, []);

  const fail = useCallback(() => {
    stop();
    showToast(t.radioError);
  }, [stop, showToast, t]);

  const toggle = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    if (state !== "off") {
      stop();
      return;
    }
    setState("loading");
    audio.src = APP_RADIO_URL;
    audio.play().catch((error: unknown) => {
      // Stopping while it is still loading also lands here; that is not a fault.
      if (error instanceof DOMException && error.name === "AbortError") return;
      fail();
    });
  }, [state, stop, fail]);

  useEffect(() => {
    if (state !== "loading") return;
    const timer = setTimeout(fail, START_LIMIT_MS);
    return () => clearTimeout(timer);
  }, [state, fail]);

  return (
    <RadioContext.Provider value={{ state, toggle }}>
      {children}
      <audio
        ref={audioRef}
        preload="none"
        onPlaying={() => setState("playing")}
        onWaiting={() => setState((now) => (now === "off" ? now : "loading"))}
        onEnded={stop}
        onPause={(event) => {
          // A phone call or the lock screen can pause it too.
          if (event.currentTarget.paused && event.currentTarget.hasAttribute("src")) stop();
        }}
      />
      {state !== "off" && (
        <div className="fixed bottom-20 left-3 z-40 flex items-center gap-2 rounded-full border border-red-200 bg-white py-1 pl-3 pr-1 shadow-lg sm:bottom-24 sm:left-6 lg:hidden">
          <RadioPicture className="h-6 w-7 shrink-0" />
          <span role="status" className="text-xs font-bold text-dark">
            {state === "playing" ? t.radioPlaying : t.radioLoading}
          </span>
          <button
            type="button"
            onClick={stop}
            aria-label={t.radioStopLabel}
            className="flex h-10 items-center gap-1.5 rounded-full bg-red-600 px-3 text-xs font-bold text-white hover:bg-red-700"
          >
            <RadioIcon state={state} className="size-3.5" />
            {t.radioStop}
          </button>
        </div>
      )}
    </RadioContext.Provider>
  );
}

/** The stop square, or a turning circle while the sound is on its way. */
export function RadioIcon({ state, className }: { state: RadioState; className: string }) {
  if (state === "loading") return <Loader2 className={`${className} motion-safe:animate-spin`} aria-hidden="true" />;
  return <Square className={className} fill="currentColor" aria-hidden="true" />;
}

export function useRadio(): RadioContextValue {
  const ctx = useContext(RadioContext);
  if (!ctx) throw new Error("useRadio must be used within a RadioProvider");
  return ctx;
}
