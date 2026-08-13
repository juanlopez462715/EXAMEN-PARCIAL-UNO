"use client";

/**
 * CAPA DE PRESENTACIÓN · Hook de la barra de filtros
 *
 * Mantiene el `CatalogCriteria` en estado local y recalcula la lista visible
 * con `useMemo`. Como el cálculo es síncrono, la grilla se actualiza en
 * tiempo real con cada tecla, chip o cambio del slider — sin recargas.
 */
import { useCallback, useMemo, useState } from "react";

import { filterCatalog } from "@/application/use-cases/catalog/filter-catalog.use-case";
import type { Product } from "@/domain/entities/product";
import {
  DEFAULT_CRITERIA,
  hasActiveFilters,
  type CatalogCriteria,
} from "@/domain/value-objects/catalog-criteria";

interface UseCatalogFiltersResult {
  criteria: CatalogCriteria;
  /** Productos ya filtrados y ordenados que debe pintar la grilla. */
  visibleProducts: Product[];
  updateCriteria: <K extends keyof CatalogCriteria>(key: K, value: CatalogCriteria[K]) => void;
  resetCriteria: () => void;
  isFiltered: boolean;
}

export function useCatalogFilters(
  products: Product[],
  priceRange: { min: number; max: number },
): UseCatalogFiltersResult {
  const [criteria, setCriteria] = useState<CatalogCriteria>(DEFAULT_CRITERIA);

  const updateCriteria = useCallback(
    <K extends keyof CatalogCriteria>(key: K, value: CatalogCriteria[K]) => {
      setCriteria((current) => ({ ...current, [key]: value }));
    },
    [],
  );

  const resetCriteria = useCallback(() => setCriteria(DEFAULT_CRITERIA), []);

  const visibleProducts = useMemo(() => filterCatalog(products, criteria), [products, criteria]);

  const isFiltered = hasActiveFilters(criteria, priceRange.max);

  return { criteria, visibleProducts, updateCriteria, resetCriteria, isFiltered };
}
