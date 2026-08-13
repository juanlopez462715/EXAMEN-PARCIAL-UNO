"use client";

/**
 * CAPA DE PRESENTACIÓN · Botón de carrito del header
 *
 * Es la única parte interactiva de la cabecera, por eso se aísla en su propio
 * Client Component y el resto del header sigue siendo Server Component.
 */
import { useCart } from "@/presentation/context/cart-context";
import { CartIcon } from "@/presentation/components/ui/icons";

export function CartButton() {
  const { totals, openDrawer, isReady } = useCart();
  const count = totals.itemsCount;

  return (
    <button
      type="button"
      onClick={openDrawer}
      aria-label={`Abrir el carrito (${count} artículos)`}
      className="relative inline-flex h-10 items-center gap-2 rounded-xl border border-white/10 bg-ink-800/80 px-3 text-mist-50 transition-colors hover:border-white/20 hover:bg-ink-700"
    >
      <CartIcon className="h-5 w-5" />
      <span className="hidden text-sm font-semibold sm:inline">Carrito</span>

      {isReady && count > 0 && (
        <span
          key={count}
          className="animate-pop absolute -right-1.5 -top-1.5 grid h-5 min-w-5 place-items-center rounded-full bg-brand-400 px-1 font-mono text-[11px] font-bold text-ink-950"
        >
          {count}
        </span>
      )}
    </button>
  );
}
