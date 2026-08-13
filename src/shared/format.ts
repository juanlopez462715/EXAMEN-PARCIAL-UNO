/**
 * Utilidades transversales de formato (sin lógica de negocio).
 */

const currencyFormatter = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

/** 1299.9 → "$1,299.90" */
export function formatCurrency(amount: number): string {
  return currencyFormatter.format(amount);
}

/** 1299.9 → "$1,300" (para etiquetas compactas como el slider de precio) */
export function formatCurrencyCompact(amount: number): string {
  return `$${Math.round(amount).toLocaleString("en-US")}`;
}

/** Une clases de Tailwind ignorando valores vacíos/condicionales. */
export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(" ");
}
