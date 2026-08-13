/**
 * CAPA DE PRESENTACIÓN · Etiqueta pequeña (chips de specs, ofertas, stock).
 */
import type { ReactNode } from "react";
import { cn } from "@/shared/format";

type BadgeTone = "neutral" | "brand" | "success" | "warning" | "danger";

const TONES: Record<BadgeTone, string> = {
  neutral: "bg-white/5 text-mist-400 border-white/10",
  brand: "bg-brand-400/12 text-brand-300 border-brand-400/25",
  success: "bg-lime-accent/12 text-lime-accent border-lime-accent/25",
  warning: "bg-amber-accent/12 text-amber-accent border-amber-accent/25",
  danger: "bg-rose-accent/12 text-rose-accent border-rose-accent/25",
};

export function Badge({
  children,
  tone = "neutral",
  className,
}: {
  children: ReactNode;
  tone?: BadgeTone;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-md border px-2 py-1 text-[11px] font-medium leading-none",
        TONES[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}
