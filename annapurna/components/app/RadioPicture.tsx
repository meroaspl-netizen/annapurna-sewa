/** A small drawing of a radio set (owner, 2026-12-25). Decorative: the text next to it says what it is. */
export function RadioPicture({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 40" className={className} aria-hidden="true">
      <path d="M12 11 34 2" stroke="#475569" strokeWidth="2" strokeLinecap="round" />
      <circle cx="35" cy="2.5" r="2" fill="#475569" />
      <rect x="2" y="10" width="44" height="27" rx="5" fill="#b45309" />
      <rect x="5" y="13" width="38" height="21" rx="3" fill="#fef3c7" />
      <circle cx="15" cy="23.5" r="7.5" fill="#1e293b" />
      <circle cx="15" cy="23.5" r="4.5" fill="#64748b" />
      <circle cx="15" cy="23.5" r="1.8" fill="#1e293b" />
      <rect x="26" y="16" width="14" height="6" rx="1" fill="#1d4ed8" />
      <path d="M35 16v6" stroke="#facc15" strokeWidth="1.5" />
      <circle cx="29" cy="28" r="2.6" fill="#dc2626" />
      <circle cx="37" cy="28" r="2.6" fill="#475569" />
      <path d="M9 37v2M39 37v2" stroke="#78350f" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}
