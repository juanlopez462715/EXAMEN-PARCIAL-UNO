/**
 * CAPA DE APLICACIÓN · Caso de uso "vaciar el carrito"
 */
import type { CartActionResult } from "@/application/dto/cart-action-result.dto";
import type { Cart } from "@/domain/entities/cart";
import { cartService } from "@/domain/services/cart.service";

export function clearCart(cart: Cart): CartActionResult {
  if (cartService.isEmpty(cart)) return { cart, notice: null };

  return {
    cart: cartService.clear(),
    notice: { tone: "info", message: "Se vació el carrito de compras." },
  };
}
