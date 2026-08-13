/**
 * CAPA DE INFRAESTRUCTURA · Persistencia del carrito en `localStorage`
 *
 * Implementa el puerto `CartStoragePort`. Es el único archivo de todo el
 * proyecto que conoce la existencia de `window.localStorage`.
 */
import type { CartStoragePort, PersistedCartItem } from "@/application/ports/cart-storage.port";
import type { Cart } from "@/domain/entities/cart";

const STORAGE_KEY = "bytemarket:cart:v1";

function isPersistedItem(value: unknown): value is PersistedCartItem {
  if (typeof value !== "object" || value === null) return false;
  const item = value as Record<string, unknown>;
  return typeof item.productId === "string" && typeof item.cantidad === "number" && item.cantidad > 0;
}

export class LocalCartStorage implements CartStoragePort {
  load(): PersistedCartItem[] {
    // Durante el render en servidor no existe `window`: se devuelve vacío.
    if (typeof window === "undefined") return [];

    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return [];
      const parsed: unknown = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed.filter(isPersistedItem) : [];
    } catch {
      // Datos corruptos o storage bloqueado: se ignora y se arranca vacío.
      return [];
    }
  }

  save(cart: Cart): void {
    if (typeof window === "undefined") return;

    try {
      const payload: PersistedCartItem[] = cart.items.map((item) => ({
        productId: item.product.id,
        cantidad: item.cantidad,
      }));
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // Modo privado o cuota excedida: la app sigue funcionando en memoria.
    }
  }

  clear(): void {
    if (typeof window === "undefined") return;
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      /* sin persistencia disponible */
    }
  }
}
