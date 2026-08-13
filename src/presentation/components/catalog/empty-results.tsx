/**
 * CAPA DE PRESENTACIÓN · Estado vacío cuando ningún producto coincide.
 */
import { Button } from "@/presentation/components/ui/button";
import { PackageIcon, SearchIcon } from "@/presentation/components/ui/icons";

export function EmptyResults({ onReset }: { onReset: () => void }) {
  return (
    <div className="flex flex-col items-center gap-4 rounded-2xl border border-dashed border-white/12 bg-ink-900/50 px-6 py-14 text-center">
      <div className="relative grid h-16 w-16 place-items-center rounded-2xl border border-white/10 bg-ink-800">
        <PackageIcon className="h-7 w-7 text-mist-600" />
        <SearchIcon className="absolute -bottom-1.5 -right-1.5 h-6 w-6 rounded-full bg-ink-900 p-1 text-brand-400" />
      </div>
      <div className="space-y-1">
        <h3 className="text-lg font-semibold text-mist-50">Sin resultados para estos filtros</h3>
        <p className="mx-auto max-w-md text-sm text-mist-400">
          Prueba con otra categoría, sube el límite de precio o revisa la búsqueda escrita.
        </p>
      </div>
      <Button variant="outline" onClick={onReset}>
        Limpiar filtros
      </Button>
    </div>
  );
}
