/**
 * CAPA DE INFRAESTRUCTURA · Implementación del puerto `ProductRepository`
 *
 * Resuelve las consultas contra la base de datos simulada (`db.ts`).
 * Los métodos son asíncronos a propósito: si mañana la fuente pasa a ser una
 * API HTTP, basta con crear `HttpProductRepository` y cambiar el contenedor,
 * sin tocar ni el dominio, ni los casos de uso, ni los componentes.
 */
import type { Category, CategoryId } from "@/domain/entities/category";
import type { Product } from "@/domain/entities/product";
import type { ProductRepository } from "@/domain/repositories/product.repository";
import { CATEGORIES_DB, PRODUCTS_DB } from "../db/db";

export class InMemoryProductRepository implements ProductRepository {
  constructor(
    private readonly products: Product[] = PRODUCTS_DB,
    private readonly categories: Category[] = CATEGORIES_DB,
  ) {}

  async findAll(): Promise<Product[]> {
    // Se devuelve una copia para que ninguna capa superior mute la "base de datos".
    return this.products.map((product) => ({ ...product }));
  }

  async findById(id: string): Promise<Product | null> {
    const found = this.products.find((product) => product.id === id);
    return found ? { ...found } : null;
  }

  async findManyByIds(ids: string[]): Promise<Product[]> {
    const wanted = new Set(ids);
    return this.products.filter((product) => wanted.has(product.id)).map((product) => ({ ...product }));
  }

  async findByCategory(categoryId: CategoryId): Promise<Product[]> {
    return this.products
      .filter((product) => product.categoryId === categoryId)
      .map((product) => ({ ...product }));
  }

  async listCategories(): Promise<Category[]> {
    return this.categories.map((category) => ({ ...category }));
  }
}
