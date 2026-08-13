"use client";

/**
 * CAPA DE PRESENTACIÓN · Estado global del carrito
 *
 * Este provider es el "pegamento" entre React y las capas inferiores:
 *   · guarda el estado con `useReducer`
 *   · NO implementa reglas de negocio; cada acción delega en un caso de uso
 *   · sincroniza el carrito con la persistencia a través del puerto de storage
 *
 * Cualquier componente accede al carrito con el hook `useCart()`.
 */
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useReducer,
  useState,
  type ReactNode,
} from "react";

import type { CartActionResult, Notice } from "@/application/dto/cart-action-result.dto";
import { addToCart } from "@/application/use-cases/cart/add-to-cart.use-case";
import { calculateCartTotals } from "@/application/use-cases/cart/calculate-cart-totals.use-case";
import {
  changeItemQuantity,
  decreaseItemQuantity,
  increaseItemQuantity,
} from "@/application/use-cases/cart/change-item-quantity.use-case";
import { clearCart } from "@/application/use-cases/cart/clear-cart.use-case";
import { removeFromCart } from "@/application/use-cases/cart/remove-from-cart.use-case";
import { restoreCart } from "@/application/use-cases/cart/restore-cart.use-case";
import { EMPTY_CART, type Cart, type CartTotals } from "@/domain/entities/cart";
import type { Product } from "@/domain/entities/product";
import { cartService } from "@/domain/services/cart.service";
import { cartStorage, productRepository } from "@/infrastructure/container";

/* ------------------------------------------------------------------ */
/* Reducer                                                             */
/* ------------------------------------------------------------------ */
interface CartState {
  cart: Cart;
  notice: Notice | null;
  /** Contador que permite volver a animar un aviso con el mismo texto. */
  noticeId: number;
  /** `true` cuando ya se leyó el carrito persistido. */
  ready: boolean;
}

type CartAction =
  | { type: "RESTORE"; cart: Cart }
  | { type: "ADD"; product: Product; cantidad: number }
  | { type: "SET_QUANTITY"; productId: string; cantidad: number }
  | { type: "INCREASE"; productId: string }
  | { type: "DECREASE"; productId: string }
  | { type: "REMOVE"; productId: string }
  | { type: "CLEAR" }
  | { type: "DISMISS_NOTICE" };

const INITIAL_STATE: CartState = { cart: EMPTY_CART, notice: null, noticeId: 0, ready: false };

/** Vuelca el resultado de un caso de uso dentro del estado de React. */
function applyResult(state: CartState, result: CartActionResult): CartState {
  return {
    ...state,
    cart: result.cart,
    notice: result.notice,
    noticeId: result.notice ? state.noticeId + 1 : state.noticeId,
  };
}

function cartReducer(state: CartState, action: CartAction): CartState {
  switch (action.type) {
    case "RESTORE":
      return { ...state, cart: action.cart, ready: true };
    case "ADD":
      return applyResult(state, addToCart(state.cart, action.product, action.cantidad));
    case "SET_QUANTITY":
      return applyResult(state, changeItemQuantity(state.cart, action.productId, action.cantidad));
    case "INCREASE":
      return applyResult(state, increaseItemQuantity(state.cart, action.productId));
    case "DECREASE":
      return applyResult(state, decreaseItemQuantity(state.cart, action.productId));
    case "REMOVE":
      return applyResult(state, removeFromCart(state.cart, action.productId));
    case "CLEAR":
      return applyResult(state, clearCart(state.cart));
    case "DISMISS_NOTICE":
      return { ...state, notice: null };
    default:
      return state;
  }
}

/* ------------------------------------------------------------------ */
/* Contexto                                                            */
/* ------------------------------------------------------------------ */
interface CartContextValue {
  cart: Cart;
  /** Totales recalculados en cada mutación (subtotal, envío y total a pagar). */
  totals: CartTotals;
  isReady: boolean;
  notice: Notice | null;
  noticeId: number;
  isDrawerOpen: boolean;
  addProduct: (product: Product, cantidad?: number) => void;
  increase: (productId: string) => void;
  decrease: (productId: string) => void;
  setQuantity: (productId: string, cantidad: number) => void;
  remove: (productId: string) => void;
  clear: () => void;
  dismissNotice: () => void;
  openDrawer: () => void;
  closeDrawer: () => void;
  /** Cantidad de un producto concreto dentro del carrito (0 si no está). */
  quantityOf: (productId: string) => number;
  /** ¿Queda stock para seguir sumando unidades de este producto? */
  canAddMore: (product: Product) => boolean;
}

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(cartReducer, INITIAL_STATE);
  const [isDrawerOpen, setDrawerOpen] = useState(false);

  // 1) Al montar: se rehidrata el carrito guardado (solo ids + cantidades).
  useEffect(() => {
    let cancelled = false;
    restoreCart(productRepository, cartStorage.load())
      .then((cart) => {
        if (!cancelled) dispatch({ type: "RESTORE", cart });
      })
      .catch(() => {
        if (!cancelled) dispatch({ type: "RESTORE", cart: EMPTY_CART });
      });
    return () => {
      cancelled = true;
    };
  }, []);

  // 2) Ante cualquier cambio del carrito se persiste el estado nuevo.
  useEffect(() => {
    if (!state.ready) return;
    cartStorage.save(state.cart);
  }, [state.cart, state.ready]);

  // 3) Los avisos se ocultan solos.
  useEffect(() => {
    if (!state.notice) return;
    const timer = window.setTimeout(() => dispatch({ type: "DISMISS_NOTICE" }), 3400);
    return () => window.clearTimeout(timer);
  }, [state.notice, state.noticeId]);

  const totals = useMemo(() => calculateCartTotals(state.cart), [state.cart]);

  const value = useMemo<CartContextValue>(
    () => ({
      cart: state.cart,
      totals,
      isReady: state.ready,
      notice: state.notice,
      noticeId: state.noticeId,
      isDrawerOpen,
      addProduct: (product, cantidad = 1) => dispatch({ type: "ADD", product, cantidad }),
      increase: (productId) => dispatch({ type: "INCREASE", productId }),
      decrease: (productId) => dispatch({ type: "DECREASE", productId }),
      setQuantity: (productId, cantidad) => dispatch({ type: "SET_QUANTITY", productId, cantidad }),
      remove: (productId) => dispatch({ type: "REMOVE", productId }),
      clear: () => dispatch({ type: "CLEAR" }),
      dismissNotice: () => dispatch({ type: "DISMISS_NOTICE" }),
      openDrawer: () => setDrawerOpen(true),
      closeDrawer: () => setDrawerOpen(false),
      quantityOf: (productId) => cartService.quantityOf(state.cart, productId),
      canAddMore: (product) => cartService.canIncrease(state.cart, product),
    }),
    [state.cart, state.notice, state.noticeId, state.ready, totals, isDrawerOpen],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

/** Hook de acceso al carrito. Falla de forma explícita si falta el provider. */
export function useCart(): CartContextValue {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart() debe usarse dentro de <CartProvider>.");
  }
  return context;
}

/** Azúcar sintáctico para componentes que solo necesitan una línea concreta. */
export function useCartLine(productId: string) {
  const { quantityOf, increase, decrease, setQuantity, remove } = useCart();
  return {
    cantidad: quantityOf(productId),
    increase: useCallback(() => increase(productId), [increase, productId]),
    decrease: useCallback(() => decrease(productId), [decrease, productId]),
    setQuantity: useCallback((cantidad: number) => setQuantity(productId, cantidad), [setQuantity, productId]),
    remove: useCallback(() => remove(productId), [remove, productId]),
  };
}
