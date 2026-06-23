# Casa Ruffini 🏠🥟🍕

Sitio "link-in-bio" para Casa Ruffini — empanadas y pizzas hechas en casa.
Una landing simple y rápida (estilo Linktree) con espacio para crecer.

Hecho con **Next.js (App Router) + TypeScript + Tailwind CSS v4**.

## Desarrollo

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # build de producción
npm run start    # sirve el build
npm run lint
```

## Estructura

```
app/
  layout.tsx            Layout raíz, fuentes y metadata/SEO
  page.tsx              Home (link-in-bio)
  menu/page.tsx         Página de menú (scaffold + horarios)
  globals.css           Tema de marca (colores, fondo, fuente)
  lib/site.ts           ⭐ Configuración central del sitio
  components/
    Hero.tsx            Logo + nombre + tagline
    LinkButton.tsx      Botón de enlace reutilizable
    SocialRow.tsx       Íconos de redes
    icons.tsx           Íconos SVG inline
public/brand/           Logos (mascota + escudo) en PNG/WebP
```

## Cómo editar el contenido

Casi todo se controla desde **`app/lib/site.ts`**:

- **Enlaces del home** → array `links`. Cada enlace tiene `label`, `href`,
  `icon`, y opcionalmente `description`, `highlight` (estilo destacado) y
  `enabled: false` para ocultarlo sin borrarlo.
- **Redes** → array `socials`.
- **Contacto y horarios** → `contact` y `hours`.

Antes de publicar, reemplazá los placeholders:

- `wa.me/5490000000000` → número real de WhatsApp.
- Enlaces con `href: "#"` (Pedí online, Cómo llegar) → URLs reales.
- `contact.address` y `contact.phone`.

## Marca

Colores y tipografía viven en `app/globals.css` (tema de Tailwind v4 vía
`@theme`). La paleta (cremas, marrones de corteza, slate del wordmark) se
tomó del arte original.

## Espacio para futuras implementaciones

- **Menú real**: completá `categories` en `app/menu/page.tsx` (o conectalo a
  un CMS). La estructura ya está lista.
- **Pedidos online**: enlace ya contemplado en `links` (PedidosYa/Rappi/etc.).
- **Badge "abierto ahora"**: `site.hours` ya está disponible para calcularlo.

## Deploy en Vercel

El proyecto es un Next.js estándar (zero-config): Vercel lo detecta solo.

1. Importá el repo en [vercel.com/new](https://vercel.com/new).
2. Sin tocar nada, Vercel usa `npm run build` y Node 22 (fijado en
   `package.json` → `engines` y `.nvmrc`).
3. Las URLs de Open Graph / canónicas se resuelven automáticamente con las
   variables `VERCEL_*` que Vercel inyecta (ver `app/lib/site-url.ts`), tanto
   en *preview* como en producción — no hace falta configurar nada.
4. Cuando conectes el dominio propio, agregá la variable de entorno:

   ```bash
   NEXT_PUBLIC_SITE_URL=https://casaruffini.com
   ```

> No usamos `output: "export"` a propósito: así quedan disponibles las API
> routes, ISR y la optimización de imágenes de Vercel para el futuro.
