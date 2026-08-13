/**
 * CAPA DE PRESENTACIÓN (routing) · Layout raíz
 *
 * Monta una sola vez el provider del carrito, el drawer y los avisos, de
 * forma que el estado se conserva al navegar entre rutas.
 */
import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";

import { CartProvider } from "@/presentation/context/cart-context";
import { CartDrawer } from "@/presentation/components/cart/cart-drawer";
import { SiteFooter } from "@/presentation/components/layout/site-footer";
import { SiteHeader } from "@/presentation/components/layout/site-header";
import { CartToast } from "@/presentation/components/ui/cart-toast";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  title: {
    default: "ByteMarket · Hardware y componentes de computadora",
    template: "%s · ByteMarket",
  },
  description:
    "Tienda en línea de tarjetas gráficas, procesadores, monitores, periféricos, almacenamiento y memoria RAM.",
};

export const viewport: Viewport = {
  themeColor: "#06070a",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es" className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
      <body className="flex min-h-dvh flex-col font-sans">
        <CartProvider>
          <SiteHeader />
          <main className="flex-1">{children}</main>
          <SiteFooter />

          {/* Carrito lateral y avisos, disponibles en todas las rutas */}
          <CartDrawer />
          <CartToast />
        </CartProvider>
      </body>
    </html>
  );
}
