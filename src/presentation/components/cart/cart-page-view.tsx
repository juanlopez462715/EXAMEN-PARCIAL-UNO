"use client";

/**
 * CAPA DE PRESENTACIÓN · Vista de la ruta /carrito
 *
 * Misma fuente de verdad que el drawer (el `CartProvider`), por lo que
 * cualquier cambio hecho aquí se refleja al instante en el resto de la app.
 */
import Link from "next/link";
import { useState } from "react";

import { useCart } from "@/presentation/context/cart-context";
import { buttonStyles, Button } from "@/presentation/components/ui/button";
import { ArrowRightIcon, CartIcon, CheckIcon, ShieldIcon } from "@/presentation/components/ui/icons";
import { formatCurrency } from "@/shared/format";
import { CartLineItem } from "./cart-line-item";
import { CartSummary } from "./cart-summary";

export function CartPageView() {
  const { cart, totals, isReady, clear } = useCart();
  const [orden, setOrden] = useState<{ id: string; total: number } | null>(null);

  const finalizarCompra = () => {
    setOrden({ id: `BM-${Date.now().toString().slice(-6)}`, total: totals.total });
    clear();
  };

  // Mientras se rehidrata el carrito desde localStorage.
  if (!isReady) {
    return (
      <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_360px]">
        <div className="space-y-3">
          {[0, 1, 2].map((index) => (
            <div key={index} className="h-28 animate-pulse rounded-xl border border-white/10 bg-ink-850/40" />
          ))}
        </div>
        <div className="h-72 animate-pulse rounded-2xl border border-white/10 bg-ink-850/40" />
      </div>
    );
  }

  if (orden) {
    return <OrdenConfirmada orden={orden} />;
  }

  if (cart.items.length === 0) {
    return (
      <div className="flex flex-col items-center gap-5 rounded-2xl border border-dashed border-white/15 bg-ink-900/50 px-6 py-20 text-center">
        <span className="grid h-20 w-20 place-items-center rounded-2xl border border-white/10 bg-ink-800 text-mist-600">
          <CartIcon className="h-9 w-9" />
        </span>
        <div className="space-y-1.5">
          <h2 className="text-xl font-bold text-mist-50">Todavía no tienes productos</h2>
          <p className="mx-auto max-w-md text-sm text-mist-400">
            Explora el catálogo y agrega los componentes que necesitas: aquí podrás editar las
            cantidades y ver el total antes de pagar.
          </p>
        </div>
        <Link href="/#catalogo" className={buttonStyles("primary", "lg")}>
          Ir al catálogo
          <ArrowRightIcon className="h-4 w-4" />
        </Link>
      </div>
    );
  }

  return (
    <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,1fr)_360px] lg:gap-6">
      {/* Listado de productos */}
      <section aria-label="Productos en el carrito" className="min-w-0 space-y-3">
        <div className="flex items-center justify-between gap-3 px-1">
          <p className="text-sm text-mist-400">
            <span className="font-semibold text-mist-50">{totals.lines}</span>{" "}
            {totals.lines === 1 ? "producto" : "productos"} ·{" "}
            <span className="font-semibold text-mist-50">{totals.itemsCount}</span>{" "}
            {totals.itemsCount === 1 ? "unidad" : "unidades"}
          </p>
          <button
            type="button"
            onClick={clear}
            className="rounded-lg px-2.5 py-1.5 text-xs font-semibold text-mist-600 transition-colors hover:bg-rose-accent/10 hover:text-rose-accent"
          >
            Vaciar carrito
          </button>
        </div>

        <ul className="space-y-3">
          {cart.items.map((item) => (
            <CartLineItem key={item.product.id} item={item} variant="page" />
          ))}
        </ul>

        <Link
          href="/#catalogo"
          className="inline-flex items-center gap-2 px-1 py-2 text-sm font-medium text-brand-300 transition-colors hover:text-brand-400"
        >
          ← Seguir comprando
        </Link>
      </section>

      {/* Resumen */}
      <aside className="rounded-2xl border border-white/10 bg-ink-900/70 p-5 lg:sticky lg:top-24">
        <h2 className="mb-4 text-base font-bold tracking-tight text-mist-50">Resumen de la orden</h2>

        <CartSummary totals={totals} />

        <Button size="lg" fullWidth className="mt-5" onClick={finalizarCompra}>
          Finalizar compra
          <ArrowRightIcon className="h-4 w-4" />
        </Button>

        <p className="mt-3 flex items-center justify-center gap-1.5 text-[11px] text-mist-600">
          <ShieldIcon className="h-3.5 w-3.5" />
          Pago protegido · Devoluciones durante 30 días
        </p>
      </aside>
    </div>
  );
}

function OrdenConfirmada({ orden }: { orden: { id: string; total: number } }) {
  return (
    <div className="flex flex-col items-center gap-5 rounded-2xl border border-lime-accent/25 bg-lime-accent/5 px-6 py-20 text-center">
      <span className="animate-pop grid h-20 w-20 place-items-center rounded-full border border-lime-accent/30 bg-lime-accent/10 text-lime-accent">
        <CheckIcon className="h-10 w-10" strokeWidth={2.4} />
      </span>

      <div className="space-y-2">
        <h2 className="text-2xl font-bold tracking-tight text-mist-50">¡Gracias por tu compra!</h2>
        <p className="text-sm text-mist-400">
          Tu orden <span className="font-mono font-semibold text-mist-50">{orden.id}</span> quedó
          registrada por un total de{" "}
          <span className="font-semibold text-lime-accent">{formatCurrency(orden.total)}</span>.
        </p>
      </div>

      <Link href="/#catalogo" className={buttonStyles("outline", "lg")}>
        Volver al catálogo
        <ArrowRightIcon className="h-4 w-4" />
      </Link>
    </div>
  );
}
