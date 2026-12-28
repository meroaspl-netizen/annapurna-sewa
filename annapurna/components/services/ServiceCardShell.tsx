import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";

interface ServiceCardShellProps {
  Icon: LucideIcon;
  title: string;
  subtitle: string;
  children: ReactNode;
  /** Inside the three-step window, which already shows the service name. */
  bare?: boolean;
}

export function ServiceCardShell({
  Icon,
  title,
  subtitle,
  children,
  bare = false,
}: ServiceCardShellProps) {
  if (bare) return <div className="flex flex-col">{children}</div>;
  return (
    <div className="flex h-full flex-col rounded-2xl border border-black/8 bg-white p-5 sm:p-6">
      <h3 className="flex items-center gap-3 text-xl font-bold text-dark">
        <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
          <Icon className="size-5" aria-hidden="true" />
        </span>
        {title}
      </h3>
      <p className="mt-2 text-sm leading-relaxed text-dark/80">{subtitle}</p>
      {children}
    </div>
  );
}

export const SEND_BUTTON_CLASS =
  "flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#25D366] px-4 py-3 text-sm font-bold text-dark transition-transform hover:scale-[1.02]";
