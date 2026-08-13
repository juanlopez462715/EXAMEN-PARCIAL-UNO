/**
 * CAPA DE APLICACIÓN · Caso de uso "agregar al carrito"
 *
 * Regla clave de la evaluación: si el producto YA está en el carrito no se
 * duplica la línea, se incrementa su propiedad `cantidad` (lo resuelve
 * `cartService.addProduct`). Aquí se añade la validación de stock y el
 * mensaje de retroalimentación para la UI.
 */
import type { CartActionResult } from "@/application/dto/cart-action-result.dto";
import type { Cart } from "@/domain/entities/cart";
import { isAvailable, type Product } from "@/domain/entities/product";
import { cartService } from "@/domain/services/cart.service";

export function addToCart(cart: Cart, product: Product, cantidad = 1): CartActionResult {
  if (!isAvailable(product)) {
    return { cart, notice: { tone: "warning", message: `${product.name} está agotado.` } };
  }

  if (!cartService.canIncrease(cart, product)) {
    return {
      cart,
      notice: {
        tone: "warning",
        message: `Solo hay ${product.stock} unidades disponibles de ${product.name}.`,
      },
    };
  }

  const yaEstaba = cartService.contains(cart, product.id);
  const updated = cartService.addProduct(cart, product, cantidad);
  const nuevaCantidad = cartService.quantityOf(updated, product.id);

  return {
    cart: updated,
    notice: {
      tone: "success",
      message: yaEstaba
        ? `${product.name} · ahora llevas ${nuevaCantidad} unidades.`
        : `${product.name} se agregó al carrito.`,
    },
  };
}
