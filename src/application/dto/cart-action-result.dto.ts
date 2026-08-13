/**
 * CAPA DE APLICACIÓN · DTO de salida de los casos de uso del carrito.
 *
 * Además del carrito resultante devuelve un aviso opcional para que la UI
 * muestre retroalimentación (toast) sin tener que reimplementar las reglas.
 */
import type { Cart } from "@/domain/entities/cart";

export type NoticeTone = "success" | "info" | "warning";

export interface Notice {
  tone: NoticeTone;
  message: string;
}

export interface CartActionResult {
  cart: Cart;
  notice: Notice | null;
}
