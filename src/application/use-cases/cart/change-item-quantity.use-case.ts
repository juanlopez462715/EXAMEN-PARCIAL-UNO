/**
 * CAPA DE APLICACIÓN · Caso de uso "editar la cantidad de una línea"
 *
 * Cubre los botones + / − del carrito:
 *   · si la cantidad baja a 0 el producto se elimina automáticamente
 *   · si se intenta superar el stock, la cantidad se topa y se avisa
 */
import type { CartActionResult } from "@/application/dto/cart-action-result.dto";
import type { Cart } from "@/domain/entities/cart";
import { cartService } from "@/domain/services/cart.service";
import { removeFromCart } from "./remove-from-cart.use-case";

export function changeItemQuantity(cart: Cart, productId: string, cantidad: number): CartActionResult {
  const item = cartService.findItem(cart, productId);
  if (!item) return { cart, notice: null };

  // Llegar a 0 equivale a eliminar el producto del carrito.
  if (cantidad <= 0) return removeFromCart(cart, productId);

  if (cantidad > item.product.stock) {
    return {
      cart: cartService.changeQuantity(cart, productId, item.product.stock),
      notice: {
        tone: "warning",
        message: `Stock máximo alcanzado: ${item.product.stock} unidades de ${item.product.name}.`,
      },
    };
  }

  return { cart: cartService.changeQuantity(cart, productId, cantidad), notice: null };
}

export function increaseItemQuantity(cart: Cart, productId: string): CartActionResult {
  return changeItemQuantity(cart, productId, cartService.quantityOf(cart, productId) + 1);
}

export function decreaseItemQuantity(cart: Cart, productId: string): CartActionResult {
  return changeItemQuantity(cart, productId, cartService.quantityOf(cart, productId) - 1);
}
