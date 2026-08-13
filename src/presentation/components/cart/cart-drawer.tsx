"use client";

/**
 * CAPA DE PRESENTACIÓN · Carrito lateral (drawer)
 *
 * Se monta una sola vez en el layout raíz, por lo que está disponible desde
 * cualquier ruta. Se cierra con la tecla Escape, con el botón X o tocando el
 * fondo, y bloquea el scroll del documento mientras está abierto.
 */
import Link from "next/link";
import { useEffect } from "react";

import { useCart } from "@/presentation/context/cart-context";
import { buttonStyles } from "@/presentation/components/ui/button";
import { ArrowRightIcon, CartIcon, CloseIcon } from "@/presentation/components/ui/icons";
import { cn, formatCurrency } from "@/shared/format";
import { CartLineItem } from "./cart-line-item";
import { CartSummary } from "./cart-summary";

export function CartDrawer() {
  const { cart, totals, isDrawerOpen, closeDrawer, clear } = useCart();

  // Cerrar con Escape + bloquear el scroll del fondo mientras está abierto.
  useEffect(() => {
    if (!isDrawerOpen) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeDrawer();
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isDrawerOpen, closeDrawer]);

  const vacio = cart.items.length === 0;

  return (
    <>
      <div
        onClick={closeDrawer}
        aria-hidden="true"
        className={cn(
          "fixed inset-0 z-40 bg-ink-950/75 backdrop-blur-sm transition-opacity duration-300",
          isDrawerOpen ? "opacity-100" : "pointer-events-none opacity-0",
        )}
      />

      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Carrito de compras"
        inert={!isDrawerOpen}
        className={cn(
          "fixed right-0 top-0 z-50 flex h-dvh w-full max-w-md flex-col",
          "border-l border-white/10 bg-ink-900 shadow-[-24px_0_60px_-30px_rgba(0,0,0,0.9)]",
          "transition-transform duration-300 ease-out",
          isDrawerOpen ? "translate-x-0" : "translate-x-full",
        )}
      >
        {/* Encabezado */}
        <header className="flex items-center justify-between gap-3 border-b border-white/10 px-4 py-4 sm:px-5">
          <div className="flex items-center gap-2.5">
            <span className="grid h-9 w-9 place-items-center rounded-xl border border-brand-400/25 bg-brand-400/10 text-brand-300">
              <CartIcon className="h-4.5 w-4.5" />
            </span>
            <div>
              <h2 className="text-base font-bold tracking-tight text-mist-50">Tu carrito</h2>
              <p className="text-xs text-mist-400">
                {totals.itemsCount} {totals.itemsCount === 1 ? "artículo" : "artículos"} ·{" "}
                {totals.lines} {totals.lines === 1 ? "producto" : "productos"}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={closeDrawer}
            aria-label="Cerrar el carrito"
            className="grid h-9 w-9 place-items-center rounded-lg text-mist-400 transition-colors hover:bg-white/5 hover:text-mist-50"
          >
            <CloseIcon className="h-5 w-5" />
          </button>
        </header>

        {/* Contenido */}
        {vacio ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-4 px-6 text-center">
            <span className="grid h-16 w-16 place-items-center rounded-2xl border border-white/10 bg-ink-800 text-mist-600">
              <CartIcon className="h-7 w-7" />
            </span>
            <div className="space-y-1">
              <h3 className="font-semibold text-mist-50">Tu carrito está vacío</h3>
              <p className="text-sm text-mist-400">
                Agrega componentes desde el catálogo y aparecerán aquí.
              </p>
            </div>
            <Link href="/#catalogo" onClick={closeDrawer} className={buttonStyles("outline", "md")}>
              Explorar el catálogo
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto px-4 py-4 sm:px-5">
              <ul className="space-y-3">
                {cart.items.map((item) => (
                  <CartLineItem key={item.product.id} item={item} />
                ))}
              </ul>

              <button
                type="button"
                onClick={clear}
                className="mt-4 w-full rounded-lg px-3 py-2 text-xs font-semibold text-mist-600 transition-colors hover:bg-rose-accent/10 hover:text-rose-accent"
              >
                Vaciar el carrito
              </button>
            </div>

            <footer className="border-t border-white/10 bg-ink-900/95 px-4 py-4 sm:px-5">
              <CartSummary totals={totals} />

              <div className="mt-4 grid gap-2">
                <Link href="/carrito" onClick={closeDrawer} className={buttonStyles("primary", "lg", true)}>
                  Ir a pagar · {formatCurrency(totals.total)}
                  <ArrowRightIcon className="h-4 w-4" />
                </Link>
                <button type="button" onClick={closeDrawer} className={buttonStyles("ghost", "md", true)}>
                  Seguir comprando
                </button>
              </div>
            </footer>
          </>
        )}
      </aside>
    </>
  );
}
