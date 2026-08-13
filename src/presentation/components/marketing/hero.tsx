/**
 * CAPA DE PRESENTACIÓN · Portada de la tienda (Server Component)
 */
import Link from "next/link";

import type { Category } from "@/domain/entities/category";
import { buttonStyles } from "@/presentation/components/ui/button";
import { ArrowRightIcon, BoltIcon } from "@/presentation/components/ui/icons";
import { themeFor } from "@/presentation/components/catalog/category-theme";

interface HeroProps {
  totalProducts: number;
  categories: Category[];
}

export function Hero({ totalProducts, categories }: HeroProps) {
  return (
    <section className="mx-auto max-w-7xl px-4 pb-10 pt-12 sm:px-6 sm:pt-16 lg:px-8">
      <div className="max-w-3xl">
        <span className="inline-flex items-center gap-2 rounded-full border border-brand-400/25 bg-brand-400/10 px-3 py-1.5 text-xs font-semibold text-brand-300">
          <BoltIcon className="h-3.5 w-3.5" />
          {totalProducts} productos en existencia
        </span>

        <h1 className="mt-5 text-4xl font-bold leading-[1.08] tracking-tight text-mist-50 sm:text-5xl lg:text-6xl">
          Arma la PC que{" "}
          <span className="bg-gradient-to-r from-brand-400 to-grape-400 bg-clip-text text-transparent">
            siempre quisiste
          </span>
        </h1>

        <p className="mt-4 max-w-xl text-base leading-relaxed text-mist-400 sm:text-lg">
          Tarjetas gráficas, procesadores, monitores y periféricos de las mejores marcas, con
          asesoría real y precios de distribuidor.
        </p>

        <div className="mt-7 flex flex-col gap-3 sm:flex-row">
          <Link href="#catalogo" className={buttonStyles("primary", "lg")}>
            Ver el catálogo
            <ArrowRightIcon className="h-4 w-4" />
          </Link>
          <Link href="/carrito" className={buttonStyles("secondary", "lg")}>
            Revisar mi carrito
          </Link>
        </div>
      </div>

      {/* Accesos rápidos por categoría */}
      <div className="mt-10 flex gap-2.5 overflow-x-auto pb-2 scrollbar-none">
        {categories.map((category) => {
          const theme = themeFor(category.id);
          return (
            <Link
              key={category.id}
              href="#catalogo"
              className="group flex min-w-52 shrink-0 flex-col gap-1 rounded-xl border border-white/10 bg-ink-900/60 p-4 transition-colors hover:border-white/20"
            >
              <span
                className="h-1 w-8 rounded-full transition-all group-hover:w-14"
                style={{ backgroundColor: theme.accent }}
              />
              <span className="mt-1.5 text-sm font-semibold text-mist-50">{category.name}</span>
              <span className="text-xs text-mist-400">{category.tagline}</span>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
