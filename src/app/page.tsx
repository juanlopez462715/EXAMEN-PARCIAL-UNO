/**
 * CAPA DE PRESENTACIÓN (routing) · Página principal
 *
 * Server Component: pide el catálogo al caso de uso (que a su vez usa el
 * repositorio) y entrega el resultado ya listo al Client Component que
 * maneja los filtros. Así el HTML inicial llega con todos los productos
 * renderizados y el JavaScript del cliente se limita a la interactividad.
 */
import { getCatalog } from "@/application/use-cases/catalog/get-catalog.use-case";
import { productRepository } from "@/infrastructure/container";
import { CatalogView } from "@/presentation/components/catalog/catalog-view";
import { Hero } from "@/presentation/components/marketing/hero";

export default async function HomePage() {
  const snapshot = await getCatalog(productRepository);

  return (
    <>
      <Hero totalProducts={snapshot.products.length} categories={snapshot.categories} />

      <div className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
        <CatalogView snapshot={snapshot} />
      </div>
    </>
  );
}
