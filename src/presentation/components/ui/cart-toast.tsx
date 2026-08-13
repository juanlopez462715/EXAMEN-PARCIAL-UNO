"use client";

/**
 * CAPA DE PRESENTACIÓN · Aviso flotante
 *
 * Muestra el `Notice` que devuelven los casos de uso del carrito, de modo que
 * los mensajes (stock agotado, cantidad actualizada, producto eliminado…)
 * se definen en la capa de aplicación y la UI solo los pinta.
 */
import { useCart } from "@/presentation/context/cart-context";
import { AlertIcon, CartIcon, CheckIcon, CloseIcon, InfoIcon } from "./icons";
import { cn } from "@/shared/format";

const TONE_STYLES = {
  success: { ring: "border-lime-accent/30", icon: "text-lime-accent", Icon: CheckIcon },
  info: { ring: "border-brand-400/30", icon: "text-brand-300", Icon: InfoIcon },
  warning: { ring: "border-amber-accent/35", icon: "text-amber-accent", Icon: AlertIcon },
} as const;

export function CartToast() {
  const { notice, noticeId, dismissNotice, openDrawer } = useCart();

  if (!notice) return null;

  const { ring, icon, Icon } = TONE_STYLES[notice.tone];

  return (
    <div
      role="status"
      aria-live="polite"
      className="pointer-events-none fixed inset-x-0 bottom-4 z-[60] flex justify-center px-4 sm:inset-x-auto sm:bottom-6 sm:right-6 sm:justify-end sm:px-0"
    >
      <div
        key={noticeId}
        className={cn(
          "animate-toast-in pointer-events-auto flex w-full max-w-sm items-center gap-3 rounded-xl border bg-ink-850/95 p-3 shadow-2xl backdrop-blur-md",
          ring,
        )}
      >
        <span className={cn("grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-white/5", icon)}>
          <Icon className="h-4 w-4" strokeWidth={2.2} />
        </span>

        <p className="min-w-0 flex-1 text-sm leading-snug text-mist-200">{notice.message}</p>

        <button
          type="button"
          onClick={() => {
            dismissNotice();
            openDrawer();
          }}
          className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-white/10 px-2.5 py-1.5 text-xs font-semibold text-mist-50 transition-colors hover:bg-white/10"
        >
          <CartIcon className="h-3.5 w-3.5" />
          Ver
        </button>

        <button
          type="button"
          onClick={dismissNotice}
          aria-label="Cerrar aviso"
          className="grid h-7 w-7 shrink-0 place-items-center rounded-lg text-mist-600 transition-colors hover:bg-white/5 hover:text-mist-200"
        >
          <CloseIcon className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
