import type { Lang } from "@/lib/i18n";
import { PAGE_SLIDES } from "@/lib/page-slides";
import { PictureSlider } from "./PictureSlider";

/**
 * The owner's pictures at the top of a page, as a slider (owner, 2026-12-18).
 * Pictures only: tapping a picture opens nothing; only the arrows, dots and swipes move it.
 * Shows nothing until the page has pictures in lib/page-slides.ts.
 */
export function PageSlider({ page, lang, label }: { page: keyof typeof PAGE_SLIDES; lang: Lang; label: string }) {
  const slides = PAGE_SLIDES[page];
  if (slides.length === 0) return null;
  return (
    <div className="mx-auto max-w-3xl px-3 pt-4 sm:px-6 sm:pt-6">
      <PictureSlider
        slides={slides.map((slide) => ({ src: slide.src, alt: slide.alt[lang] }))}
        label={label}
        width={1672}
        height={941}
        sizes="(min-width: 768px) 720px, 100vw"
      />
    </div>
  );
}
