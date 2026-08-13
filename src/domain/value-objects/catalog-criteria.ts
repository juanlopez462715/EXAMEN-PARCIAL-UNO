/**
 * CAPA DE DOMINIO · Value Object CatalogCriteria
 *
 * Representa el estado completo de la barra de filtros. Al ser un objeto de
 * valor inmutable, cualquier capa superior puede construirlo y pasárselo al
 * servicio de catálogo sin acoplarse a la UI.
 */
import { ALL_CATEGORIES, type CategoryFilter } from "../entities/category";

export const SORT_OPTIONS = [
  { value: "relevancia", label: "Relevancia" },
  { value: "precio-asc", label: "Precio: menor a mayor" },
  { value: "precio-desc", label: "Precio: mayor a menor" },
  { value: "nombre-asc", label: "Nombre: A – Z" },
  { value: "rating-desc", label: "Mejor valorados" },
] as const;

export type SortOption = (typeof SORT_OPTIONS)[number]["value"];

export interface CatalogCriteria {
  /** Búsqueda libre por nombre, marca, descripción o especificaciones. */
  search: string;
  categoryId: CategoryFilter;
  sort: SortOption;
  /** Techo de precio. `null` = sin límite. */
  maxPrice: number | null;
  /** Ocultar productos agotados. */
  onlyAvailable: boolean;
}

export const DEFAULT_CRITERIA: CatalogCriteria = {
  search: "",
  categoryId: ALL_CATEGORIES,
  sort: "relevancia",
  maxPrice: null,
  onlyAvailable: false,
};

/** ¿El usuario tiene algún filtro activo? Se usa para mostrar "Limpiar filtros". */
export function hasActiveFilters(criteria: CatalogCriteria, maxAvailablePrice: number): boolean {
  return (
    criteria.search.trim() !== "" ||
    criteria.categoryId !== DEFAULT_CRITERIA.categoryId ||
    criteria.sort !== DEFAULT_CRITERIA.sort ||
    criteria.onlyAvailable !== DEFAULT_CRITERIA.onlyAvailable ||
    (criteria.maxPrice !== null && criteria.maxPrice < maxAvailablePrice)
  );
}
