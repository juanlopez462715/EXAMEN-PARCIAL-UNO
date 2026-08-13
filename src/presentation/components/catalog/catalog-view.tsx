"use client";

/**
 * CAPA DE PRESENTACIÓN · Vista completa del catálogo
 *
 * Recibe ya resuelto el `CatalogSnapshot` desde el Server Component
 * (`app/page.tsx`) y se encarga únicamente de la interactividad: filtros,
 * conteo de resultados y grilla.
 */
import type { CatalogSnapshot } from "@/application/dto/catalog-snapshot.dto";
import { useCatalogFilters } from "@/presentation/hooks/use-catalog-filters";
import { CatalogHeader } from "./catalog-header";
import { EmptyResults } from "./empty-results";
import { FilterBar } from "./filter-bar";
import { ProductGrid } from "./product-grid";

export function CatalogView({ snapshot }: { snapshot: CatalogSnapshot }) {
  const { criteria, visibleProducts, updateCriteria, resetCriteria, isFiltered } = useCatalogFilters(
    snapshot.products,
    snapshot.priceRange,
  );

  return (
    <section id="catalogo" className="scroll-mt-24 space-y-5">
      <CatalogHeader
        visible={visibleProducts.length}
        total={snapshot.products.length}
        isFiltered={isFiltered}
      />

      <FilterBar
        criteria={criteria}
        categories={snapshot.categories}
        countByCategory={snapshot.countByCategory}
        totalProducts={snapshot.products.length}
        priceRange={snapshot.priceRange}
        isFiltered={isFiltered}
        onChange={updateCriteria}
        onReset={resetCriteria}
      />

      {visibleProducts.length > 0 ? (
        <ProductGrid products={visibleProducts} categories={snapshot.categories} />
      ) : (
        <EmptyResults onReset={resetCriteria} />
      )}
    </section>
  );
}
