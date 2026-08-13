/**
 * CAPA DE PRESENTACIÓN · Grilla responsiva del catálogo
 *
 * 1 columna en móvil · 2 en tablet · 3 en laptop · 4 en escritorio.
 */
import type { Category } from "@/domain/entities/category";
import type { Product } from "@/domain/entities/product";
import { ProductCard } from "./product-card";

interface ProductGridProps {
  products: Product[];
  categories: Category[];
}

export function ProductGrid({ products, categories }: ProductGridProps) {
  const categoryNames = new Map(categories.map((category) => [category.id, category.name]));

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3 xl:grid-cols-4">
      {products.map((product, index) => (
        <ProductCard
          key={product.id}
          product={product}
          categoryName={categoryNames.get(product.categoryId) ?? "Componentes"}
          priority={index < 4}
        />
      ))}
    </div>
  );
}
