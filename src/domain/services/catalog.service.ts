/**
 * CAPA DE DOMINIO · Servicio de Catálogo
 *
 * Reglas puras de búsqueda, filtrado y ordenamiento. La UI nunca filtra
 * "a mano": construye un `CatalogCriteria` y delega aquí, por lo que el
 * mismo comportamiento se obtendría desde un test, un CLI o el servidor.
 */
import { ALL_CATEGORIES } from "../entities/category";
import { isAvailable, type Product } from "../entities/product";
import type { CatalogCriteria, SortOption } from "../value-objects/catalog-criteria";

/** Quita acentos y mayúsculas para que "grafica" encuentre "Tarjeta Gráfica". */
function normalize(value: string): string {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
}

function matchesSearch(product: Product, search: string): boolean {
  const term = normalize(search);
  if (term === "") return true;

  const haystack = normalize(
    [product.name, product.brand, product.description, product.sku, ...product.specs].join(" "),
  );

  // Todas las palabras escritas deben aparecer (búsqueda tipo "AND").
  return term.split(/\s+/).every((word) => haystack.includes(word));
}

function filter(products: Product[], criteria: CatalogCriteria): Product[] {
  return products.filter((product) => {
    if (criteria.categoryId !== ALL_CATEGORIES && product.categoryId !== criteria.categoryId) {
      return false;
    }
    if (criteria.onlyAvailable && !isAvailable(product)) return false;
    if (criteria.maxPrice !== null && product.price > criteria.maxPrice) return false;
    return matchesSearch(product, criteria.search);
  });
}

const COMPARATORS: Record<SortOption, (a: Product, b: Product) => number> = {
  relevancia: (a, b) => b.rating - a.rating || a.price - b.price,
  "precio-asc": (a, b) => a.price - b.price,
  "precio-desc": (a, b) => b.price - a.price,
  "nombre-asc": (a, b) => a.name.localeCompare(b.name, "es"),
  "rating-desc": (a, b) => b.rating - a.rating,
};

/** Ordena sin mutar el arreglo original. */
function sort(products: Product[], option: SortOption): Product[] {
  return [...products].sort(COMPARATORS[option]);
}

/** Filtra y ordena en un solo paso: es la operación que consume el catálogo. */
function apply(products: Product[], criteria: CatalogCriteria): Product[] {
  return sort(filter(products, criteria), criteria.sort);
}

/** Rango de precios del catálogo, usado para configurar el slider de precio. */
function priceRange(products: Product[]): { min: number; max: number } {
  if (products.length === 0) return { min: 0, max: 0 };
  const prices = products.map((product) => product.price);
  return { min: Math.floor(Math.min(...prices)), max: Math.ceil(Math.max(...prices)) };
}

/** Cuántos productos hay por categoría (contadores de la barra de filtros). */
function countByCategory(products: Product[]): Record<string, number> {
  return products.reduce<Record<string, number>>((acc, product) => {
    acc[product.categoryId] = (acc[product.categoryId] ?? 0) + 1;
    return acc;
  }, {});
}

export const catalogService = { filter, sort, apply, priceRange, countByCategory };
