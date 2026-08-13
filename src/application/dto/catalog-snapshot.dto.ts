/**
 * CAPA DE APLICACIÓN · DTO con todo lo que la pantalla de catálogo necesita
 * para renderizarse (productos, categorías y rango de precios del slider).
 */
import type { Category } from "@/domain/entities/category";
import type { Product } from "@/domain/entities/product";

export interface CatalogSnapshot {
  products: Product[];
  categories: Category[];
  priceRange: { min: number; max: number };
  countByCategory: Record<string, number>;
}
