"use client";

/**
 * CAPA DE PRESENTACIÓN · Línea del carrito
 *
 * Permite editar la cantidad (+ / −) y eliminar el producto con el basurero.
 * El subtotal de la línea se deriva del estado, nunca se guarda.
 */
import Image from "next/image";

import { lineTotal, type CartItem } from "@/domain/entities/cart";
import { useCart } from "@/presentation/context/cart-context";
import { TrashIcon } from "@/presentation/components/ui/icons";
import { QuantityStepper } from "@/presentation/components/ui/quantity-stepper";
import { themeFor } from "@/presentation/components/catalog/category-theme";
import { cn, formatCurrency } from "@/shared/format";

interface CartLineItemProps {
  item: CartItem;
  /** "page" usa una miniatura más grande para la ruta /carrito. */
  variant?: "drawer" | "page";
}

export function CartLineItem({ item, variant = "drawer" }: CartLineItemProps) {
  const { increase, decrease, remove, canAddMore } = useCart();
  const { product, cantidad } = item;
  const theme = themeFor(product.categoryId);

  return (
    <li className="flex gap-3 rounded-xl border border-white/10 bg-ink-850/60 p-3 sm:gap-4 sm:p-4">
      <div
        className={cn(
          "relative shrink-0 overflow-hidden rounded-lg border border-white/5",
          variant === "page" ? "h-24 w-24 sm:h-28 sm:w-28" : "h-20 w-20",
        )}
        style={{
          background: `radial-gradient(120% 100% at 50% 0%, ${theme.accent}24, transparent 65%), #10141b`,
        }}
      >
        <Image
          src={product.imageUrl}
          alt={product.name}
          fill
          unoptimized
          sizes="112px"
          className="object-contain p-2"
        />
      </div>

      <div className="flex min-w-0 flex-1 flex-col gap-2">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <p className="truncate text-[11px] font-semibold uppercase tracking-[0.14em] text-mist-600">
              {product.brand}
            </p>
            <h4
              className={cn(
                "font-semibold leading-snug text-mist-50",
                variant === "page" ? "line-clamp-2 text-sm sm:text-base" : "line-clamp-2 text-sm",
              )}
            >
              {product.name}
            </h4>
            {variant === "page" && (
              <p className="mt-1 hidden text-xs text-mist-400 sm:line-clamp-1">{product.description}</p>
            )}
          </div>

          <button
            type="button"
            onClick={() => remove(product.id)}
            aria-label={`Eliminar ${product.name} del carrito`}
            className="grid h-8 w-8 shrink-0 place-items-center rounded-lg text-mist-600 transition-colors hover:bg-rose-accent/10 hover:text-rose-accent"
          >
            <TrashIcon className="h-4 w-4" />
          </button>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2">
          <QuantityStepper
            size="sm"
            cantidad={cantidad}
            onIncrease={() => increase(product.id)}
            onDecrease={() => decrease(product.id)}
            canIncrease={canAddMore(product)}
            removeOnZero
            label={`Cantidad de ${product.name}`}
          />

          <div className="text-right">
            <p className="font-mono text-sm font-bold tabular-nums text-mist-50 sm:text-base">
              {formatCurrency(lineTotal(item))}
            </p>
            <p className="text-[11px] text-mist-600">{formatCurrency(product.price)} c/u</p>
          </div>
        </div>
      </div>
    </li>
  );
}
