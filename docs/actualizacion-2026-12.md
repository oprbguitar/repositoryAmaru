# Actualización de tecnologías y aligeramiento (2026-12-23)

## Qué se hizo

- **Dependencias al día:** React 19.3, Vite 8.4, TypeScript 7.1, Vitest 5, Wrangler 4.177, Biome 2.6, TanStack Query 5.108, Zod 4.6 y el resto de `package.json`.
- **Librerías de ingesta** (`exceljs`, `pdfjs-dist`, `mammoth`, `cheerio`, `csv-parse`, `file-type`) movidas a `devDependencies`: solo las usan los scripts locales, nunca la web ni el Worker.

## Por qué pesa menos

| Cambio | Efecto |
| --- | --- |
| MapLibre se descarga solo al dibujar un mapa (`GlobalMapPage.tsx`) | Antes se precargaban ~275 kB gzip a cada visitante |
| Tailwind solo escanea `src/` (`global.css`) | CSS principal de 232 a ~194 kB; antes leía también las maquetas de `design/` |
| React, router y Query en el chunk `framework` (`vite.config.ts`) | Sigue en caché mientras no cambien las dependencias |
| `public/_headers`: `/assets/*` con caché inmutable de un año | Antes `max-age=0`: cada visita revalidaba todos los archivos |
| IBM Plex Mono solo con `latin` y `latin-ext` | Menos reglas `@font-face` y menos archivos publicados |

## Versiones retenidas a propósito

- **`maplibre-gl` 5.x:** la 6 separa el worker y sube el mapa de ~275 a ~414 kB gzip.
- **`@cloudflare/vite-plugin` 1.x:** la 2 ya no lee `wrangler.jsonc`; exige migrar a `cloudflare.config.ts` y cambia el despliegue. Conviene hacerlo por separado.
- **`@types/node` 24:** acompaña a Node 24, la versión declarada en `engines`.

## Fallos corregidos

- Entre 901 y 1024 px el panel contextual tapaba el contenido (el módulo quedaba en 24 px de alto). Ahora módulo y panel se reparten la altura y cada uno tiene su scroll.
- `GET /api/github/rankings` devolvía 404 porque el router de GitHub respondía antes que el de módulos.

## Uso

El desarrollo y el despliegue no cambian: ver [despliegue-produccion.md](despliegue-produccion.md).
