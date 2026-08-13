/**
 * CAPA DE PRESENTACIÓN · Pie de página (Server Component)
 */
import Link from "next/link";

import { ChipIcon, PackageIcon, ShieldIcon, TruckIcon } from "@/presentation/components/ui/icons";

const GARANTIAS = [
  { Icon: TruckIcon, title: "Envío a todo el país", text: "Entregas de 24 a 72 horas hábiles." },
  { Icon: ShieldIcon, title: "Garantía directa", text: "12 a 36 meses según el fabricante." },
  { Icon: PackageIcon, title: "Producto original", text: "Distribuidores autorizados." },
];

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-white/10 bg-ink-950/60">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid gap-4 sm:grid-cols-3">
          {GARANTIAS.map(({ Icon, title, text }) => (
            <div key={title} className="flex items-start gap-3 rounded-xl border border-white/10 bg-ink-900/50 p-4">
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-brand-400/10 text-brand-300">
                <Icon className="h-4.5 w-4.5" />
              </span>
              <div>
                <p className="text-sm font-semibold text-mist-50">{title}</p>
                <p className="text-xs text-mist-400">{text}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 sm:flex-row">
          <Link href="/" className="flex items-center gap-2 text-sm font-bold text-mist-50">
            <ChipIcon className="h-4.5 w-4.5 text-brand-400" />
            Byte<span className="-ml-1 text-brand-400">Market</span>
          </Link>

          <p className="text-center text-xs text-mist-600 sm:text-right">
            Proyecto académico · Examen Parcial I de Desarrollo Web · Next.js + React + TypeScript
          </p>
        </div>
      </div>
    </footer>
  );
}
