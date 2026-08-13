"use client";

/**
 * CAPA DE PRESENTACIÓN · Barra de filtros
 *
 * Componente controlado: no guarda estado propio, solo dibuja el
 * `CatalogCriteria` que recibe y notifica los cambios hacia arriba. Cada
 * cambio dispara el caso de uso de filtrado, así que la grilla se actualiza
 * en tiempo real.
 */
import { ALL_CATEGORIES, type Category } from "@/domain/entities/category";
import { SORT_OPTIONS, type CatalogCriteria, type SortOption } from "@/domain/value-objects/catalog-criteria";
import { cn, formatCurrencyCompact } from "@/shared/format";
import { CheckIcon, CloseIcon, SearchIcon, SlidersIcon } from "@/presentation/components/ui/icons";
import { themeFor } from "./category-theme";

interface FilterBarProps {
  criteria: CatalogCriteria;
  categories: Category[];
  countByCategory: Record<string, number>;
  totalProducts: number;
  priceRange: { min: number; max: number };
  isFiltered: boolean;
  onChange: <K extends keyof CatalogCriteria>(key: K, value: CatalogCriteria[K]) => void;
  onReset: () => void;
}

export function FilterBar({
  criteria,
  categories,
  countByCategory,
  totalProducts,
  priceRange,
  isFiltered,
  onChange,
  onReset,
}: FilterBarProps) {
  const maxPriceValue = criteria.maxPrice ?? priceRange.max;

  return (
    <section
      aria-label="Filtros del catálogo"
      className="rounded-2xl border border-white/10 bg-ink-900/70 p-4 backdrop-blur-sm sm:p-5"
    >
      {/* Fila 1 · búsqueda + orden ------------------------------------ */}
      <div className="flex flex-col gap-3 md:flex-row">
        <div className="relative flex-1">
          <SearchIcon className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-mist-600" />
          <input
            type="search"
            value={criteria.search}
            onChange={(event) => onChange("search", event.target.value)}
            placeholder="Buscar por nombre, marca o especificación…"
            aria-label="Buscar productos"
            className="h-11 w-full rounded-xl border border-white/10 bg-ink-800/80 pl-10 pr-4 text-sm text-mist-50 placeholder:text-mist-600 transition-colors hover:border-white/20 focus:border-brand-400/60 focus:outline-none"
          />
        </div>

        <div className="relative md:w-64">
          <SlidersIcon className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-mist-600" />
          <select
            value={criteria.sort}
            onChange={(event) => onChange("sort", event.target.value as SortOption)}
            aria-label="Ordenar productos"
            className="h-11 w-full cursor-pointer appearance-none rounded-xl border border-white/10 bg-ink-800/80 pl-10 pr-4 text-sm font-medium text-mist-50 transition-colors hover:border-white/20 focus:border-brand-400/60 focus:outline-none"
          >
            {SORT_OPTIONS.map((option) => (
              <option key={option.value} value={option.value} className="bg-ink-800">
                {option.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Fila 2 · categorías ------------------------------------------ */}
      <div className="mt-4 flex gap-2 overflow-x-auto pb-1 scrollbar-none">
        <CategoryChip
          label="Todas"
          count={totalProducts}
          active={criteria.categoryId === ALL_CATEGORIES}
          activeClass="border-brand-400/50 bg-brand-400/15 text-brand-300"
          onClick={() => onChange("categoryId", ALL_CATEGORIES)}
        />
        {categories.map((category) => (
          <CategoryChip
            key={category.id}
            label={category.name}
            count={countByCategory[category.id] ?? 0}
            active={criteria.categoryId === category.id}
            activeClass={themeFor(category.id).chipActive}
            onClick={() => onChange("categoryId", category.id)}
          />
        ))}
      </div>

      {/* Fila 3 · precio + disponibilidad + limpiar -------------------- */}
      <div className="mt-4 flex flex-col gap-4 border-t border-white/8 pt-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex w-full items-center gap-3 sm:max-w-xs">
          <label htmlFor="max-price" className="shrink-0 text-xs font-medium text-mist-400">
            Precio máx.
          </label>
          <input
            id="max-price"
            type="range"
            min={priceRange.min}
            max={priceRange.max}
            step={10}
            value={maxPriceValue}
            onChange={(event) => {
              const value = Number(event.target.value);
              // Al llegar al tope se limpia el filtro (null = sin límite).
              onChange("maxPrice", value >= priceRange.max ? null : value);
            }}
            className="price-range w-full"
          />
          <output
            htmlFor="max-price"
            className="w-16 shrink-0 text-right font-mono text-xs font-semibold text-brand-300"
          >
            {formatCurrencyCompact(maxPriceValue)}
          </output>
        </div>

        <div className="flex items-center justify-between gap-4 sm:justify-end">
          <label className="inline-flex cursor-pointer select-none items-center gap-2 text-sm text-mist-200">
            <input
              type="checkbox"
              checked={criteria.onlyAvailable}
              onChange={(event) => onChange("onlyAvailable", event.target.checked)}
              className="peer sr-only"
            />
            <span className="grid h-5 w-5 place-items-center rounded-md border border-white/15 bg-ink-800 text-transparent transition-colors peer-checked:border-brand-400 peer-checked:bg-brand-400 peer-checked:text-ink-950">
              <CheckIcon className="h-3.5 w-3.5" strokeWidth={3} />
            </span>
            Solo disponibles
          </label>

          {isFiltered && (
            <button
              type="button"
              onClick={onReset}
              className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-semibold text-mist-400 transition-colors hover:bg-white/5 hover:text-mist-50"
            >
              <CloseIcon className="h-3.5 w-3.5" />
              Limpiar filtros
            </button>
          )}
        </div>
      </div>
    </section>
  );
}

function CategoryChip({
  label,
  count,
  active,
  activeClass,
  onClick,
}: {
  label: string;
  count: number;
  active: boolean;
  activeClass: string;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={cn(
        "inline-flex shrink-0 items-center gap-2 rounded-xl border px-3.5 py-2 text-sm font-medium transition-colors",
        active
          ? activeClass
          : "border-white/10 bg-ink-800/60 text-mist-400 hover:border-white/20 hover:text-mist-200",
      )}
    >
      {label}
      <span
        className={cn(
          "rounded-md px-1.5 py-0.5 font-mono text-[10px] leading-none",
          active ? "bg-black/25" : "bg-white/5",
        )}
      >
        {count}
      </span>
    </button>
  );
}
