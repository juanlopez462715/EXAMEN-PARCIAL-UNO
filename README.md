# ByteMarket · Tienda de hardware y componentes de computadora

Frontend de una tienda de hardware construido con **Next.js 16 (App Router) + React 19 + TypeScript + Tailwind CSS v4**, aplicando una **arquitectura en capas** limpia.

> Examen Parcial I · Desarrollo Web · Octavo Semestre

---

## Cómo ejecutarlo

```bash
npm install
npm run dev
```

Abrir <http://localhost:3000>.

| Comando | Descripción |
| --- | --- |
| `npm run dev` | Servidor de desarrollo |
| `npm run build` | Compilación de producción |
| `npm start` | Sirve la compilación de producción |
| `npm run lint` | ESLint |
| `node scripts/generate-artwork.mjs` | Regenera las ilustraciones SVG de `public/products` |

---

## Arquitectura en capas

La dependencia siempre apunta **hacia adentro**: la UI conoce a la aplicación, la aplicación conoce al dominio, y el dominio **no conoce a nadie**. La infraestructura solo implementa interfaces que declara el dominio.

```
Presentación  →  Aplicación  →  Dominio  ←  Infraestructura
  (React)        (casos de uso)   (reglas)     (db.ts, storage)
```

| Capa | Carpeta | Responsabilidad | Depende de |
| --- | --- | --- | --- |
| **Dominio** | `src/domain` | Entidades y reglas de negocio puras (carrito, filtrado, stock). Sin React ni Next. | — |
| **Aplicación** | `src/application` | Casos de uso que orquestan el dominio y los puertos. Define DTOs. | Dominio |
| **Infraestructura** | `src/infrastructure` | Base de datos simulada (`db.ts`), repositorio, `localStorage`, contenedor de dependencias. | Dominio / Aplicación |
| **Presentación** | `src/presentation` + `src/app` | Componentes React, estado global y rutas de Next.js. | Aplicación |

### Inversión de dependencias

El dominio declara el puerto `ProductRepository` (**qué** necesita) y la infraestructura entrega `InMemoryProductRepository` (**cómo** se resuelve). Cambiar la fuente de datos de `db.ts` a la Fake Store API o a una base real solo implica escribir otro repositorio y cambiar una línea en `src/infrastructure/container.ts` — sin tocar dominio, casos de uso ni componentes.

---

## Estructura del proyecto

```
bytemarket/
├── public/
│   └── products/                     # 15 ilustraciones SVG generadas localmente
├── scripts/
│   └── generate-artwork.mjs          # Generador de las ilustraciones
└── src/
    ├── app/                          # ── PRESENTACIÓN (routing de Next.js)
    │   ├── layout.tsx                #    Layout raíz: provider, header, drawer, footer
    │   ├── page.tsx                  #    Home / catálogo (Server Component)
    │   ├── carrito/page.tsx          #    Ruta del carrito
    │   ├── not-found.tsx
    │   └── globals.css               #    Design tokens (Tailwind v4)
    │
    ├── domain/                       # ── DOMINIO (reglas puras)
    │   ├── entities/
    │   │   ├── product.ts
    │   │   ├── category.ts
    │   │   └── cart.ts
    │   ├── value-objects/
    │   │   └── catalog-criteria.ts   #    Estado inmutable de los filtros
    │   ├── repositories/
    │   │   └── product.repository.ts #    PUERTO (interfaz)
    │   └── services/
    │       ├── cart.service.ts       #    Agregar, cantidades, stock, totales
    │       └── catalog.service.ts    #    Búsqueda, filtrado y ordenamiento
    │
    ├── application/                  # ── APLICACIÓN (casos de uso)
    │   ├── dto/
    │   │   ├── cart-action-result.dto.ts
    │   │   └── catalog-snapshot.dto.ts
    │   ├── ports/
    │   │   └── cart-storage.port.ts
    │   └── use-cases/
    │       ├── catalog/
    │       │   ├── get-catalog.use-case.ts
    │       │   └── filter-catalog.use-case.ts
    │       └── cart/
    │           ├── add-to-cart.use-case.ts
    │           ├── change-item-quantity.use-case.ts
    │           ├── remove-from-cart.use-case.ts
    │           ├── clear-cart.use-case.ts
    │           ├── restore-cart.use-case.ts
    │           └── calculate-cart-totals.use-case.ts
    │
    ├── infrastructure/               # ── INFRAESTRUCTURA
    │   ├── db/db.ts                  #    Base de datos simulada (24 productos)
    │   ├── repositories/in-memory-product.repository.ts
    │   ├── storage/local-cart.storage.ts
    │   └── container.ts              #    Inyección de dependencias
    │
    ├── presentation/                 # ── PRESENTACIÓN (UI)
    │   ├── context/cart-context.tsx  #    Estado global con useReducer
    │   ├── hooks/use-catalog-filters.ts
    │   └── components/
    │       ├── layout/               #    site-header, site-footer, cart-button
    │       ├── marketing/            #    hero
    │       ├── catalog/              #    catalog-view, filter-bar, product-grid,
    │       │                         #    product-card, add-to-cart-control…
    │       ├── cart/                 #    cart-drawer, cart-line-item,
    │       │                         #    cart-summary, cart-page-view
    │       └── ui/                   #    button, badge, quantity-stepper, icons…
    │
    └── shared/format.ts              # Utilidades transversales
```

