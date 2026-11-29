---
title: "BALANZIA — Libro de estilo"
subtitle: "Línea de diseño y guía de implementación de la web"
lang: es-ES
date: 2026-11-29
---

![Portada: paleta y forma de la marca](img/component-Cover.png){width=100%}

Libro de estilo de la web de BALANZIA, la plataforma que genera informes financieros profesionales. Está escrito para los equipos de diseño y desarrollo que crean o mantienen páginas, landings y piezas digitales de la marca.

> **Fuente.** Lo he extraído del tema WordPress `pictau` 7.21.0 (CSS fuente en `tailwind/custom/components/`) y lo he contrastado con los estilos computados de la web publicada (noviembre de 2026). Los valores son los reales del código. Donde el código y la web no coinciden, manda lo que se ve, y lo indico.

## Principios

1. **Claridad antes que adorno.** El producto son informes que explican una empresa, y la web habla igual: titulares grandes, frases cortas y mucho espacio.
2. **Un acento, bien usado.** El naranja es la marca. Va en la idea clave del titular, en el botón y en el eyebrow, y casi en nada más.
3. **Ritmo por bloques.** Las páginas se componen alternando secciones crema, blancas, oscuras y, de forma puntual, naranjas. El contraste entre bloques sustituye a las sombras.
4. **Geometría recta.** Sin radios en botones, cards ni secciones. El logotipo, de trazo fino y continuo, aporta la parte orgánica.

## Logotipo

Wordmark `BALANZIA` en trazo monolínea con terminaciones redondeadas. Hay tres versiones en la carpeta `logos/`:

![Logotipo en sus tres versiones: naranja sobre crema, gris sobre blanco y blanco sobre oscuro](img/logotipos.png){width=100%}


| Versión | Uso |
| --- | --- |
| Naranja `#ff6f00` | Principal, sobre blanco o crema (cabecera) |
| Blanco | Sobre fondos oscuros, imagen o naranja (footer, hero) |
| Gris `#343434` | Documentos monocromos y cuando el naranja ya está muy presente |

- Ancho en cabecera: 190px en desktop y 160px en móvil. En el footer, el doble.
- Deja alrededor un margen libre igual, como mínimo, a la altura del logotipo.
- No lo deformes, no le pongas sombra ni lo pintes en degradado.

## Color

![Paleta de color en tema claro y oscuro](img/tokens-colores.png){width=100%}

El sistema tiene **dos temas** (claro y oscuro) que se aplican **por sección**, no a toda la página. Cada token de **Colores** tiene un valor para cada tema.

**Marca**
- `primary` `#ff6f00`: naranja BALANZIA. Botones, `<em>` en titulares, eyebrows, links, foco de formularios, iconos y bloques de llamada.
- `navy` `#315d9e`: secundario. Aparece en el vídeo y en las capturas de dashboards, y casi nunca en la interfaz.

**Neutros**: cálidos y nunca negro puro.
- `surface` crema `#f7f5f0` en claro y `#252525` en oscuro.
- `surface-alt` blanco para respirar entre cremas; en oscuro, blanco al 9% para las cards.
- `ink` `#343434` para títulos y texto; en oscuro, blanco.
- `highlight` `#100f0f` para el hover de botón en tema claro.

**Proporción orientativa por página:** ~60% neutros claros, ~30% oscuro, ~10% naranja. Los dashboards azules de las capturas de producto ya aportan color: no añadas más tonos.

### Accesibilidad del color (pendiente)

He revisado los pares de contraste que usa hoy la web (WCAG 2.2). Lo documento tal cual y lo marco como pendiente de decisión:

| Par | Contraste | Estado |
| --- | --- | --- |
| `ink` sobre crema | 11.4:1 | ✅ AA/AAA |
| Blanco sobre `#252525` | 15.3:1 | ✅ |
| Naranja sobre `#252525` | 5.5:1 | ✅ AA |
| Naranja sobre blanco | 2.8:1 | ⚠ No llega a 3:1, ni en texto grande |
| Naranja sobre crema | 2.6:1 | ⚠ Ídem |
| Blanco sobre naranja (botón) | 2.8:1 | ⚠ Botón primario por debajo de AA |

