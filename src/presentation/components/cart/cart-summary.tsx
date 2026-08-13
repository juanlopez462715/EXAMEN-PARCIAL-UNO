/**
 * CAPA DE PRESENTACIÓN · Resumen económico del carrito
 *
 * Todos los importes provienen de `CartTotals`, que se recalcula en cada
 * mutación del carrito: por eso el TOTAL A PAGAR es siempre dinámico.
 */
import type { CartTotals } from "@/domain/entities/cart";
import { FREE_SHIPPING_THRESHOLD } from "@/domain/services/cart.service";
import { formatCurrency } from "@/shared/format";
import { TruckIcon } from "@/presentation/components/ui/icons";

interface CartSummaryProps {
  totals: CartTotals;
}

export function CartSummary({ totals }: CartSummaryProps) {
  const progress = Math.min(100, (totals.subtotal / FREE_SHIPPING_THRESHOLD) * 100);
  const envioGratis = totals.shipping === 0 && totals.subtotal > 0;

  return (
    <div className="space-y-4">
      {/* Progreso hacia el envío gratis */}
      <div className="rounded-xl border border-white/10 bg-ink-800/50 p-3">
        <div className="flex items-center gap-2 text-xs">
          <TruckIcon className={envioGratis ? "h-4 w-4 text-lime-accent" : "h-4 w-4 text-mist-400"} />
          <span className={envioGratis ? "font-semibold text-lime-accent" : "text-mist-400"}>
            {envioGratis
              ? "¡Felicidades! Tu envío es gratis."
              : `Te faltan ${formatCurrency(totals.missingForFreeShipping)} para el envío gratis.`}
          </span>
        </div>
        <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-ink-600">
          <div
            className="h-full rounded-full bg-gradient-to-r from-brand-400 to-grape-500 transition-[width] duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* Desglose */}
      <dl className="space-y-2.5 text-sm">
        <div className="flex items-center justify-between">
          <dt className="text-mist-400">
            Subtotal
            <span className="ml-1.5 text-xs text-mist-600">
              ({totals.itemsCount} {totals.itemsCount === 1 ? "artículo" : "artículos"})
            </span>
          </dt>
          <dd className="font-mono tabular-nums text-mist-50">{formatCurrency(totals.subtotal)}</dd>
        </div>

        <div className="flex items-center justify-between">
          <dt className="text-mist-400">Envío</dt>
          <dd
            className={
              envioGratis
                ? "font-semibold text-lime-accent"
                : "font-mono tabular-nums text-mist-50"
            }
          >
            {envioGratis ? "Gratis" : formatCurrency(totals.shipping)}
          </dd>
        </div>

        <div className="border-t border-white/10 pt-3">
          <div className="flex items-end justify-between">
            <dt className="text-sm font-semibold text-mist-200">Total a pagar</dt>
            <dd
              aria-live="polite"
              className="font-mono text-2xl font-bold tabular-nums tracking-tight text-brand-300"
            >
              {formatCurrency(totals.total)}
            </dd>
          </div>
          <p className="mt-1 text-right text-[11px] text-mist-600">Impuestos incluidos</p>
        </div>
      </dl>
    </div>
  );
}
