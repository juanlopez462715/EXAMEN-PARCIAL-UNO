/**
 * CAPA DE DOMINIO · Entidad Product
 *
 * Modelo puro de un producto de la tienda + las reglas que dependen
 * únicamente de él. Sin dependencias de framework.
 */
import type { CategoryId } from "./category";

export interface Product {
  id: string;
  sku: string;
  name: string;
  brand: string;
  categoryId: CategoryId;
  /** Descripción breve que se muestra en la tarjeta del catálogo. */
  description: string;
  /** Especificaciones destacadas (chips dentro de la tarjeta). */
  specs: string[];
  /** Precio unitario en USD. */
  price: number;
  /** Precio de lista, usado para calcular el descuento. `null` si no aplica. */
  listPrice: number | null;
  imageUrl: string;
  stock: number;
  rating: number;
}

/** Un producto se puede comprar solo si queda existencia. */
export function isAvailable(product: Product): boolean {
  return product.stock > 0;
}

/** Porcentaje de descuento respecto al precio de lista (0 si no hay oferta). */
export function discountPercentage(product: Product): number {
  if (!product.listPrice || product.listPrice <= product.price) return 0;
  return Math.round(((product.listPrice - product.price) / product.listPrice) * 100);
}

/** Cantidad máxima que un cliente puede llevar de este producto. */
export function maxPurchasableQuantity(product: Product): number {
  return Math.max(0, product.stock);
}