**Recomendación:** decidir con marca una de estas dos vías. Una es un naranja de texto más oscuro, solo para texto y botón sobre claro (debe dar ≥4.5:1). La otra es pasar el texto del botón a `cta` (#211e1c sobre naranja da 5.9:1; el `ink` #343434 se queda en 4.47:1, justo por debajo). Mientras no se decida, el naranja sobre claro solo se usa en titulares de 32px o más en negrita, nunca en párrafos ni en enlaces sueltos.

## Tipografía

![Escala tipográfica en Outfit](img/tokens-tipografia.png){width=100%}

**Outfit**, una sans geométrica, es la única familia. Se autoaloja en woff2 con los pesos **400 y 700**. Fallback: Helvetica, Arial.

- **Titulares**: 700, tracking −0.02em, interlineado muy cerrado (~0.92 en h1/h2) y `text-wrap: balance`. **h1 y h2 comparten la misma regla** (hasta 72px); el h2 es el titular normal de cada sección. Variantes por clase: `.smaller` y `.smaller-2` en h1/h2, y `.bigger`, `.medium`, `.smaller` y `.figure` en h3. Los tamaños son fluidos con `clamp()`; en **Tipografía** está el máximo en desktop y en cada estilo, la fórmula.
- **Patrón firma**: frase en `ink` con la idea clave en `<em>` naranja (sin cursiva). Una frase resaltada por titular.
  > La plataforma que *genera informes financieros profesionales*
- **Eyebrow**: en MAYÚSCULAS y naranja, encima del titular, a menudo como pregunta ("¿QUÉ ES BALANZIA?").
- **Párrafo**: 18px máx., interlineado 1.4. El `<strong>` (700) marca los conceptos clave.
- **Navegación y etiquetas**: MAYÚSCULAS con tracking amplio (0.3ch en el menú, 0.05ch en h4).
- ⚠ El CSS pide peso 300 en párrafos, h4 y eyebrows, y 500 en el footer, pero esos ficheros no se cargan y el navegador los pinta a 400. Este libro recoge lo que se ve. Si se quiere un texto más ligero, hay que añadir los woff2 de 300 y 500.

## Layout y espaciado

- Contenido a **1500px** como máximo, con padding lateral fluido `clamp(1rem, 5.5vw, 8rem)`.
- Las secciones llevan mucho aire: `clamp(5rem, 15vw, 10rem)` arriba y abajo.
- En el editor, el texto de bloques va a 40rem (60rem en alineación ancha) y los posts a 50rem.
- Cards: padding `clamp(2rem, 5vw, 3rem)`; el gap entre ellas es el mismo valor.
- Cabecera de 60px (45px en móvil), más 50px de top-bar opcional.
- Rejillas `auto-fit` (por ejemplo, en el footer `minmax(240px, auto)`) y container queries en precios y footer.

## Forma y profundidad

- **Radio 0** en todo (`radius-none`). Solo hay dos excepciones: inputs a 6px e iconos circulares de contacto.
- Bordes de **1px al 10%** en cards y **2px** en botones e inputs.
- Las sombras son mínimas: solo en el botón (pequeña, crece en hover) y en los megamenús (muy difusa).
- La profundidad la dan el cambio de tema de sección, los overlays negros sobre imagen o vídeo y las capturas de producto en perspectiva.

## Movimiento

- Transición estándar: **300ms `cubic-bezier(0.2, 1, 0.3, 1)`**, con salida rápida y frenada larga.
- Botón: escala ×1.1 en hover. En el menú, ×1.02.
- Links de contenido: un subrayado crece desde el centro y la opacidad baja a 0.6.
- A nivel de página: aparición por scroll (GSAP ScrollTrigger), titulares que entran por palabras o letras, contadores animados en cifras, smooth scroll (Lenis) y una red de puntos WebGL de fondo en el footer.
- Respeta `prefers-reduced-motion` en cualquier animación nueva.
- **Usa siempre los módulos del tema antes que código nuevo:** `animation_any.js` (`data-anim_any`) para texto y bloques, y el contador, el marquee, el scroll horizontal o los carruseles para lo demás. El detalle está en *Implementación en WordPress › Animaciones*.

## Iconografía

Hay una fuente propia, **pictauicons** (`.pcticon-*`), con glifos de línea sólida tipo Font Awesome: check, sobre, teléfono, marcador, redes sociales y flechas. Va al tamaño del texto y en `primary` o en el color del texto. Para iconos de producto o ilustración se usan SVG de trazo fino, coherentes con el logotipo.

## Voz y contenido

- Español peninsular, directo y orientado al beneficio: "Entiende tu empresa con claridad".
- Frases cortas. Conceptos clave en negrita: **rentabilidad, equilibrio, valor, riesgos y capacidad de crecimiento**.
- CTAs como verbo + objeto: "Reservar demo", "Ver ejemplo de informe".
- La marca se escribe **BALANZIA** en mayúsculas dentro del texto.

## Qué no usar

En el código del tema hay restos de la plantilla base y de otros proyectos. **No forman parte de la marca:**

- La paleta de `theme.json` (rojo `#b91c1c`, verde `#15803d`, azul `#0369a1`), que viene de la plantilla `_tw`.
- La escala `brand-*` de Tailwind (verde agua `#27b294`…), los degradados `gradient-A` y `gradient-footer*` (rosa/rojo), `--heading-gradient` (cian/rosa) y `shadow-card` (rojo).
- Degradados nuevos, sombras grandes o esquinas redondeadas.

## Componentes

Cada componente lleva una captura generada desde su HTML de ejemplo (`src/components/`), con los tokens reales. Debajo van sus reglas y la clase de WordPress que lo genera.

### Button

![Ejemplo del componente Button](img/component-Button.png){width=100%}

Botón rectangular de borde 2px y sin radio. Es la única acción de la marca: naranja sólido en tema claro y blanco con texto naranja en tema oscuro.

**En WordPress:** bloque Botón de Gutenberg (`.wp-block-button > .wp-element-button`). Estilo outline: clase `outline` en el bloque. Tamaño grande: clase `big`. El icono es opcional: un SVG dentro del botón lo coloca a la derecha con un hueco de 1.5ch. Las variantes `pdf`, `pdf-before` y `download` las añade un hook de `utilities.php`.

| Propiedad | Valor |
| --- | --- |
| Fondo / texto | `button-bg` / `button-text` (cambian solos con el tema de sección) |
| Borde | `border-control` (2px), mismo color que el fondo |
| Padding | `space-button-y` × `space-button-x` (1.3ch × 2.5ch) |
| Radio | `radius-none` |
| Sombra | `shadow-button` → `shadow-button-hover` |
| Hover | `scale: 1.1`, fondo `highlight` (casi negro en claro, naranja en oscuro), 300ms `cubic-bezier(0.2, 1, 0.3, 1)` |

**Reglas**
- Un solo botón primario por bloque. Si hay dos acciones, la segunda va en outline.
- Texto corto, como verbo + objeto: "Reservar demo" o "Ver ejemplo de informe".
- Dentro de `.wp-block-buttons` los botones se separan 2rem en horizontal y tienen un ancho máximo de 380px.
- ⚠ El texto blanco sobre naranja tiene un contraste de 2.8:1 y no cumple WCAG AA. Ver README › Accesibilidad.

### Header

![Ejemplo del componente Header](img/component-Header.png){width=100%}

Cabecera fina y blanca, con el logotipo naranja a la izquierda y la navegación en mayúsculas muy espaciadas a la derecha. Hay un único CTA sólido.

**En WordPress:** `template-parts/layout/header-content.php`. Menús `menu-1` (desktop), `menu-1-mobile` y `top_menu` (top-bar opcional de 50px). Un item con la clase `menu-bt` se pinta como botón.

- Altura de 60px en desktop y 45px en móvil (por debajo de 1024px). Al hacer scroll se añade `.scrolledHeader` y la top-bar se oculta.
- Logo de 190px en desktop y 160px en móvil (`--desktop-logo-brand-width` y `--mobile-logo-brand-width`).
- Items: `nav` (12.8px, tracking 0.3ch, `rgba(0,0,0,.75)`). El hover es un fondo inset.
- Megamenús blancos de 280px como mínimo, con `shadow-submenu`.
- Sobre el hero oscuro, la cabecera es transparente y el texto va en blanco (`--nav-text-color-transparent`).

### Heading

![Ejemplo del componente Heading](img/component-Heading.png){width=100%}

Patrón firma de la marca: un eyebrow naranja en mayúsculas, un titular enorme en Outfit 700 con la idea clave en `<em>` naranja y una entradilla a 22px.

**En WordPress:** eyebrow con un párrafo de clase `header-tag`. El titular es un bloque Encabezado h1/h2, con la cursiva del editor (`<em>`) para el resaltado; el tema la pinta en naranja y sin cursiva. Para la entradilla: un párrafo `bigger` o un `.sub-heading` justo detrás del titular.

- Tamaños: `h1` (72px máx.), `h2-smaller` para titulares secundarios y `h3-figure` para cifras.
- `text-wrap: balance` en todos los titulares (se desactiva por debajo de 530px).
- Resalta una sola frase por titular. Si todo va en naranja, nada destaca.
- ⚠ El naranja sobre crema da 2.6:1. Solo es aceptable en titulares grandes y en negrita. En párrafos, combínalo siempre con `<strong>` o cámbialo por el `ink`.

### Card

![Ejemplo del componente Card](img/component-Card.png){width=100%}

Contenedor rectangular con borde de 1px al 10% y padding fluido. Sobre oscuro se convierte en un panel translúcido blanco al 9%, sin borde.

**En WordPress:** un Grupo con la clase `card` (o `pct-card`). Sobre sección oscura, usa `bg-lighter`; la card también puede llevar su propio tema (`theme-color-dark`, `bg-dark-2`, `bg-light-3`).

**Variantes en uso en la web:** `decoration-left`, `decoration-top` y `shadow` (ver CardDecoration), la rejilla numerada (CardNumbered), `counter-item` (CardCounter) y `small`.

**Variantes disponibles en `cards.css` sin uso hoy en la web:** `bordered` (marco interior de 0.4rem), `transparent`, `padd-min`, `media-img`, `media-left`, `media-bg-glassy` (imagen de fondo con panel de cristal), `full-width`, `border-gradient` (`no-border`), `v-align-top`, `stretch-h-full`, con `.hero-image` (`align-left`/`align-right`/`align-bottom`, `has-bg`, `rotate-x`) y con `.is-card-icon` (icono circular en el borde izquierdo). También `.card.cta` / `.is-cta`, `.icon-card-pinned`, `.address-card`, `.slider-card` y `.os-window`. Antes de usarlas, valídalas en el diseño: no están documentadas visualmente.

- Fondo `surface-alt`, borde `border` (`border-card`) y radio `radius-none`.
- Padding `space-card` (48px máx.). Las variantes compactas lo multiplican por 0.75, 0.66, 0.5 o 0.4.
- Título en `h3-medium` y texto a 16px en `ink-muted`.
- El gap entre cards es igual al padding; en filas, ×2.5.
- Sin sombras: la profundidad la da el contraste entre fondo de sección y card.

### CardDecoration

![Ejemplo del componente CardDecoration](img/component-CardDecoration.png){width=100%}

Card con una barra naranja de 6px a la izquierda (`decoration-left`) o arriba (`decoration-top`). Es la variante más usada en la web: 33 y 26 instancias en 18 páginas.

**En WordPress:** clase `card` más `decoration-left` o `decoration-top` en el Grupo. Se combina con `shadow`, `small` y con el tema de la card o de la sección (`theme-color-dark`, `bg-lighter`, `bg-light-3`). La barra es un `::before` de `--main-color` con un grosor de `--decoration-width` (6px); con ella la card pierde el borde.

| Variante | Cuándo usarla |
| --- | --- |
| `decoration-left` | Mensajes destacados, CTA dentro de una sección, notas y avisos. En oscuro y con `shadow` funciona como bloque de cierre ("Solicita una demo"). |
| `decoration-top` | Rejillas de ventajas o pasos (2–4 columnas), contadores. Con `ordered-group` numera las cards (ver CardNumbered). |
| `shadow` | Separa la card del fondo cuando está sobre crema; sombra `shadow-card`. |
| `small` | Notas y letra pequeña: padding ×0.4 y título a 1.2–1.4rem. |

- La barra siempre va en `primary`; no la cambies de color por card.
- Una sola decoración por card (o izquierda, o arriba).
- En una card `decoration-left` con CTA, el titular lleva varias palabras clave en `<em>` y un botón con flecha (`wp-block-button arrow`).

### CardNumbered

![Ejemplo del componente CardNumbered](img/component-CardNumbered.png){width=100%}

Rejilla de cards `decoration-top` numeradas automáticamente (01, 02…) en naranja sobre el título. Se usa para pasos y ventajas.

**En WordPress:** un Grupo contenedor con `pct-grid-4cols ordered-group zero-prefix num-on-top`, con cards `card decoration-top` dentro, cuyo título lleva la clase `ordered-item` (`h3.smaller.ordered-item`).

- `ordered-group` reinicia el contador CSS `pct-counter`. `zero-prefix` añade el cero (01) y `num-on-top` coloca el número encima del título.
- El número sale a ~48px, en 700 y `primary`. El título va en `h3` `smaller` (24px) y el texto, a 18px.
- Padding reducido (24px) y gap de 24px. Columnas: `pct-grid-2cols` a `pct-grid-4cols`.
- No escribas los números a mano: los genera el contador CSS, y reordenar las cards los renumera solos.
- `--numberedLabel` antepone un texto al número (lo usa `.price-table.add-on`: "Add-on 01").

### CardCounter

![Ejemplo del componente CardCounter](img/component-CardCounter.png){width=100%}

Card de cifra animada para secciones oscuras: barra naranja arriba, número enorme en naranja que cuenta al entrar en pantalla y etiqueta en blanco.

**En WordPress:** la card lleva `card decoration-top counter-item bg-lighter`, dentro de una sección `theme-color-dark`. La cifra es un `h2.figure.pct-counter-number`, con prefijo y sufijo opcionales en `h2.figure.counter-prefix` / `counter-suffix`, dentro de `.pct-counter`. La animación la hace el módulo `animation_counter.js`; no hay que añadir JS.

- Cifra a 72px, en 700 y `primary` (5.5:1 sobre `#252525`).
- Etiqueta a ~2rem en blanco y descripción a 1.2rem en blanco.
- Fondo `bg-lighter` (blanco al 9%), sin borde y con padding ×0.75.
- Usa 3 o 4 cifras por fila, todas con el mismo formato. En el ejemplo, solo "+85 indicadores" es real; las otras dos cifras son de muestra.

### SectionThemes

![Ejemplo del componente SectionThemes](img/component-SectionThemes.png){width=100%}

El mecanismo central del tema: cada sección declara un tema de color y todo lo de dentro (texto, títulos, botones, tags y cards) se ajusta solo a ese tema.

**En WordPress:** añade la clase al Grupo o sección en "CSS adicional":

| Clase | Fondo | Uso |
| --- | --- | --- |
| `theme-color-light` | `surface` crema `#f7f5f0` | Sección por defecto |
| `theme-color-light bg-light-2` | `surface-warm` | Variante crema |
| `theme-color-light bg-light-3` o `theme-color-white` | `surface-alt` blanco | Respiro entre cremas |
| `theme-color-dark` | `surface` oscuro `#252525` | Contraste, testimonios, cifras |
| `theme-color-dark bg-dark-2` | `surface-accent` naranja | Bloque de llamada a la acción |
| `bg-lighter` (dentro de oscuro) | blanco al 9% | Cards sobre oscuro |
| `bg-transparent` | — | Sección sobre imagen o vídeo |

**Reglas**
- Alterna temas para marcar el ritmo: crema → oscuro → blanco → crema… La home usa unas 20 secciones con este patrón.
- No pongas dos secciones naranjas seguidas; es un acento, como mucho dos por página.
- No cambies colores sueltos dentro de una sección: cambia el tema.
- Padding vertical `space-section-y` (10rem máx.) y lateral `space-gutter-x`.

### FormField

![Ejemplo del componente FormField](img/component-FormField.png){width=100%}

Campo de Contact Form 7: blanco, con borde de 2px gris medio y radio de 6px. Es la única pieza con esquinas redondeadas.

**En WordPress:** los estilos vienen de `forms.css` sobre el marcado de CF7 (`.wpcf7`). La plantilla de formulario está en `inc/cf7-form-template.php`.

- Borde `form-border` y `border-control`; al recibir el foco, `primary`.
- Padding de 0.33rem × 1.25rem, texto `form-text` y fondo `form-bg`.
- Error: fondo `form-invalid` y mensaje debajo (`.wpcf7-not-valid-tip`).
- Ancho máximo habitual del formulario: 320px (`--form-max-width`).
- ⚠ El placeholder (`form-placeholder`) da 2.5:1. Usa siempre una etiqueta visible; nunca el placeholder solo.

### PriceTable

![Ejemplo del componente PriceTable: tres planes alineados con subgrid](img/component-PriceTable.png){width=100%}

![Captura real de la tabla de precios para asesorías en /precios/](img/price-table-subgrid.png){width=100%}

Rejilla de planes en la que **título, descripción, precio y botón quedan alineados en la misma fila** en todas las cards, aunque los textos tengan longitudes distintas. Se consigue con `grid-template-rows: subgrid`.

**En WordPress:** Grupo contenedor `price-table pct-grid-3cols ordered-group zero-prefix num-on-top num-on-top-line` (en `/precios/` también lleva `price-table-nested`) con una `card` por plan. Cada card tiene cuatro hijos, en este orden:
1. `h3.smaller.ordered-item` (el número 01, 02… lo genera el contador CSS);
2. un Grupo con el título y la descripción;
3. `.footer` con el precio (`.price-value` + `.price-description`);
4. los botones.

**Cómo funciona** (`layout.css`, bloque `PRICE TABLE WITH SUBGRIDS`):

```css
.price-table {
	grid-template-rows: 1fr min-content min-content;
	.card {
		display: grid;
		grid-row: span 4;
		grid-template-rows: subgrid;
		row-gap: 0.5rem;
	}
	.footer { border-top: 1px solid color-mix(in srgb, var(--border-color) 33%, transparent); padding-top: 1rem; margin-top: 2rem; }
}
```

- Cada card ocupa 4 filas del grid padre y **hereda sus pistas** (`subgrid`). La fila de cada hijo mide lo que mida el más alto de las tres cards, así que el bloque de precio y el botón empiezan a la misma altura en todas.
- Lo he comprobado en `/precios/`: las tres cards tienen `grid-template-rows: subgrid` y sus cuatro hijos empiezan a la misma coordenada vertical.
- **Para que funcione, todas las cards deben tener los mismos 4 hijos y en el mismo orden.** Si en una falta un bloque (por ejemplo, sin `.footer`), el contenido se desplaza de fila y se pierde la alineación. Si no hay contenido, deja el bloque vacío.
- El padre declara 3 filas explícitas y la card ocupa 4 (`span 4`): la cuarta se crea como fila implícita de tamaño `auto` (la de los botones). El comentario del CSS ("4 because of 3 rows… makes 4 lines") confunde líneas con pistas; si se toca, conviene declarar las 4 filas (`1fr min-content min-content min-content`).
- Cifra en `price` (hasta 2.75rem, line-height 0.75); la descripción del precio a 0.8–1rem.
- Variantes: `.price-table.add-on` (antepone "Add-on" al número con `--numberedLabel`) y `.price-table-nested` (pasa a 1 columna por debajo de 1005px).
- El ejemplo usa los planes y precios tal como aparecen en `/precios/`.

### CheckList

![Ejemplo del componente CheckList](img/component-CheckList.png){width=100%}

Lista de ventajas con un check de la fuente `pictauicons` (glifo `\f00c`) delante, en el color de tag.

**En WordPress:** clase `has-tic-icon` en el elemento. El color sale de `--tag-icon-color` y, si no está definido, de `--main-color`.

- Check a 1.1rem con un margen derecho de 0.5ch.
- Un concepto por línea, sin punto final.
- En oscuro, el texto va en blanco y el check sigue en `primary`.

### ContactList

![Ejemplo del componente ContactList](img/component-ContactList.png){width=100%}

Lista de contacto en la que el icono se elige solo según el enlace: `mailto:` pone un sobre, `tel:` un teléfono, `/maps/place` un marcador y `.com` un globo.

**En WordPress:** clase `contact-list` en la lista. No hay que añadir iconos a mano.

- Icono blanco dentro de un círculo `primary` (`radius-full`), de 2ch de ancho como mínimo.
- Texto en `ink`; al pasar por encima, `primary`.
- Los datos del ejemplo son ficticios.

### Cabeceras de página

Cada tipo de página abre con una cabecera distinta. Las capturas son reales: están tomadas de balanzia.dev a 1440px de ancho y se recapturan con `npm run captures`.

| Tipo | Clases | Páginas |
| --- | --- | --- |
| HeaderHomeSlider | `.slider.anim-intro.transparent-header` + `[data-heroslider]` | Home |
| HeaderLanding | `header.entry-header.slider.transparent-header.has-bg.no-bg-img.theme-color-dark` | Para empresas, Para asesorías, Demo |
| HeaderWebglDots | `header.entry-header.no-bg-img[data-webgldots]` | Precios, Hazte partner, Add-ons |
| HeaderLegal | `header.entry-header.has-bg.no-bg-img[data-webgldots]` | Páginas legales |
| HeaderBlog | `header.entry-header.has-bg.no-bg-img` (título oculto) + post destacado | Blog, categorías |
| HeaderPost | `header.entry-header.has-bg.only-img` + bloque de título | Artículos |

#### HeaderHomeSlider

![Captura real: HeaderHomeSlider](img/header-home-slider.jpg){width=100%}

Hero de la home a pantalla completa: un slider de vídeo con fundido, un titular enorme en blanco con la palabra clave en naranja, una entradilla con verbos en negrita y dos CTAs.

**En WordPress:** Grupo `slider anim-intro transparent-header` con el shortcode `[hero-slider]` dentro. Las slides vienen del CPT `slide` (`inc/slide-cpt.php` + `inc/utilities.php`). El slider lo monta `hero_slider.js` (Splide) sobre `[data-heroslider]`.

| Pieza | Detalle |
| --- | --- |
| Slider | `data-heroslider_transition="fade"`, `_fadespeed="3.2"`, `_delay="7.5"`, `_bullets="yes"`, `_arrows="no"`, `_draggable="yes"`, `_pauseonfocus="no"`, `_callback="sliderInit"` |
| Fondo | `video.video-bg` con `saturate(1.6)` bajo un overlay oscuro (`--dark-overlay-*`) |
| Titular | `h1.hero-header` en `display-hero` (hasta 96px, 700, blanco) con `<em>` naranja. Entra con `data-anim_any` en autoplay |
| Entradilla | ~1.1–1.6rem en blanco, con `<strong>` en los verbos ("**Entiende** tu empresa. **Decide** con criterio.") |
| CTAs | `.hero-cta`: primario naranja con icono y outline blanco con flecha. Entran con `data-anim_any` (`slideamount`) |
| Cabecera del sitio | `transparent-header`: el masthead pasa a transparente, con el logo y el menú en blanco |

- Exclusivo de la home. Una sola frase resaltada y como mucho dos botones.
- El vídeo es decorativo: no debe llevar audio ni información que haga falta leer.

#### HeaderLanding

![Captura real: HeaderLanding](img/header-landing-slider.jpg){width=100%}

Cabecera de las landings de producto o segmento ("BALANZIA para empresas"): imagen a sangre con un overlay oscuro a la izquierda, titular de dos líneas (marca en naranja y segmento en blanco) y entradilla en blanco. Mide unos 490px de alto.

**En WordPress:** Grupo `header` a ancho completo con `entry-header slider transparent-header has-bg no-bg-img theme-color-dark`. Dentro va la imagen de fondo (`figure`) y el contenido animado con `data-anim_any`. Se usa en `/para-empresas/`, `/para-asesorias/` y `/demo/`.

- Overlay `--dark-overlay-header` (160deg, negro al 70% → transparente), para que el texto quede legible sobre la mitad izquierda.
- Titular alineado a la izquierda, a la altura de la columna de contenido: primera línea en `primary` (la marca) y segunda en blanco.
- Sin botones: el CTA va en la primera sección.
- `has-bg` añade `text-shadow` a los textos, que aquí sí ayuda porque el fondo es imagen.
- La imagen lleva el producto (pantalla con el informe) a la derecha; no pongas texto importante en esa zona.

#### HeaderWebglDots

![Captura real: HeaderWebglDots](img/header-webgldots.jpg){width=100%}

Cabecera clara para páginas comerciales sin imagen (precios, partners, add-ons): fondo crema con una red de puntos y líneas naranjas animada en WebGL, titular centrado de dos líneas (la segunda en `<em>` naranja) y entradilla centrada.

**En WordPress:** Grupo `header` con `entry-header no-bg-img` y el atributo `data-webgldots`. El módulo `webgl_dots_connected_anim.js` añade la clase `has-webgl` y pinta el canvas. Se usa en `/precios/`, `/hazte-partner/` y `/add-ons/`.

| Atributo | Valor en la web | Por defecto |
| --- | --- | --- |
| `data-webgldots_color` | `#ff6f00` | azul claro `rgb(156,217,249)` |
| `data-webgldots_linecolor` | `#ff6f00` | — |
| `data-webgldots_density` | `4` | `3` |
| `data-webgldots_speed` | `0.5` | — |
| `data-webgldots_dotsize` | `1.5` | — |
| `data-webgldots_maskspread` | — | `1` |
| `data-webgldots_target` | — | primer hijo |

- Pon siempre `color` y `linecolor` a `#ff6f00`: el azul por defecto no es de la marca.
- Mantén la densidad baja (3–4). La red decora, no compite con el titular.
- Altura de unos 500px y titular en `h1` (72px máx.).

#### HeaderLegal

![Captura real: HeaderLegal](img/header-legal-webgldots.jpg){width=100%}

Cabecera mínima para páginas legales: la red de puntos WebGL sobre crema y un único titular centrado, sin entradilla. Mide unos 340px.

**En WordPress:** `header.entry-header.has-bg.no-bg-img` con `data-webgldots`. Se usa en `/politica-cookies/` y el resto de páginas legales.

- ⚠ **Defecto actual:** `has-bg` aplica `text-shadow: 1px 1px 2px rgba(0,0,0,.4)` a los títulos (`layout.css`, `header.entry-header.has-bg`). Sobre fondo claro y texto oscuro ensucia el titular. Hay dos soluciones: quitar `has-bg` de estas cabeceras (como en HeaderWebglDots, que solo lleva `no-bg-img`), o limitar la sombra a `.has-bg:not(.no-bg-img)`.
- Titular en una sola línea y sin `<em>`.

#### HeaderBlog

![Captura real: HeaderBlog](img/header-blog.jpg){width=100%}

El blog y las categorías no tienen cabecera visual: el título de la página queda oculto para lectores de pantalla y la página arranca con el **post destacado** (imagen a la izquierda; categoría, título, fecha y flecha a la derecha), seguido de la rejilla de 4 columnas.

**En WordPress:** `home.php` y `archive.php`. Pintan `header.entry-header.has-bg` con `no-bg-img` (o `has-bg-img` si la página de entradas tiene imagen destacada), y el contenido se apila después.

- Etiqueta de categoría: fondo `primary`, texto blanco, 12–13px y sin radio.
- Título del destacado en `h2` (≈2.5rem, 700). En la rejilla, títulos a 1rem en 700 con interlineado cerrado.
- Fecha en gris claro y flecha naranja como enlace.
- Imágenes con la marca de agua del logotipo (curva naranja) integrada en la foto.
- ⚠ La fecha en gris claro sobre crema tiene poco contraste; conviene oscurecerla a `ink-muted`.

#### HeaderPost

![Captura real: HeaderPost](img/header-post.jpg){width=100%}

Cabecera de artículo: etiqueta de categoría, titular a dos o tres líneas, fecha con tiempo de lectura y la imagen destacada a lo ancho de la columna de lectura.

**En WordPress:** `template-parts/content/content-single.php`. `header.entry-header.has-bg.only-img` queda como un espaciador de 120px bajo el masthead fijo. El bloque de título va dentro del artículo, limitado a `max-reading-width` (50rem).

- Categoría con el mismo estilo que en el blog (fondo `primary`, texto blanco).
- Titular `h1` ≈2.75rem, en 700, `ink` y alineado a la izquierda.
- Fecha y tiempo de lectura (icono de reloj) a 13px, en gris.
- Imagen destacada sin radio, a todo el ancho de la columna.

## Implementación en WordPress

Guía para desarrollo sobre el tema `pictau` (WordPress, base `_tw`). Las fuentes CSS están en `tailwind/custom/` y se compilan a `theme/style.css`. El build todavía pasa por Tailwind 3.4, pero **el código nuevo no usa Tailwind** (ver Reglas de código).

### Dónde vive cada token

| Qué | Archivo | Variables |
| --- | --- | --- |
| Color de marca y temas | `components/all-themes.css` | `--main-color`, `--txt-color`, `--cta-color`, `--highlight-color`, `--bg-color-theme-*`, `--button-*`, `--tag-*` |
| Layout, radios y cards | `components/layout.css` (`:root` inicial) | `--layout-max-width`, `--def-layout-x-padding`, `--default-section-vert-padding`, `--def-border-radius`, `--default-card-padding`, `--card-border-*` |
| Tipografía | `components/font-styles.css` y `fonts.css` | `--def-font-family`, `--def-heading-*`; `@font-face` Outfit 400/700/900 y pictauicons |
| Botones | `components/buttons.css` | `--button-font-size`, `--padding-y`, `--padding-x`, `--button-border-radius`, `--button-border-width` |
| Formularios | `components/forms.css` | `--form-field-*`, `--form-input-*` |
| Navegación | `components/layout-navigation.css` | `--desktop-header-height`, `--nav-text-*`, `--submenu-*`, `--*-logo-brand-width` |
| Overrides del cliente | `components/style.css` (va el último en la cascada) | — |

`theme.json` solo aporta `contentSize` (40rem) y `wideSize` (60rem). Su paleta no se usa.

### Reglas de código

- Usa siempre las variables (`var(--main-color)`) y nunca un hex suelto.
- No uses BEM (`__` ni `--` en clases): solo el guion medio (`price-table`, `card-icon`).
- **Sin Tailwind en código nuevo:** ni utilidades en las plantillas PHP (`class="flex px-4 …"`) ni `@apply`. CSS plano con nesting nativo y las custom properties de este sistema. Los componentes nuevos van en `tailwind/custom/components/<nombre>.css` y se importan solos.
- Lo heredado (unas 170 `@apply` y algunas utilidades en PHP) no se amplía: se sustituye por CSS plano cuando se toca cada componente.
- Compila siempre tras un cambio: `npm run development` o `npm run watch`.
- El tema de color va en la sección y no en cada elemento: `theme-color-light`, `theme-color-dark` y sus modificadores (ver el componente SectionThemes).

### Animaciones: primero los módulos del tema

Antes de programar una animación, usa uno de los módulos de `javascript/modules/`, que se configuran con atributos `data-*` desde el editor o el PHP. Si ninguno sirve, crea un módulo reutilizable nuevo en `javascript/modules/`: GSAP + ScrollTrigger, configuración `data-<id>_<prop>` leída con `getConfigByAtt()` e import en `javascript/script.js`. No se admite JS en línea en las plantillas ni librerías de animación nuevas: GSAP, ScrollTrigger, CustomEase, SplitType, Splide, Swiper y Lenis ya están en el bundle.

**`animation_any.js`** es el componente por defecto para animar texto y bloques al entrar en pantalla:

```html
<h2 data-anim_any="slideFromBottom" data-anim_any_whattoanim="words" data-anim_any_stagger="0.08">…</h2>
```

- **Animaciones** (`data-anim_any`): `slideFromBottom` (por defecto), `slideFromLeft`, `slideFromRight`, `slideFromTop`, `clippedFromBottom`, `blurIn`, `zoomIn,<escala>`, `zoomBounce,<escala>`, `rotateX,<grados>[,bottom]`, `reveal`, `typewriter`, `cyclecontent` y `cyclecontentinline`.
- **Opciones** (`data-anim_any_<opción>`): `whattoanim` (`self` · `chars` · `words` · `lines`), `duration` (1.5), `stagger` (0.1), `delay`, `triggerstart`, `autoplay`, `nextanim`, `matchmedia`, `slideamount`, `scalestart`, `holdtime`, `cyclecontentanim`, `cyclecontentrandom`, `fixedwords`, `cursorchar` y `cursorblink`.
- Es accesible: el texto partido se duplica en un `<span>` oculto para lectores de pantalla. No lo rehagas a mano con SplitType.

| Necesidad | Módulo | Cómo se activa |
| --- | --- | --- |
| Cifras que cuentan | `animation_counter.js` | `.pct-counter` > `.pct-counter-number` |
| Cinta infinita de logos o texto | `marquee.js` | `data-marquee` |
| Scroll horizontal fijado | `scrollTriggerHorizontal.js` | `data-scrollhorizontal` |
| Fondo de puntos conectados (WebGL) | `webgl_dots_connected_anim.js` | `data-webgldots` |
| Slider de cabecera | `hero_slider.js` | shortcode `[hero-slider]` |
| Testimonios en carrusel | `testimonials-splide.js` | `data-testimonials` |
| FAQs desplegables | `faqs.js` | `.pct-faqs.collapsable .faq` |
| Vídeo al hacer clic | `video-trigger.js` | `.video-trigger` |
| Filtro de rejilla de logos | `logosGridFilter.js` | `.logos-grid` + `data-filter` |
| Smooth scroll y anclas | `smooth_scroll.js`, `scrollToAName.js` | global |

Hay más módulos en `javascript/modules/` que hoy no se importan (`animation_float`, `parallax*`, `scrollTrigger_pin`, `image_mask_animated`, `stickysection`…). Si alguno encaja, se reactiva descomentando su import en `script.js`. Toda animación nueva respeta `prefers-reduced-motion` y anima solo `transform` y `opacity`.

### Clases útiles en el editor

| Clase | Efecto |
| --- | --- |
| `header-tag` | Eyebrow en MAYÚSCULAS y naranja |
| `sub-heading` | Entradilla tras un h1/h2 |
| `smaller`, `smaller-2`, `bigger`, `medium`, `figure` | Variantes de tamaño en h1–h3 / p |
| `gradient`, `gradient-anim` | Titular con degradado (heredado; no usar sin validar) |
| `outline`, `big` | Variantes del bloque Botón |
| `card`, `bordered`, `transparent`, `card-icon` | Cards |
| `bg-light-2`, `bg-light-3`, `theme-color-white`, `bg-dark-2`, `bg-lighter`, `bg-transparent` | Fondos de sección |
| `has-tic-icon` | Check delante del texto |
| `contact-list` | Iconos automáticos por `href` |
| `max-reading-width` | Limita el ancho a 50rem |
| `uppercase`, `lowercase`, `no-transform`, `text-wrap-auto` | Utilidades de texto |

### Fuentes

Los ficheros están en `theme/fonts/` (Outfit 400, 700 y 900, y pictauicons). Hoy la web solo usa **400 y 700**. Si el diseño pide 300 o 500, añade los woff2 y sus `@font-face` en `tailwind/custom/fonts.css`. Si no, quita el 900, que no se usa.

### Otros sistemas que heredan la marca

- **FluentBooking** (`inc/fluentbooking-compat.php`) replica el naranja como `#fe6c00`. Conviene alinearlo a `#ff6f00`.
- **Emails de CF7** (`inc/cf7-email-branding.php`): tienen su propio color de marca configurable en el Personalizador.

## Anexo: tokens

Fuente de verdad: `tokens.json` (en esta carpeta) y `DESIGN.md` en la raíz del tema.

### Color

| Token | Claro | Oscuro | Uso |
| --- | --- | --- | --- |
| `primary` | `#ff6f00` | `#ff6f00` | Naranja de marca (--main-color). Botones, `<em>` de titulares, eyebrows, links, foco. ⚠ Como texto sobre crema (2.6:1) o blanco (2.8:1) no llega a 3:1: reservar para titulares ≥24px en negrita o, mejor, sobre fondo oscuro (5.5:1). |
| `on-primary` | `#ffffff` | `#ffffff` | Texto sobre bloques naranja. ⚠ Blanco sobre #ff6f00 da 2.8:1: el botón actual no cumple AA; ver README › Accesibilidad. |
| `surface` | `#f7f5f0` | `#252525` | Fondo de sección por defecto: crema en .theme-color-light, gris casi negro en .theme-color-dark. |
| `surface-alt` | `#ffffff` | `rgba(255,255,255,0.09)` | Sección o card blanca (.bg-light-3 / .theme-color-white). En oscuro equivale a .bg-lighter (blanco al 9% sobre #252525). |
| `surface-warm` | `#f7f5f2` | `#252525` | Variante crema .bg-light-2. |
| `surface-cool` | `#f6f7f9` | `#252525` | --light-grey-color. Fondos neutros fríos puntuales. |
| `surface-accent` | `#ff6f00` | `#ff6f00` | Sección naranja completa (.theme-color-dark.bg-dark-2). Texto en blanco y tags negros. |
| `ink` | `#343434` | `#ffffff` | Títulos y texto principal (--txt-color / --heading-color-theme-*). 11.4:1 sobre crema; blanco 15.3:1 sobre #252525. |
| `ink-muted` | `#404040` | `rgba(255,255,255,0.8)` | Texto secundario (--def-txt-color); en oscuro, blanco al 80% (footer). |
| `cta` | `#211e1c` | `#211e1c` | --cta-color. Links de contenido en posts (.entry-content a). |
| `highlight` | `#100f0f` | `#ff6f00` | Hover de botón: casi negro en tema claro, naranja en tema oscuro. |
| `button-bg` | `{primary}` | `#ffffff` | Fondo del botón primario: naranja en claro, blanco en oscuro. |
| `button-text` | `{on-primary}` | `{primary}` | Texto del botón primario: blanco en claro, naranja en oscuro. |
| `border` | `rgba(0,0,0,0.1)` | `rgba(255,255,255,0.1)` | Borde de cards (--card-border-color), 1px. |
| `line` | `#ebebeb` | `#ebebeb` | --line-color. Separadores y fondo de citas (mezclado al 30% con blanco). |
| `grey` | `#c0bebe` | `#c0bebe` | --grey-color. Elementos inactivos, puntos de paginación. |
| `navy` | `#315d9e` | `#315d9e` | --brand-color-rgb. Acento secundario: material audiovisual y dashboards. Casi sin uso en la UI. |
| `header-gradient-from` | `#15212e` | `#15212e` | Inicio del degradado de cabecera de página en oscuro (174deg). |
| `header-gradient-to` | `#1e4167` | `#1e4167` | Final del degradado de cabecera de página en oscuro. |
| `footer` | `#272727` | `#272727` | Fondo del footer, con velo negro degradado encima (--gradient-footer). |
| `form-bg` | `#ffffff` | `#ffffff` | Fondo de campos de formulario (CF7). |
| `form-text` | `#000000` | `#000000` | Texto dentro de campos. |
| `form-border` | `#767a7f` | `#767a7f` | Borde 2px de campos (4.3:1 sobre blanco). |
| `form-placeholder` | `#9ca3af` | `#9ca3af` | Placeholder. ⚠ 2.5:1 sobre blanco: solo como pista, nunca como etiqueta. |
| `form-invalid` | `#ffffc6` | `#ffffc6` | Fondo de campo no válido. |
| `tag-bg` | `#ffffff` | `rgba(255,111,0,0.2)` | Fondo de tags: blanco en claro, naranja al 20% en oscuro. |

### Tipografía

Familia: Outfit 400/700 (`"Outfit", Helvetica, Arial, sans-serif`). Iconos: pictauicons.

| Estilo | Tamaño máx. | Peso | Interlineado | Tracking | Uso |
| --- | --- | --- | --- | --- | --- |
| `display-hero` | 96px | 700 | 1.2 | 0.005em | h1 del hero slider. clamp(3rem, 8vw, 6rem); blanco sobre vídeo con overlay. |
| `h1` | 72px | 700 | 0.92 | -0.02em | h1 de página. Comparte regla con h2: clamp(2.5rem, 6vw, 4.5rem), line-height 1.38ch (≈0.92), padding-bottom 0.5ch, text-wrap: balance. |
| `h2` | 72px | 700 | 0.92 | -0.02em | h2 de sección: mismo tamaño que h1 (regla compartida h1, h2). Es el titular habitual de cada sección, con la idea clave en `<em>` naranja. |
| `h2-smaller` | 44px | 700 | 0.92 | -0.02em | h1/h2 con clase .smaller: clamp(1.6rem, 2vw, 2.75rem). Titulares secundarios y de bloques interiores. |
| `h2-smaller-2` | 52.8px | 700 | 0.92 | -0.02em | h1/h2 con clase .smaller-2: clamp(1.3rem, 1.8vw, 3.3rem). Escala más agresiva: muy pequeño en móvil, grande en pantallas anchas. |
| `h3-figure` | 44px | 700 | 1 | -0.02em | h3.figure: cifras destacadas y contadores (naranja en oscuro). |
| `h3-bigger` | 44px | 700 | 1.07 | -0.02em | h3.bigger: clamp(1.8rem, 5vw, 2.75rem). |
| `h3` | 32px | 700 | 1.07 | -0.02em | h3 base: clamp(1.6rem, 5vw, 2rem), line-height 1.6ch (≈1.07), margin-bottom 0.6ch. En el slider de home baja a 400 con `<em>` en negrita. |
| `h3-medium` | 25.6px | 700 | 1.2 | -0.02em | h3.medium: títulos de card. clamp(1.4rem, 2.2vw, 1.6rem). |
| `h3-smaller` | 24px | 700 | 1.2 | -0.02em | h3.smaller: clamp(1.45rem, 5vw, 1.5rem), line-height 1.2. Títulos de cards numeradas y de planes de precio. |
| `sub-heading` | 25.6px | 400 | 1.4 | — | .sub-heading tras h1/h2. clamp(1.2rem, 4vw, 1.6rem). |
| `h4-label` | 17.6px | 400 | 1.2 | 0.05em | h4 en MAYÚSCULAS. El CSS pide 300 pero ese peso no se carga: se ve a 400. |
| `body-lg` | 22.4px | 400 | 1.4 | -0.01em | p.bigger y entradillas. clamp(1.2rem, 4vw, 1.4rem). |
| `body` | 18px | 400 | 1.4 | -0.01em | Párrafo. clamp(1rem, 2vw, 18px); `<strong>` a 700. El CSS pide 300; se ve a 400. |
| `eyebrow` | 18px | 400 | 1.4 | — | .header-tag: MAYÚSCULAS, color primary, margin-bottom 2ch. |
| `caption` | 14px | 400 | 1.4 | 0.02em | Textos de footer (0.87rem, blanco al 80%) y figcaption (0.8em). |
| `nav` | 12.8px | 400 | 1.5 | 0.3em | Menú desktop: MAYÚSCULAS, tracking 0.3ch. clamp(0.6rem, 3vw, 0.8rem). |
| `button` | 16px | 400 | 1.1 | — | Botón. clamp(0.88rem, 3.5vw, 1rem); en el hero hasta 1.2rem. |
| `price` | 44px | 700 | 0.9 | — | .price-value: clamp(2rem, 5vw, 2.75rem), line-height 0.75. |

### Espaciado

| Token | Valor | Uso |
| --- | --- | --- |
| `space-layout-max` | `1500px` | --layout-max-width: ancho máximo del contenido. |
| `space-wide` | `60rem` | theme.json wideSize (bloques alignwide). |
| `space-reading` | `50rem` | .max-reading-width: posts del blog. |
| `space-content` | `40rem` | theme.json contentSize. |
| `space-section-y` | `160px` | --default-section-vert-padding: clamp(5rem, 15vw, 10rem). |
| `space-gutter-x` | `128px` | --def-layout-x-padding: clamp(1rem, 5.5vw, 8rem). |
| `space-block-y` | `96px` | --default-y-padding: clamp(5rem, 15vw, 6rem). |
| `space-card` | `48px` | --default-card-padding: clamp(2rem, 5vw, 3rem). Gap entre cards = este valor; filas ×2.5. |
| `space-buttons-gap` | `32px` | column-gap de .wp-block-buttons (2rem), padding-top 2rem. |
| `space-button-x` | `32px` | Padding horizontal de botón: 2.5ch. |
| `space-button-y` | `16px` | Padding vertical de botón: 1.3ch. |
| `space-header` | `60px` | Altura de cabecera desktop (45px en móvil; +50px de top-bar opcional). |

### Radios

| Token | Valor | Uso |
| --- | --- | --- |
| `radius-none` | `0px` | Todo: botones, cards, tags, citas, secciones (--def-border-radius). |
| `radius-form` | `6px` | Campos de formulario (--form-field-border-radius). Única excepción. |
| `radius-full` | `9999px` | Iconos circulares de .contact-list. |

### Sombras

| Token | Valor | Uso |
| --- | --- | --- |
| `shadow-button` | `0 1px 3px 0 rgba(0,0,0,0.4), 0 1px 2px -1px rgba(0,0,0,0.4)` | Botón en reposo (Tailwind shadow shadow-black/40). |
| `shadow-button-hover` | `0 10px 15px -3px rgba(51,65,85,0.4), 0 4px 6px -4px rgba(51,65,85,0.4)` | Botón en hover (shadow-lg shadow-slate-700/40). |
| `shadow-card` | `0 25px 50px -12px rgba(0,0,0,0.15)` | Card con clase shadow (Tailwind shadow-2xl shadow-black/15). En la web se usa sobre todo en cards decoration-left. |
| `shadow-submenu` | `0 51px 80px rgba(41,56,70,0.05), 0 25px 24px rgba(41,56,70,0.1), 0 0.25px 3.6px rgba(22,26,41,0.07)` | Megamenús desktop (--submenu-shadow). |

### Bordes

| Token | Valor | Uso |
| --- | --- | --- |
| `border-card` | `1px` | --card-border-width. |
| `border-control` | `2px` | Botones (--button-border-width) e inputs. |