---

## Funcionalidades

### Catálogo dinámico

24 productos en 6 categorías (tarjetas gráficas, procesadores, monitores, periféricos, almacenamiento y memoria RAM). Cada tarjeta muestra los datos obligatorios: **imagen, nombre, descripción breve + especificaciones y precio**, más marca, calificación, descuento y aviso de stock bajo.

Las imágenes son SVG generados localmente en `public/products`, así que el catálogo **nunca depende de un CDN externo** y carga siempre.

### Sistema de filtros en tiempo real

Todos actúan sobre el mismo `CatalogCriteria` y se recalculan con `useMemo`, sin recargar la página:

- **Categoría** — chips con contador por categoría.
- **Orden por precio** — mayor a menor / menor a mayor, además de relevancia, nombre y mejor valorados.
- **Búsqueda** por nombre, marca, SKU o especificación (ignora acentos y mayúsculas).
- **Precio máximo** con slider.
- **Solo disponibles**, para ocultar los agotados.
- **Limpiar filtros** y contador "X de 24 productos".

### Gestión del carrito

- Botón **Agregar al carrito** en cada tarjeta.
- Si el producto ya existe **no se duplica la línea**: se incrementa su propiedad `cantidad` (`cartService.addProduct`).
- Edición de cantidades con **+ / −** desde la tarjeta, el drawer y la ruta `/carrito`.
- El producto **se elimina automáticamente al llegar a 0** y también con el botón de basurero.
- La cantidad nunca supera el **stock** disponible.
- **Total a pagar dinámico**: `CartTotals` es un valor derivado que se recalcula en cada mutación, por lo que es imposible que quede desincronizado. Incluye envío gratis a partir de $500 con barra de progreso.
- El carrito **persiste en `localStorage`** (solo ids y cantidades) y se rehidrata contra el repositorio al recargar, de modo que los precios siempre estén al día.
- Dos formas de verlo: **drawer lateral** (desde cualquier ruta) y la **página `/carrito`** con resumen y confirmación de compra.

### Diseño responsivo

Grilla de 1 columna en móvil → 2 en tablet → 3 en laptop → 4 en escritorio. Barra de filtros apilada en móvil con chips deslizables, drawer a pantalla completa en móvil y resumen fijo (`sticky`) en escritorio. Sin desbordamientos horizontales.

---

## Decisiones técnicas

- **Server Components por defecto.** `app/page.tsx` resuelve el catálogo en el servidor y solo envía al cliente los componentes que necesitan interactividad, reduciendo el JavaScript entregado.
- **Estado global con `useReducer` + Context**, sin librerías externas. El reducer no contiene reglas de negocio: cada acción delega en un caso de uso.
- **Cero dependencias de UI.** Iconos, botones, chips y controles son propios.
- **Accesibilidad**: roles y `aria-label` en drawer y controles, `aria-live` en el total, cierre con `Escape`, foco visible y respeto a `prefers-reduced-motion`.
