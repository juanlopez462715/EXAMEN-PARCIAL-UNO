/**
 * CAPA DE APLICACIÓN · Puerto de persistencia del carrito
 *
 * La aplicación necesita "recordar" el carrito entre recargas, pero no le
 * interesa si eso ocurre en localStorage, en cookies o en un backend.
 */
import type { Cart } from "@/domain/entities/cart";

/** Solo se persiste el id y la cantidad: los datos del producto se rehidratan. */
export interface PersistedCartItem {
  productId: string;
  cantidad: number;
}

export interface CartStoragePort {
  load(): PersistedCartItem[];
  save(cart: Cart): void;
  clear(): void;
}
