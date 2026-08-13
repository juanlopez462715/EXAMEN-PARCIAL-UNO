/**
 * CAPA DE DOMINIO · Puerto (interfaz) del repositorio de productos.
 *
 * El dominio declara QUÉ necesita; la capa de infraestructura decide CÓMO
 * se resuelve (archivo `db.ts`, una API REST, Firebase, etc.).
 * Gracias a esta inversión de dependencias podríamos cambiar la fuente de
 * datos sin tocar una sola línea de dominio, aplicación o UI.
 */
import type { Category, CategoryId } from "../entities/category";
import type { Product } from "../entities/product";

export interface ProductRepository {
  findAll(): Promise<Product[]>;
  findById(id: string): Promise<Product | null>;
  findManyByIds(ids: string[]): Promise<Product[]>;
  findByCategory(categoryId: CategoryId): Promise<Product[]>;
  listCategories(): Promise<Category[]>;
}
