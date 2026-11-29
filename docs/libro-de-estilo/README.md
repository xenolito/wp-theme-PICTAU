# Libro de estilo BALANZIA (fuente exportable)

| Ruta | Qué es |
| --- | --- |
| `libro-de-estilo-balanzia.md` | El documento completo en un Markdown, con las imágenes enlazadas y metadatos para Pandoc. |
| `tokens.json` | Los tokens: colores claro/oscuro, tipografía, espaciado, radios, sombras y bordes. |
| `src/components/*.html` | El HTML de ejemplo de cada componente (y de la portada). |
| `src/bundle.css` | Los estilos de esos ejemplos, construidos solo con los tokens. |
| `src/html.css` | La hoja de estilo de marca del HTML exportado: Outfit, crema, naranja, índice lateral y estilos de impresión. |
| `fonts/`, `logos/` | Outfit 400/700, pictauicons y el logotipo en SVG. |
| `img/` | Las imágenes del documento. Los `.png` se generan desde `src/`; los `header-*.jpg` son capturas reales del front. No se editan a mano. |
| `src/captures.json` | Qué páginas y qué cabeceras se capturan del front. |
| `scripts/build.mjs` | Genera `img/` a partir de todo lo anterior y, si se pide, exporta a Word y HTML. |

## Regenerar las imágenes

La primera vez:

```bash
cd docs/libro-de-estilo
npm install
```

El script usa tu Google Chrome instalado, así que no hace falta descargar navegadores. Si no hay Chrome, tira del Chromium que Playwright tenga ya en su caché.

Cada vez que cambies `tokens.json`, `src/bundle.css` o un ejemplo de `src/components/`:

```bash
npm run build        # genera img/*.png
npm run docs         # además exporta .docx y .html (requiere pandoc)
npm run pdf          # todo lo anterior + PDF A4 impreso por Chrome desde el HTML
npm run captures     # recaptura las cabeceras reales del front
```

`npm run captures` usa `https://balanzia.dev` (el sitio local). Para capturar otro entorno: `SITE_URL=https://balanzia.ai npm run captures`.

Para usar otro navegador: `CHROME_PATH=/ruta/al/navegador npm run build`.

## PDF

`npm run pdf` imprime el HTML exportado con tu Google Chrome (Playwright), así que el PDF sale con la misma tipografía, colores e imágenes que el HTML. No hace falta instalar nada más. Las reglas de impresión (A4, portada a sangre, índice en su propia página, un salto por sección, pie con número de página) están en `@media print` de `src/html.css`.

## Relación con las otras versiones

- `DESIGN.md` (raíz del tema): la versión para agentes. Es la fuente de verdad de las reglas.
- El artefacto "Balanzia — Libro de estilo" en Claude: la versión navegable, con ejemplos en vivo y modo claro/oscuro.

Si cambias un token o un componente, actualiza las tres versiones.
