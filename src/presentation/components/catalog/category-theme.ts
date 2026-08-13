/**
 * CAPA DE PRESENTACIÓN · Tema visual por categoría
 *
 * El color es una decisión estética, así que NO vive en la entidad `Product`
 * del dominio: se deriva aquí, en la capa de UI, a partir del `categoryId`.
 */
import type { CategoryId } from "@/domain/entities/category";

export interface CategoryTheme {
  /** Color de acento en hexadecimal (se usa en gradientes inline). */
  accent: string;
  /** Clases para la píldora de categoría dentro de la tarjeta. */
  pill: string;
  /** Clases del chip seleccionado en la barra de filtros. */
  chipActive: string;
}

export const CATEGORY_THEME: Record<CategoryId, CategoryTheme> = {
  "tarjetas-graficas": {
    accent: "#3ee0ff",
    pill: "bg-[#3ee0ff]/12 text-[#7ceaff] border-[#3ee0ff]/25",
    chipActive: "border-[#3ee0ff]/50 bg-[#3ee0ff]/15 text-[#9df0ff]",
  },
  procesadores: {
    accent: "#8b7dff",
    pill: "bg-[#8b7dff]/12 text-[#b9b0ff] border-[#8b7dff]/25",
    chipActive: "border-[#8b7dff]/50 bg-[#8b7dff]/15 text-[#c7c0ff]",
  },
  monitores: {
    accent: "#5aa9ff",
    pill: "bg-[#5aa9ff]/12 text-[#a3ccff] border-[#5aa9ff]/25",
    chipActive: "border-[#5aa9ff]/50 bg-[#5aa9ff]/15 text-[#b7d8ff]",
  },
  perifericos: {
    accent: "#4ade9b",
    pill: "bg-[#4ade9b]/12 text-[#8ff0c2] border-[#4ade9b]/25",
    chipActive: "border-[#4ade9b]/50 bg-[#4ade9b]/15 text-[#a7f3d0]",
  },
  almacenamiento: {
    accent: "#f5b74e",
    pill: "bg-[#f5b74e]/12 text-[#ffd68f] border-[#f5b74e]/25",
    chipActive: "border-[#f5b74e]/50 bg-[#f5b74e]/15 text-[#ffe1a8]",
  },
  "memoria-ram": {
    accent: "#ff7a9c",
    pill: "bg-[#ff7a9c]/12 text-[#ffb3c6] border-[#ff7a9c]/25",
    chipActive: "border-[#ff7a9c]/50 bg-[#ff7a9c]/15 text-[#ffc6d6]",
  },
};

export function themeFor(categoryId: CategoryId): CategoryTheme {
  return CATEGORY_THEME[categoryId];
}
