/**
 * CAPA DE DOMINIO · Servicio de Carrito
 *
 * Concentra TODAS las reglas de negocio del carrito en funciones puras:
 *   · agregar un producto ya existente incrementa `cantidad` (nunca duplica la línea)
 *   · la cantidad nunca supera el stock disponible
 *   · si la cantidad llega a 0 la línea se elimina automáticamente
 *   · los totales se recalculan siempre a partir del estado actual
 *
 * Al no depender de React ni de ningún framework, estas reglas son
 * verificables de forma aislada y reutilizables desde cualquier capa.
 */
import { EMPTY_CART, lineTotal, type Cart, type CartItem, type CartTotals } from "../entities/cart";
import { maxPurchasableQuantity, type Product } from "../entities/product";

/** A partir de este subtotal el envío es gratuito. */
export const FREE_SHIPPING_THRESHOLD = 500;
/** Costo de envío estándar. */
export const STANDARD_SHIPPING_COST = 24.99;

const clamp = (value: number, min: number, max: number) => Math.min(Math.max(value, min), max);

function findItem(cart: Cart, productId: string): CartItem | undefined {
  return cart.items.find((item) => item.product.id === productId);
}

function quantityOf(cart: Cart, productId: string): number {
  return findItem(cart, productId)?.cantidad ?? 0;
}

function contains(cart: Cart, productId: string): boolean {
  return findItem(cart, productId) !== undefined;
}

/**
 * Agrega un producto. Si ya está en el carrito NO se duplica: se incrementa
 * la propiedad `cantidad` de la línea existente (topada por el stock).
 */
function addProduct(cart: Cart, product: Product, cantidad = 1): Cart {
  const limit = maxPurchasableQuantity(product);
  if (limit === 0 || cantidad <= 0) return cart;

  const existing = findItem(cart, product.id);
  if (!existing) {
    return { items: [...cart.items, { product, cantidad: clamp(cantidad, 1, limit) }] };
  }

  return {
    items: cart.items.map((item) =>
      item.product.id === product.id
        ? { ...item, cantidad: clamp(item.cantidad + cantidad, 1, limit) }
        : item,
    ),
  };
}

/**
 * Fija la cantidad exacta de una línea.
 * Si la cantidad resultante es 0 o menos, el producto se elimina del carrito.
 */
function changeQuantity(cart: Cart, productId: string, cantidad: number): Cart {
  if (cantidad <= 0) return removeProduct(cart, productId);

  return {
    items: cart.items.map((item) =>
      item.product.id === productId
        ? { ...item, cantidad: clamp(cantidad, 1, maxPurchasableQuantity(item.product)) }
        : item,
    ),
  };
}

function increase(cart: Cart, productId: string, step = 1): Cart {
  return changeQuantity(cart, productId, quantityOf(cart, productId) + step);
}

function decrease(cart: Cart, productId: string, step = 1): Cart {
  return changeQuantity(cart, productId, quantityOf(cart, productId) - step);
}

function removeProduct(cart: Cart, productId: string): Cart {
  return { items: cart.items.filter((item) => item.product.id !== productId) };
}

function clear(): Cart {
  return EMPTY_CART;
}

function isEmpty(cart: Cart): boolean {
  return cart.items.length === 0;
}

/** ¿Se puede seguir sumando unidades de este producto? */
function canIncrease(cart: Cart, product: Product): boolean {
  return quantityOf(cart, product.id) < maxPurchasableQuantity(product);
}

/** Recalcula el total a pagar. Se llama en cada mutación del carrito. */
function totals(cart: Cart): CartTotals {
  const subtotal = cart.items.reduce((sum, item) => sum + lineTotal(item), 0);
  const itemsCount = cart.items.reduce((sum, item) => sum + item.cantidad, 0);
  const shipping = subtotal === 0 || subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : STANDARD_SHIPPING_COST;

  return {
    subtotal,
    shipping,
    total: subtotal + shipping,
    itemsCount,
    lines: cart.items.length,
    missingForFreeShipping: Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal),
  };
}

export const cartService = {
  findItem,
  quantityOf,
  contains,
  addProduct,
  changeQuantity,
  increase,
  decrease,
  removeProduct,
  clear,
  isEmpty,
  canIncrease,
  totals,
};
