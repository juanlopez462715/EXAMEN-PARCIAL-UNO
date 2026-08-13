/**
 * CAPA DE PRESENTACIÓN · Tarjeta de producto
 *
 * Muestra los cuatro datos obligatorios del catálogo — imagen, nombre,
 * descripción breve / especificaciones y precio — más el botón de compra.
 */
import Image from "next/image";

import { discountPercentage, isAvailable, type Product } from "@/domain/entities/product";
import { formatCurrency } from "@/shared/format";
import { Badge } from "@/presentation/components/ui/badge";
import { StarIcon } from "@/presentation/components/ui/icons";
import { AddToCartControl } from "./add-to-cart-control";
import { themeFor } from "./category-theme";

interface ProductCardProps {
  product: Product;
  categoryName: string;
  /** Las primeras tarjetas cargan su imagen con prioridad. */
  priority?: boolean;
}

export function ProductCard({ product, categoryName, priority = false }: ProductCardProps) {
  const theme = themeFor(product.categoryId);
  const discount = discountPercentage(product);
  const disponible = isAvailable(product);

  return (
    <article className="animate-fade-up group flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-ink-850/70 transition-colors duration-200 hover:border-white/20">
      {/* Imagen -------------------------------------------------------- */}
      <div
        className="relative aspect-[4/3] overflow-hidden border-b border-white/5"
        style={{
          background: `radial-gradient(120% 90% at 50% 8%, ${theme.accent}1f, transparent 62%), linear-gradient(180deg, #12161e, #0b0e14)`,
        }}
      >
        <Image
          src={product.imageUrl}
          alt={product.name}
          fill
          unoptimized
          priority={priority}
          sizes="(max-width: 640px) 92vw, (max-width: 1024px) 46vw, (max-width: 1280px) 31vw, 23vw"
          className="object-contain p-5 transition-transform duration-300 group-hover:scale-105"
        />

        <div className="absolute left-3 top-3 flex flex-col items-start gap-1.5">
          <span
            className={`inline-flex rounded-md border px-2 py-1 text-[11px] font-medium leading-none ${theme.pill}`}
          >
            {categoryName}
          </span>
          {discount > 0 && disponible && <Badge tone="danger">−{discount}%</Badge>}
        </div>

        {!disponible && (
          <div className="absolute inset-0 grid place-items-center bg-ink-950/70 backdrop-blur-[2px]">
            <span className="rounded-lg border border-white/15 bg-ink-900/90 px-3 py-1.5 text-xs font-semibold uppercase tracking-wider text-mist-200">
              Sin existencias
            </span>
          </div>
        )}
      </div>

      {/* Contenido ----------------------------------------------------- */}
      <div className="flex flex-1 flex-col gap-3 p-4 sm:p-5">
        <div className="flex items-start justify-between gap-3">
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-mist-600">
            {product.brand}
          </p>
          <span className="inline-flex shrink-0 items-center gap-1 text-xs font-medium text-amber-accent">
            <StarIcon className="h-3.5 w-3.5" fill="currentColor" strokeWidth={0} />
            {product.rating.toFixed(1)}
          </span>
        </div>

        <h3 className="line-clamp-2 text-base font-semibold leading-snug text-mist-50">{product.name}</h3>

        <p className="line-clamp-2 text-sm leading-relaxed text-mist-400">{product.description}</p>

        <ul className="flex flex-wrap gap-1.5">
          {product.specs.slice(0, 3).map((spec) => (
            <li key={spec}>
              <Badge>{spec}</Badge>
            </li>
          ))}
        </ul>

        {/* Precio + acción -------------------------------------------- */}
        <div className="mt-auto flex flex-col gap-3 pt-2">
          <div className="flex items-end justify-between gap-2">
            <div className="flex flex-col">
              <span className="text-2xl font-bold tracking-tight text-mist-50">
                {formatCurrency(product.price)}
              </span>
              {product.listPrice && (
                <span className="text-xs text-mist-600 line-through">
                  {formatCurrency(product.listPrice)}
                </span>
              )}
            </div>
            {disponible && product.stock <= 5 && (
              <Badge tone="warning">¡Quedan {product.stock}!</Badge>
            )}
          </div>

          <AddToCartControl product={product} />
        </div>
      </div>
    </article>
  );
}
