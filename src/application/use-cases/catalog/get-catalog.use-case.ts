/**
 * CAPA DE APLICACIÓN · Caso de uso "obtener el catálogo"
 *
 * Orquesta el repositorio (infraestructura) y el servicio de dominio para
 * entregar a la UI un único objeto listo para renderizar.
 * Recibe el repositorio por parámetro (inyección de dependencias), por lo que
 * es trivial ejecutarlo en un test con un repositorio falso.
 */
import type { CatalogSnapshot } from "@/application/dto/catalog-snapshot.dto";
import type { ProductRepository } from "@/domain/repositories/product.repository";
import { catalogService } from "@/domain/services/catalog.service";

export async function getCatalog(repository: ProductRepository): Promise<CatalogSnapshot> {
  const [products, categories] = await Promise.all([repository.findAll(), repository.listCategories()]);

  return {
    products,
    categories,
    priceRange: catalogService.priceRange(products),
    countByCategory: catalogService.countByCategory(products),
  };
}
