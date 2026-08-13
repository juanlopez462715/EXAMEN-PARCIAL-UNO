/**
 * CAPA DE APLICACIÓN · Caso de uso "eliminar del carrito"
 */
import type { CartActionResult } from "@/application/dto/cart-action-result.dto";
import type { Cart } from "@/domain/entities/cart";
import { cartService } from "@/domain/services/cart.service";

export function removeFromCart(cart: Cart, productId: string): CartActionResult {
  const item = cartService.findItem(cart, productId);
  if (!item) return { cart, notice: null };

  return {
    cart: cartService.removeProduct(cart, productId),
    notice: { tone: "info", message: `${item.product.name} se eliminó del carrito.` },
  };
}
