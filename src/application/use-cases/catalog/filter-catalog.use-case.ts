/**
 * CAPA DE APLICACIÓN · Caso de uso "filtrar y ordenar el catálogo"
 *
 * Es la operación que se ejecuta en cada cambio de la barra de filtros para
 * que la grilla se actualice en tiempo real. La lógica real vive en el
 * dominio; aquí solo se coordina.
 */
import type { Product } from "@/domain/entities/product";
import { catalogService } from "@/domain/services/catalog.service";
import type { CatalogCriteria } from "@/domain/value-objects/catalog-criteria";

export function filterCatalog(products: Product[], criteria: CatalogCriteria): Product[] {
  return catalogService.apply(products, criteria);
}
