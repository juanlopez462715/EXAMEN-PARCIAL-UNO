/**
 * CAPA DE DOMINIO · Entidad Cart
 *
 * El carrito es una estructura inmutable: cada operación devuelve un carrito
 * nuevo (ver `domain/services/cart.service.ts`).
 */
import type { Product } from "./product";

export interface CartItem {
  product: Product;
  /** Cantidad de unidades del producto dentro del carrito. */
  cantidad: number;
}

export interface Cart {
  items: CartItem[];
}

export interface CartTotals {
  /** Suma de precio × cantidad de todas las líneas. */
  subtotal: number;
  /** Costo de envío calculado según el subtotal. */
  shipping: number;
  /** Total a pagar. */
  total: number;
  /** Total de unidades (suma de cantidades). */
  itemsCount: number;
  /** Número de líneas distintas del carrito. */
  lines: number;
  /** Cuánto falta para alcanzar el envío gratis (0 si ya se alcanzó). */
  missingForFreeShipping: number;
}

export const EMPTY_CART: Cart = { items: [] };

/** Subtotal de una línea del carrito. */
export function lineTotal(item: CartItem): number {
  return item.product.price * item.cantidad;
}
