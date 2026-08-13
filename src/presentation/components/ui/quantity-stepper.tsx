/**
 * CAPA DE PRESENTACIÓN · Control + / − de cantidad
 *
 * Componente puramente visual: recibe la cantidad y notifica la intención.
 * Quien decide qué pasa al llegar a 0 es el caso de uso, no este control.
 */
import { cn } from "@/shared/format";
import { MinusIcon, PlusIcon, TrashIcon } from "./icons";

interface QuantityStepperProps {
  cantidad: number;
  onIncrease: () => void;
  onDecrease: () => void;
  /** Se desactiva el botón + al alcanzar el stock disponible. */
  canIncrease?: boolean;
  /** Muestra un basurero en lugar de "−" cuando la cantidad es 1. */
  removeOnZero?: boolean;
  size?: "sm" | "md";
  label?: string;
}

export function QuantityStepper({
  cantidad,
  onIncrease,
  onDecrease,
  canIncrease = true,
  removeOnZero = false,
  size = "md",
  label = "Cantidad",
}: QuantityStepperProps) {
  const boxSize = size === "sm" ? "h-8 w-8" : "h-10 w-10";
  const iconSize = size === "sm" ? "h-3.5 w-3.5" : "h-4 w-4";
  const willRemove = removeOnZero && cantidad <= 1;

  return (
    <div
      className={cn(
        "inline-flex items-center rounded-xl border border-white/10 bg-ink-800/80",
        size === "sm" ? "gap-0.5 p-0.5" : "gap-1 p-1",
      )}
      role="group"
      aria-label={label}
    >
      <button
        type="button"
        onClick={onDecrease}
        aria-label={willRemove ? "Eliminar producto del carrito" : "Disminuir cantidad"}
        className={cn(
          boxSize,
          "grid place-items-center rounded-lg transition-colors",
          willRemove
            ? "text-rose-accent hover:bg-rose-accent/15"
            : "text-mist-200 hover:bg-white/10 hover:text-mist-50",
        )}
      >
        {willRemove ? <TrashIcon className={iconSize} /> : <MinusIcon className={iconSize} />}
      </button>

      <span
        aria-live="polite"
        className={cn(
          "min-w-8 text-center font-mono font-semibold tabular-nums text-mist-50",
          size === "sm" ? "text-sm" : "text-base",
        )}
      >
        {cantidad}
      </span>

      <button
        type="button"
        onClick={onIncrease}
        disabled={!canIncrease}
        aria-label="Aumentar cantidad"
        className={cn(
          boxSize,
          "grid place-items-center rounded-lg text-mist-200 transition-colors",
          "hover:bg-white/10 hover:text-mist-50",
          "disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:bg-transparent",
        )}
      >
        <PlusIcon className={iconSize} />
      </button>
    </div>
  );
}
