/**
 * CAPA DE PRESENTACIÓN (routing) · Ruta /carrito
 */
import type { Metadata } from "next";

import { CartPageView } from "@/presentation/components/cart/cart-page-view";

export const metadata: Metadata = {
  title: "Carrito de compras",
  description: "Revisa, edita las cantidades y confirma tu pedido en ByteMarket.",
};

export default function CarritoPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <header className="mb-6">
        <h1 className="text-3xl font-bold tracking-tight text-mist-50 sm:text-4xl">
          Carrito de compras
        </h1>
        <p className="mt-1.5 text-sm text-mist-400">
          Edita las cantidades con los botones + / − o elimina productos con el basurero. El total
          se actualiza al instante.
        </p>
      </header>

      <CartPageView />
    </div>
  );
}
