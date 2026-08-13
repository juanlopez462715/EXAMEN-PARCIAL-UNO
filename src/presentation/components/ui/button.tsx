/**
 * CAPA DE PRESENTACIÓN · Botón reutilizable
 *
 * `buttonStyles` se exporta aparte para poder aplicar la misma apariencia a
 * un `<Link>` de Next.js sin duplicar clases.
 */
import type { ButtonHTMLAttributes } from "react";
import { cn } from "@/shared/format";

export type ButtonVariant = "primary" | "secondary" | "outline" | "ghost" | "danger";
export type ButtonSize = "sm" | "md" | "lg";

const VARIANTS: Record<ButtonVariant, string> = {
  primary:
    "bg-brand-400 text-ink-950 hover:bg-brand-300 shadow-[0_8px_24px_-12px_rgba(62,224,255,0.9)]",
  secondary: "bg-ink-700 text-mist-50 border border-white/10 hover:bg-ink-600",
  outline: "border border-brand-400/40 text-brand-300 hover:bg-brand-400/10",
  ghost: "text-mist-200 hover:bg-white/5",
  danger: "text-rose-accent border border-rose-accent/25 hover:bg-rose-accent/10",
};

const SIZES: Record<ButtonSize, string> = {
  sm: "h-9 px-3 text-xs",
  md: "h-11 px-4 text-sm",
  lg: "h-12 px-6 text-sm sm:text-base",
};

export function buttonStyles(
  variant: ButtonVariant = "primary",
  size: ButtonSize = "md",
  fullWidth = false,
): string {
  return cn(
    "inline-flex items-center justify-center gap-2 rounded-xl font-semibold tracking-tight",
    "transition-colors duration-150 active:scale-[0.98]",
    "disabled:pointer-events-none disabled:opacity-40",
    VARIANTS[variant],
    SIZES[size],
    fullWidth && "w-full",
  );
}

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
}

export function Button({
  variant = "primary",
  size = "md",
  fullWidth = false,
  className,
  type = "button",
  ...props
}: ButtonProps) {
  return <button type={type} className={cn(buttonStyles(variant, size, fullWidth), className)} {...props} />;
}
