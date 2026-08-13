/**
 * CAPA DE DOMINIO · Entidad Category
 *
 * Describe las familias de producto del catálogo. No conoce React, Next.js
 * ni de dónde salen los datos: es solo la definición del concepto de negocio.
 */

export const CATEGORY_IDS = [
  "tarjetas-graficas",
  "procesadores",
  "monitores",
  "perifericos",
  "almacenamiento",
  "memoria-ram",
] as const;

export type CategoryId = (typeof CATEGORY_IDS)[number];

/** Valor especial usado por los filtros para representar "sin filtrar". */
export const ALL_CATEGORIES = "todas" as const;

export type CategoryFilter = CategoryId | typeof ALL_CATEGORIES;

export interface Category {
  id: CategoryId;
  name: string;
  /** Texto corto de apoyo mostrado en la barra de filtros. */
  tagline: string;
}
