/**
 * CAPA DE PRESENTACIÓN · Encabezado del catálogo con el contador de resultados.
 */
import { Badge } from "@/presentation/components/ui/badge";

interface CatalogHeaderProps {
  visible: number;
  total: number;
  isFiltered: boolean;
}

export function CatalogHeader({ visible, total, isFiltered }: CatalogHeaderProps) {
  return (
    <header className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <h2 className="text-2xl font-bold tracking-tight text-mist-50 sm:text-3xl">
          Catálogo de componentes
        </h2>
        <p className="mt-1 text-sm text-mist-400">
          Hardware seleccionado para armar, mejorar o reparar tu equipo.
        </p>
      </div>

      <div className="flex items-center gap-2">
        <Badge tone={isFiltered ? "brand" : "neutral"}>
          {isFiltered ? `${visible} de ${total} productos` : `${total} productos`}
        </Badge>
        {isFiltered && <Badge tone="success">Filtros activos</Badge>}
      </div>
    </header>
  );
}
