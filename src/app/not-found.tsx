import Link from "next/link";

import { buttonStyles } from "@/presentation/components/ui/button";
import { ArrowRightIcon, ChipIcon } from "@/presentation/components/ui/icons";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-xl flex-col items-center gap-5 px-4 py-28 text-center">
      <span className="grid h-16 w-16 place-items-center rounded-2xl border border-white/10 bg-ink-800 text-brand-400">
        <ChipIcon className="h-8 w-8" />
      </span>
      <div className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight text-mist-50">Página no encontrada</h1>
        <p className="text-sm text-mist-400">
          El enlace que seguiste no existe o el producto ya no está disponible.
        </p>
      </div>
      <Link href="/" className={buttonStyles("primary", "lg")}>
        Volver a la tienda
        <ArrowRightIcon className="h-4 w-4" />
      </Link>
    </div>
  );
}
