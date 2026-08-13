"use client";

/**
 * CAPA DE PRESENTACIÓN · Botón "Agregar al carrito" de la tarjeta
 *
 * Si el producto todavía no está en el carrito muestra el botón; en cuanto
 * entra, se transforma en el control + / − para que se vea que la línea NO se
 * duplica: lo que cambia es la propiedad `cantidad`.
 */
import { isAvailable, type Product } from "@/domain/entities/product";
import { useCart } from "@/presentation/context/cart-context";
import { Button } from "@/presentation/components/ui/button";
import { CartIcon } from "@/presentation/components/ui/icons";
import { QuantityStepper } from "@/presentation/components/ui/quantity-stepper";

export function AddToCartControl({ product }: { product: Product }) {
  const { addProduct, quantityOf, canAddMore, increase, decrease } = useCart();
  const cantidad = quantityOf(product.id);

  if (!isAvailable(product)) {
    return (
      <Button variant="secondary" size="md" fullWidth disabled>
        Agotado
      </Button>
    );
  }

  if (cantidad === 0) {
    return (
      <Button size="md" fullWidth onClick={() => addProduct(product)}>
        <CartIcon className="h-4 w-4" />
        Agregar al carrito
      </Button>
    );
  }

  return (
    <div className="flex h-11 items-center justify-between gap-2 rounded-xl border border-brand-400/30 bg-brand-400/10 pl-3">
      <span className="text-xs font-semibold text-brand-300">En el carrito</span>
      <QuantityStepper
        size="sm"
        cantidad={cantidad}
        onIncrease={() => increase(product.id)}
        onDecrease={() => decrease(product.id)}
        canIncrease={canAddMore(product)}
        removeOnZero
        label={`Cantidad de ${product.name}`}
      />
    </div>
  );
}
