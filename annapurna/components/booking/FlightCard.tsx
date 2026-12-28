"use client";

import { useState, type FormEvent } from "react";
import { ArrowUpDown, Plane } from "lucide-react";
import { SERVICES } from "@/lib/site-content";
import { ServiceCardShell, SEND_BUTTON_CLASS } from "@/components/services/ServiceCardShell";
import { ChoiceButton } from "@/components/ui/ChoiceButton";
import { useLang } from "@/components/ui/LangProvider";
import { useHash } from "@/components/ui/useHash";
import { useSendWhatsApp } from "@/components/ui/useSendWhatsApp";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { AirportSelect, FIELD_CLASS, placeText, type Place } from "./AirportSelect";
import { buildFlightMessage } from "./flightMessage";

const PASSENGER_OPTIONS = ["1", "2", "3", "4", "5+"];

/** Today as `YYYY-MM-DD` on the customer's own calendar. */
function today(): string {
  const now = new Date();
  const pad = (value: number) => String(value).padStart(2, "0");
  return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
}

type Errors = Partial<Record<"from" | "to" | "travelDate" | "returnDate", string>>;

export function FlightCard({ only }: { only?: "one-way" | "return" }) {
  const { lang, t } = useLang();
  const send = useSendWhatsApp();
  const [from, setFrom] = useState<Place>({ id: "KTM", other: "" });
  const [to, setTo] = useState<Place>({ id: "", other: "" });
  const [pickedRoundTrip, setIsRoundTrip] = useState<boolean | null>(null);
  // The home page card can arrive with the choice already made: /ticket#return.
  const hash = useHash();
  const isRoundTrip = only ? only === "return" : (pickedRoundTrip ?? hash === "return");
  const [travelDate, setTravelDate] = useState("");
  const [returnDate, setReturnDate] = useState("");
  const [passengers, setPassengers] = useState("1");
  const [errors, setErrors] = useState<Errors>({});

  const service = SERVICES.flight;

  function swap() {
    setFrom(to);
    setTo(from);
    setErrors({});
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const fromText = placeText(from);
    const toText = placeText(to);
    const next: Errors = {};

    if (!fromText) next.from = t.bookFromError;
    if (!toText) next.to = t.bookToError;
    else if (fromText.toLowerCase() === toText.toLowerCase()) next.to = t.bookSameError;
    // Dates are `YYYY-MM-DD`, so comparing the text compares the days.
    if (!travelDate || travelDate < today()) next.travelDate = t.bookDateError;
    if (isRoundTrip && (!returnDate || returnDate < travelDate)) next.returnDate = t.bookReturnError;

    setErrors(next);
    if (Object.keys(next).length > 0) return;

    send(
      buildFlightMessage(
        { from: fromText, to: toText, travelDate, returnDate: isRoundTrip ? returnDate : undefined, passengers },
        lang,
      ),
    );
  }

  return (
    <ServiceCardShell Icon={Plane} title={service.title[lang]} subtitle={service.subtitle[lang]} bare={Boolean(only)}>
      <span className="relative" aria-hidden="true">
        {["one-way", "return"].map((id) => (
          <span key={id} id={id} className="absolute -top-24 scroll-mt-28" />
        ))}
      </span>
      <form onSubmit={handleSubmit} onChange={() => setErrors({})} noValidate className="mt-4 flex flex-1 flex-col gap-4">
        <div className="flex items-center gap-2">
          <div className="flex min-w-0 flex-1 flex-col gap-3">
            <AirportSelect label={t.bookFrom} value={from} onChange={setFrom} error={errors.from} />
            <AirportSelect label={t.bookTo} value={to} onChange={setTo} error={errors.to} />
          </div>
          <button
            type="button"
            onClick={swap}
            aria-label={t.bookSwap}
            title={t.bookSwap}
            className="flex size-11 shrink-0 items-center justify-center rounded-full border border-black/15 text-primary-dark hover:bg-primary/10"
          >
            <ArrowUpDown className="size-5" aria-hidden="true" />
          </button>
        </div>

        {!only && <fieldset>
          <legend className="sr-only">{t.bookTrip}</legend>
          <div className="grid grid-cols-2 gap-2">
            <ChoiceButton
              name="tripType"
              label={t.bookOneWay}
              checked={!isRoundTrip}
              onSelect={() => setIsRoundTrip(false)}
            />
            <ChoiceButton
              name="tripType"
              label={t.bookRoundTrip}
              checked={isRoundTrip}
              onSelect={() => setIsRoundTrip(true)}
            />
          </div>
        </fieldset>}

        <div className="grid grid-cols-2 gap-3">
          <label className="min-w-0 text-sm font-medium text-dark">
            {t.bookDate}
            <input
              type="date"
              value={travelDate}
              onChange={(e) => setTravelDate(e.target.value)}
              aria-invalid={Boolean(errors.travelDate)}
              className={FIELD_CLASS}
            />
            {errors.travelDate && (
              <span className="mt-1 block text-xs font-normal text-secondary-dark">{errors.travelDate}</span>
            )}
          </label>
          {isRoundTrip && (
            <label className="min-w-0 text-sm font-medium text-dark">
              {t.bookReturnDate}
              <input
                type="date"
                value={returnDate}
                min={travelDate || undefined}
                onChange={(e) => setReturnDate(e.target.value)}
                aria-invalid={Boolean(errors.returnDate)}
                className={FIELD_CLASS}
              />
              {errors.returnDate && (
                <span className="mt-1 block text-xs font-normal text-secondary-dark">{errors.returnDate}</span>
              )}
            </label>
          )}
          <label className="min-w-0 text-sm font-medium text-dark">
            {t.bookPassengers}
            <select value={passengers} onChange={(e) => setPassengers(e.target.value)} className={FIELD_CLASS}>
              {PASSENGER_OPTIONS.map((option) => (
                <option key={option}>{option}</option>
              ))}
            </select>
          </label>
        </div>

        <p className="rounded-xl bg-primary/5 p-4 text-sm leading-relaxed text-dark/90">{t.bookNote}</p>

        <button type="submit" className={`${SEND_BUTTON_CLASS} mt-auto`}>
          <WhatsAppIcon className="size-5 shrink-0" />
          {service.button[lang]}
        </button>
      </form>
    </ServiceCardShell>
  );
}
