/**
 * CAPA DE APLICACIÓN · Caso de uso "calcular el total a pagar"
 *
 * Se invoca en cada render del carrito a partir del estado actual, de forma
 * que el total nunca se almacena: siempre es un valor derivado y, por tanto,
 * imposible de desincronizar tras una mutación.
 */
import type { Cart, CartTotals } from "@/domain/entities/cart";
import { cartService } from "@/domain/services/cart.service";

export function calculateCartTotals(cart: Cart): CartTotals {
  return cartService.totals(cart);
}
