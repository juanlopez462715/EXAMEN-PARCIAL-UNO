/**
 * CAPA DE APLICACIÓN · Caso de uso "restaurar el carrito guardado"
 *
 * En `localStorage` solo se guardan ids y cantidades, así que al volver a la
 * tienda se rehidratan los productos desde el repositorio. De este modo los
 * precios y el stock siempre quedan actualizados, aunque hayan cambiado.
 */
import type { PersistedCartItem } from "@/application/ports/cart-storage.port";
import { EMPTY_CART, type Cart } from "@/domain/entities/cart";
import type { ProductRepository } from "@/domain/repositories/product.repository";
import { cartService } from "@/domain/services/cart.service";

export async function restoreCart(
  repository: ProductRepository,
  persisted: PersistedCartItem[],
): Promise<Cart> {
  if (persisted.length === 0) return EMPTY_CART;

  const products = await repository.findManyByIds(persisted.map((item) => item.productId));
  const byId = new Map(products.map((product) => [product.id, product]));

  return persisted.reduce<Cart>((cart, entry) => {
    const product = byId.get(entry.productId);
    // Un producto que ya no existe en el catálogo simplemente se descarta.
    return product ? cartService.addProduct(cart, product, entry.cantidad) : cart;
  }, EMPTY_CART);
}
