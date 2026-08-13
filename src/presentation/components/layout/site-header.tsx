/**
 * CAPA DE PRESENTACIÓN · Cabecera del sitio (Server Component)
 */
import Link from "next/link";

import { FREE_SHIPPING_THRESHOLD } from "@/domain/services/cart.service";
import { formatCurrencyCompact } from "@/shared/format";
import { CartButton } from "./cart-button";
import { ChipIcon, TruckIcon } from "@/presentation/components/ui/icons";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-30 border-b border-white/10 bg-ink-950/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center gap-4 px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex shrink-0 items-center gap-2.5">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-brand-400 to-grape-500 text-ink-950">
            <ChipIcon className="h-5 w-5" strokeWidth={2} />
          </span>
          <span className="text-lg font-bold tracking-tight text-mist-50">
            Byte<span className="text-brand-400">Market</span>
          </span>
        </Link>

        <nav className="ml-auto hidden items-center gap-1 md:flex">
          <HeaderLink href="/#catalogo">Catálogo</HeaderLink>
          <HeaderLink href="/carrito">Carrito</HeaderLink>
        </nav>

        <span className="ml-auto hidden items-center gap-1.5 rounded-lg border border-lime-accent/25 bg-lime-accent/10 px-2.5 py-1.5 text-xs font-medium text-lime-accent lg:inline-flex">
          <TruckIcon className="h-3.5 w-3.5" />
          Envío gratis desde {formatCurrencyCompact(FREE_SHIPPING_THRESHOLD)}
        </span>

        <div className="ml-auto md:ml-2">
          <CartButton />
        </div>
      </div>
    </header>
  );
}

function HeaderLink({ href, children }: { href: string; children: string }) {
  return (
    <Link
      href={href}
      className="rounded-lg px-3 py-2 text-sm font-medium text-mist-400 transition-colors hover:bg-white/5 hover:text-mist-50"
    >
      {children}
    </Link>
  );
}
