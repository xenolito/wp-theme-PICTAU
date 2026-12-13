---
version: alpha
name: Balanzia (tema pictau)
description: SaaS de informes financieros. Editorial y con mucho aire; secciones alternas crema / gris casi negro / naranja, tipografía geométrica Outfit, esquinas rectas.
colors:
  primary: "#FF6F00"          # --main-color (hsl(26 100% 50%) en fuente; computado #ff6f00)
  on-primary: "#FFFFFF"
  cta: "#211E1C"              # --cta-color
  highlight: "#100F0F"        # --highlight-color — hover de botón en tema claro
  brand-navy: "#315D9E"       # --brand-color-rgb 49,93,158 — acento secundario
  text: "#343434"             # --txt-color
  text-muted: "#404040"       # --def-txt-color
  line: "#EBEBEB"             # --line-color
  grey: "#C0BEBE"             # --grey-color
  form-border: "#767A7F"
  form-placeholder: "#9CA3AF"
  form-invalid-bg: "#FFFFC6"
  light:
    surface: "#F7F5F0"        # --bg-color-theme-light (body y .theme-color-light)
    surface-2: "#F7F5F2"      # .bg-light-2
    surface-3: "#FFFFFF"      # .bg-light-3 / .theme-color-white
    surface-cool: "#F6F7F9"   # --light-grey-color
    heading: "#343434"
    card-border: "rgba(0,0,0,0.1)"
  dark:
    surface: "#252525"        # --bg-color-theme-dark
    surface-accent: "#FF6F00" # .bg-dark-2 (sección naranja)
    surface-raised: "rgba(255,255,255,0.09)"   # .bg-lighter (cards sobre oscuro)
    header-gradient-from: "#15212E"
    header-gradient-to: "#1E4167"
    footer: "#272727"
    heading: "#FFFFFF"
    text: "#FFFFFF"
    card-border: "rgba(255,255,255,0.1)"
typography:
  display-hero:
    fontFamily: Outfit
    fontSize: clamp(3rem, 8vw, 6rem)
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: 0.005ch
  h1:
    fontFamily: Outfit
    fontSize: clamp(2.5rem, 6vw, 4.5rem)
    fontWeight: 700
    lineHeight: 1.38ch
    letterSpacing: -0.02em
  h2:
    fontFamily: Outfit
    fontSize: clamp(2.5rem, 6vw, 4.5rem)
    fontWeight: 700
    lineHeight: 1.38ch
    letterSpacing: -0.02em
  h2-smaller:
    fontFamily: Outfit
    fontSize: clamp(1.6rem, 2vw, 2.75rem)
    fontWeight: 700
    lineHeight: 1.38ch
    letterSpacing: -0.02em
  h2-smaller-2:
    fontFamily: Outfit
    fontSize: clamp(1.3rem, 1.8vw, 3.3rem)
    fontWeight: 700
    letterSpacing: -0.02em
  h3-bigger:
    fontFamily: Outfit
    fontSize: clamp(1.8rem, 5vw, 2.75rem)
    fontWeight: 700
    letterSpacing: -0.02em
  h3:
    fontFamily: Outfit
    fontSize: clamp(1.6rem, 5vw, 2rem)
    fontWeight: 700
    lineHeight: 1.6ch
    letterSpacing: -0.02em
  h3-medium:
    fontFamily: Outfit
    fontSize: clamp(1.4rem, 2.2vw, 1.6rem)
    fontWeight: 700
    lineHeight: 1.2
  h3-smaller:
    fontFamily: Outfit
    fontSize: clamp(1.45rem, 5vw, 1.5rem)
    fontWeight: 700
    lineHeight: 1.2
  h3-figure:
    fontFamily: Outfit
    fontSize: clamp(2.5rem, 5vw, 2.75rem)
    fontWeight: 700
  h4-eyebrow:
    fontFamily: Outfit
    fontSize: clamp(1rem, 3vw, 1.1rem)
    fontWeight: 400
    letterSpacing: 0.05ch
  sub-heading:
    fontFamily: Outfit
    fontSize: clamp(1.2rem, 4vw, 1.6rem)
    fontWeight: 400
  body-lg:
    fontFamily: Outfit
    fontSize: clamp(1.2rem, 4vw, 1.4rem)
    lineHeight: 1.4
  body:
    fontFamily: Outfit
    fontSize: clamp(1rem, 2vw, 18px)
    fontWeight: 400
    lineHeight: 1.4
    letterSpacing: -0.01em
  nav:
    fontFamily: Outfit
    fontSize: clamp(0.6rem, 3vw, 0.8rem)
    fontWeight: 400
    letterSpacing: 0.3ch
  button:
    fontFamily: Outfit
    fontSize: clamp(0.88rem, 3.5vw, 1rem)
    lineHeight: 1.75ch
  price:
    fontFamily: Outfit
    fontSize: clamp(2rem, 5vw, 2.75rem)
    lineHeight: 0.75
rounded:
  none: 0px                   # --def-border-radius / --min-border-radius / --button-border-radius
  form: 6px                   # --form-field-border-radius
  full: 9999px                # iconos circulares de .contact-list
spacing:
  layout-max: 1500px          # --layout-max-width
  content: 40rem              # theme.json contentSize
  wide: 60rem                 # theme.json wideSize
  reading: 50rem              # .max-reading-width
  gutter-x: clamp(1rem, 5.5vw, 8rem)          # --def-layout-x-padding
  section-y: clamp(5rem, 15vw, 10rem)         # --default-section-vert-padding
  block-y: clamp(5rem, 15vw, 6rem)            # --default-y-padding
  card: clamp(2rem, 5vw, 3rem)                # --default-card-padding
  button-y: 1.3ch
  button-x: 2.5ch
  header-desktop: 60px
  header-mobile: 45px
  above-header: 50px
motion:
  ui:
    duration: 300ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 1, 0.3, 1)   # --tr; botones y links
  ease-3:
    duration: 300ms
    timingFunction: cubic-bezier(0.25, 0, 0.3, 1)
  ease-out-5:
    duration: 600ms
    timingFunction: cubic-bezier(0, 0, 0, 1)
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    borderColor: "{colors.primary}"
    borderWidth: 2px
    rounded: "{rounded.none}"
    padding: 1.3ch 2.5ch
    typography: "{typography.button}"
    hoverBackgroundColor: "{colors.highlight}"
    hoverScale: 1.1
  button-primary-on-dark:
    backgroundColor: "#FFFFFF"
    textColor: "{colors.primary}"
    hoverBackgroundColor: "{colors.primary}"
    hoverTextColor: "#FFFFFF"
  button-outline:
    backgroundColor: transparent
    textColor: "{colors.primary}"
    borderColor: "{colors.primary}"
    backdropFilter: blur(15px)
  nav-cta:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    padding: 0.6ch 2ch
    minWidth: 120px
  card-decoration:
    decorationColor: "{colors.primary}"
    decorationWidth: 6px
    borderWidth: 0
    shadow: 0 25px 50px -12px rgba(0,0,0,0.15)
  card:
    backgroundColor: "#FFFFFF"
    borderColor: "{colors.light.card-border}"
    borderWidth: 1px
    rounded: "{rounded.none}"
    padding: "{spacing.card}"
  card-on-dark:
    backgroundColor: "{colors.dark.surface-raised}"
    rounded: "{rounded.none}"
  input:
    backgroundColor: "#FFFFFF"
    textColor: "#000000"
    borderColor: "{colors.form-border}"
    borderWidth: 2px
    rounded: "{rounded.form}"
    padding: 0.33rem 1.25rem
    focusBorderColor: "{colors.primary}"
  eyebrow-tag:
    textColor: "{colors.primary}"
    textTransform: uppercase
---

# Balanzia — Design System (tema `pictau`)

Extraído en dos pasadas: **código fuente** del tema (`tailwind/custom/**`, `tailwind.config.js`, `theme/theme.json`, `theme/inc/*.php`) y **estilos computados** de la home renderizada en `https://balanzia.dev/` (viewport 1953px). Los tokens reales viven en **custom properties CSS** (`all-themes.css`, `layout.css`, `font-styles.css`, `buttons.css`, `forms.css`), no en `theme.json` ni en la paleta de Tailwind (ver *Do's and Don'ts*).

## Overview

Web de producto B2B (informes financieros) con estética **editorial y sobria**: titulares enormes en Outfit bold con la palabra clave en naranja, mucho espacio vertical, cabecera fina con navegación en mayúsculas muy espaciadas y un único CTA naranja sólido. La home **alterna secciones** crema (`#F7F5F0`), gris casi negro (`#252525`), blanco y, puntualmente, naranja de bloque completo (`.bg-dark-2`). Las capturas de producto (dashboards Qlik en perspectiva) aportan el azul; la interfaz en sí es neutra + naranja. Esquinas **rectas** en todo salvo inputs. Movimiento rico (GSAP, split-text, WebGL de puntos) con micro-interacciones contenidas.

El sistema funciona por **temas de sección**: cada bloque lleva `.theme-color-light` o `.theme-color-dark` (más modificadores `.bg-light-2`, `.bg-light-3`, `.theme-color-white`, `.bg-dark-2`, `.bg-lighter`, `.bg-transparent`), que reasignan variables de texto, títulos, botones, tags y cards. El modo oscuro global usa la clase `.dark` en `<html>` (heredado de la config de Tailwind; no construir sobre él sin validarlo).

## Colors

- **Primary / naranja `#FF6F00`** (`--main-color`): titulares resaltados (`<em>` dentro de h1–h4 y p), eyebrows, links, fondo de botón, foco de inputs, iconos y secciones de acento. Es *el* color de marca de la interfaz (FluentBooking lo replica como `#fe6c00`).
- **Neutros cálidos**: texto `#343434`, fondo crema `#F7F5F0`, variantes `#F7F5F2` y blanco.
- **Casi negros** `#211E1C` (CTA en contenido) y `#100F0F` (hover de botones en tema claro).
- **Tema oscuro**: fondo `#252525`; cards translúcidas `rgba(255,255,255,.09)`; cabeceras de página con degradado `174deg #15212E → #1E4167`; texto y títulos blancos; botón blanco con texto naranja. Footer `#272727` con velo negro degradado.
- **Navy `#315D9E`** (`--brand-color-rgb`): acento secundario, casi sin uso en CSS (una card). Encaja con los dashboards y el material de vídeo.
- **Bordes**: `rgba(0,0,0,.1)` en claro, `rgba(255,255,255,.1)` en oscuro; líneas `#EBEBEB`.
- **Overlays**: degradados negros (`--dark-overlay-*`) sobre imagen/vídeo.

## Typography

- **Una sola familia: Outfit** (geométrica sans), autoalojada en woff2. En la home solo se cargan **400 y 700** (el 900 está declarado pero no se usa). Fallback `Helvetica, Arial, sans-serif`.
- Hero slider: h1 a 96px en desktop, peso 700, blanco sobre vídeo/imagen.
- h1/h2 de sección: hasta 72px (`clamp(2.5rem, 6vw, 4.5rem)`), 700, tracking −0.02em, interlineado ajustado (~0.92), `text-wrap: balance` (desactivado <530px).
- **h1 y h2 comparten la misma regla** (`font-styles.css`, `h1, h2 { … }`): el h2 es el titular normal de cada sección y mide lo mismo que el h1. Variantes por clase en h1/h2: `.smaller` (`clamp(1.6rem, 2vw, 2.75rem)`) y `.smaller-2` (`clamp(1.3rem, 1.8vw, 3.3rem)`). En h3: `.bigger` (hasta 2.75rem), `.medium` (1.4–1.6rem, line-height 1.2), `.smaller` (1.45–1.5rem, line-height 1.2; títulos de cards numeradas y planes) y `.figure` (cifras, hasta 2.75rem).
- Patrón firma: frase en gris oscuro con **la parte clave en `<em>` naranja** (sin cursiva).
- Eyebrow `.header-tag`: mayúsculas, naranja, mismo cuerpo que el párrafo, `margin-bottom: 2ch`.
- h4 como etiqueta: mayúsculas, tracking 0.05ch.
- Párrafos 16–22px (fluido), interlineado 1.4, tracking −0.01em; `<strong>` a 700.
- Navegación: ~12.8px, mayúsculas, tracking 0.3ch.
- Iconos: fuente propia `pictauicons` (`.pcticon-*`, glifos tipo Font Awesome).

## Layout

- Ancho máximo 1500px; padding lateral fluido `clamp(1rem, 5.5vw, 8rem)`.
- Ritmo vertical generoso: secciones `clamp(5rem, 15vw, 10rem)`.
- Contenido Gutenberg: `contentSize 40rem`, `wideSize 60rem`; lectura de posts 50rem.
- Cards con padding `clamp(2rem, 5vw, 3rem)`; gaps derivados de `--card-padding` (filas ×2.5).
- Cabecera 60px desktop / 45px móvil (+50px de top-bar opcional que se oculta al hacer scroll, `.scrolledHeader`). Logo 190px / 160px.
- Container queries (`@tailwindcss/container-queries`) en footer y precios.
- Footer: rejilla `auto-fit minmax(240px, auto)`, texto blanco al 80%, bloques glass (`rgba(255,255,255,.035)` + `blur(10px)`).

## Elevation & Depth

Plano. Botones con sombra pequeña negra al 40% que crece en hover (`shadow-lg slate-700/40`). Submenús con sombra multicapa muy difusa (`--submenu-shadow`). La profundidad viene de la alternancia de fondos, los overlays, `backdrop-filter: blur` y las capturas en perspectiva. `--heading-shadow: none`.

## Shapes

**Radio 0 en todo**: botones, cards, tags, quotes. Excepciones: inputs a 6px e iconos circulares de contacto. Bordes de 1px en cards y de 2px en botones e inputs.

## Motion & Micro-interactions

- Transición estándar de interfaz: `all 300ms cubic-bezier(0.2, 1, 0.3, 1)` (salida rápida y frenada larga).
- Botones: `scale: 1.1` en hover + cambio de fondo; botones de menú solo 1.02.
- Links de contenido: subrayado que crece desde el centro (`background-size` 0 → 100%) y opacidad 0.6.
- Escala de easings en `animations.css`: `--ease-3`, `--ease-out-3`, `--ease-out-5`, `--ease-in-out-3`.

### Animaciones: primero los módulos del tema

**Regla:** antes de escribir una animación nueva, usa un módulo existente de `javascript/modules/` configurado por atributos `data-*` desde el editor o el PHP. Solo si ninguno cubre el caso, crea un módulo nuevo reutilizable en `javascript/modules/`, siguiendo el mismo patrón: GSAP + ScrollTrigger, configuración por `data-<id>_<prop>` leída con `getConfigByAtt()` de `attributesToConfigObj.js`, e import en `javascript/script.js`. Nada de JS en línea en plantillas ni de librerías de animación nuevas (GSAP, ScrollTrigger, CustomEase, SplitType, Splide, Swiper y Lenis ya están en el bundle).

**`animation_any.js`** es el componente por defecto para animar texto y bloques al entrar en pantalla:

```html
<h2 data-anim_any="slideFromBottom" data-anim_any_whattoanim="words" data-anim_any_stagger="0.08">…</h2>
```

- Animaciones (`data-anim_any`): `slideFromBottom` (por defecto), `slideFromLeft`, `slideFromRight`, `slideFromTop`, `clippedFromBottom`, `blurIn`, `zoomIn,<escala>`, `zoomBounce,<escala>`, `rotateX,<grados>[,bottom]`, `reveal` (solo opacidad), `typewriter`, `cyclecontent` y `cyclecontentinline` (rotación de frases).
- Opciones (`data-anim_any_<opción>`): `whattoanim` (`self` · `chars` · `words` · `lines`), `duration` (1.5 por defecto), `stagger` (0.1), `delay`, `triggerstart`, `autoplay`, `nextanim` (encadenar con otro selector), `after` (conserva su disparador por scroll, pero nunca arranca antes de que otro elemento lleve X s animándose: para elementos posteriores en el orden de lectura que pueden entrar en pantalla antes de que les llegue la cadena; admite varias opciones con media query, `"(min-width: 1100px) .a, 0; .b, 0.3"`, cuando el orden cambia con el layout), `matchmedia` (desactivar según el viewport), `slideamount`, `scalestart`, `holdtime`, `cyclecontentanim`, `cyclecontentrandom`, `fixedwords`, `cursorchar` y `cursorblink`.
- Es accesible: el texto partido se duplica en un `<span>` oculto para lectores de pantalla y la parte animada lleva `aria-hidden`. No lo reimplementes por tu cuenta con SplitType.

**Otros módulos activos en `script.js`:**

| Necesidad | Módulo | Cómo se activa |
| --- | --- | --- |
| Cifras que cuentan | `animation_counter.js` | `.pct-counter` > `.pct-counter-number` |
| Cinta infinita de logos/texto | `marquee.js` | `data-marquee` |
| Scroll horizontal fijado | `scrollTriggerHorizontal.js` | `data-scrollhorizontal` |
| Fondo de puntos conectados (WebGL) | `webgl_dots_connected_anim.js` | `data-webgldots` |
| Slider de cabecera | `hero_slider.js` | shortcode `[hero-slider]` (`data-heroslider`) |
| Testimonios en carrusel | `testimonials-splide.js` | `data-testimonials` |
| FAQs desplegables | `faqs.js` | `.pct-faqs.collapsable .faq` |
| Vídeo al hacer clic | `video-trigger.js` | `.video-trigger` |
| Carrusel de producto | `swiper-product-showcase.js` | contenedor del showcase |
| Filtro de rejilla de logos | `logosGridFilter.js` | `.logos-grid` + `data-filter` |
| Smooth scroll y anclas | `smooth_scroll.js`, `scrollToAName.js` | global |

En `javascript/modules/` hay más módulos que hoy no se importan (`animation_float`, `parallax*`, `scrollTrigger_pin`, `image_mask_animated`, `effect_stroke_chars`, `stickysection`…). Si encajan, reactívalos descomentando su import en `script.js` antes de escribir uno nuevo.

- Cualquier animación nueva debe respetar `prefers-reduced-motion` y no animar propiedades que provoquen layout (anima `transform` y `opacity`).

## Voice & Content Strategy

Español peninsular, directo y orientado a beneficio ("La plataforma que genera informes financieros profesionales"). Eyebrows en forma de pregunta ("¿QUÉ ES BALANZIA?"). Negritas para conceptos clave (rentabilidad, equilibrio, valor…). CTAs cortos ("RESERVAR DEMO", "Ver ejemplo de informe").

## Components

- **Botón primario** (`.wp-element-button`): naranja sólido, texto blanco, borde 2px del mismo color, sin radio, padding `1.3ch 2.5ch`; hover a casi negro y escala 1.1. En tema oscuro se invierte (blanco/naranja → naranja/blanco). Variantes: `.outline` (transparente + blur), `.big`, con icono SVG (grid), PDF/descarga con icono animado.
- **CTA de navegación** (`.menu-bt`): botón naranja compacto, min-width 120px.
- **Navegación desktop**: items en mayúsculas espaciadas con hover de fondo inset; megamenús blancos con sombra difusa, mínimo 280px.
- **Cabeceras de página** (la primera sección de cada plantilla):
  - **Home:** `.slider.anim-intro.transparent-header` con `[hero-slider]` (`hero_slider.js`, fundido de 3.2s y 7.5s por slide), vídeo de fondo, `h1.hero-header` a 96px en blanco con `<em>` naranja, entradilla con verbos en `<strong>` y dos CTAs (primario + outline blanco).
  - **Landing** (empresas, asesorías, demo): `header.entry-header.slider.transparent-header.has-bg.no-bg-img.theme-color-dark` a sangre (~490px), con imagen, `--dark-overlay-header` y titular de dos líneas (marca en naranja, segmento en blanco). Sin botones.
  - **Comercial clara** (precios, partners, add-ons): `header.entry-header.no-bg-img` con `data-webgldots` (`color` y `linecolor` `#ff6f00`, `density` 4, `speed` 0.5, `dotsize` 1.5) sobre crema y titular centrado con la segunda línea en `<em>`.
  - **Legal:** la misma red sobre `has-bg.no-bg-img` y titular de una línea. ⚠ `has-bg` añade `text-shadow` a los títulos y ensucia el texto oscuro: quitar `has-bg` o limitar la sombra a `.has-bg:not(.no-bg-img)`.
  - **Blog y categorías:** `home.php`/`archive.php`; el `h1` es `sr-only` y la página abre con el post destacado.
  - **Artículo:** `content-single.php`; `header.has-bg.only-img` actúa de espaciador de 120px y el título (categoría, `h1`, fecha y tiempo de lectura, imagen destacada) va a 50rem.
  - Las páginas oscuras con imagen llevan `transparent-header`, que vuelve el masthead transparente con el logo y el menú en blanco.
- **Card** (`.card`, `.pct-card`): fondo blanco o del tema, borde 1px al 10%, sin radio, padding fluido. Sobre oscuro: `.bg-lighter` translúcido sin borde.
  - **En uso en la web** (18 páginas revisadas): `decoration-left` (33 cards) y `decoration-top` (26): barra `::before` de 6px en `--main-color`; la card pierde el borde. Se combinan con `shadow` (13; `0 25px 50px -12px rgba(0,0,0,.15)`), `small` (notas, padding ×0.4) y el tema propio de la card (`theme-color-dark`, `bg-lighter`, `bg-dark-2`, `bg-light-3`).
  - **Numeradas:** contenedor `pct-grid-4cols ordered-group zero-prefix num-on-top` + cards `decoration-top` con `h3.smaller.ordered-item`. El contador CSS `pct-counter` pinta 01, 02… a ~48px en naranja; no escribir los números a mano.
  - **Contadores:** `card decoration-top counter-item bg-lighter` en sección oscura, con la cifra en `h2.figure.pct-counter-number` (72px, naranja) animada por `animation_counter.js`.
  - **Disponibles en `cards.css` sin uso hoy:** `bordered`, `transparent`, `padd-min`, `media-img`, `media-left`, `media-bg-glassy`, `full-width`, `border-gradient`, `.hero-image` (`align-*`, `has-bg`, `rotate-x`), `.is-card-icon`, `.card.cta`, `.icon-card-pinned`, `.address-card`, `.slider-card`, `.os-window`. Validar con diseño antes de usarlas.
- **Tags** (`.header-tag`, tags de card): texto naranja; en oscuro, fondo naranja al 20%.
- **Formularios** (CF7): borde 2px `#767A7F`, radio 6px, foco naranja, fondo amarillo claro si no es válido.
- **Precios** (`.price-table`): rejilla de planes con **`grid-template-rows: subgrid`** (`layout.css`, bloque `PRICE TABLE WITH SUBGRIDS`). El padre declara `grid-template-rows: 1fr min-content min-content`; cada `.card` hace `display: grid; grid-row: span 4; grid-template-rows: subgrid; row-gap: .5rem`, así que título (`h3.smaller.ordered-item`), descripción, `.footer` del precio y botones quedan alineados por fila en todas las cards aunque los textos midan distinto (verificado en `/precios/`). Todas las cards deben tener **los mismos 4 hijos en el mismo orden**; si falta uno, se rompe la alineación (déjalo vacío). La cuarta fila es implícita (`auto`); si se toca, declara 4 pistas. Cifra `.price-value` 2–2.75rem con line-height 0.75. Variantes: `.add-on` (prefijo con `--numberedLabel`) y `.price-table-nested` (1 columna por debajo de 1005px).
- **Lista con check** (`.has-tic-icon`): glifo `\f00c` en el color de tag.
- **Contact list**: iconos automáticos según `href` (mailto, tel, maps, web) en círculo naranja.
- **Testimonios** (Splide), **FAQs**, **hero slider** (`[hero-slider]`, CPT `slide`), comparador de imágenes, vídeo con botón play naranja.

## Do's and Don'ts

- **Do** usar `var(--main-color)` y las variables de tema, nunca hex sueltos.
- **Do** animar con `data-anim_any` y el resto de módulos de `javascript/modules/` antes que con código nuevo.
- **Do** resaltar la idea clave del titular con `<em>` (se pinta en naranja, sin cursiva).
- **Do** envolver cada sección en `.theme-color-light` o `.theme-color-dark` para que hereden botón, tag y texto correctos, y alternar fondos para marcar ritmo.
- **Do** mantener las esquinas rectas y el aire vertical.
- **Don't** usar clases BEM (`__`, `--`); solo guion medio.
- **Don't** usar Tailwind en código nuevo: ni utilidades en las plantillas PHP (`class="flex px-4 …"`) ni `@apply` en el CSS. Escribe CSS plano en `tailwind/custom/components/<nombre>.css`, con nesting nativo y las custom properties de este documento. El tema todavía compila con Tailwind 3.4 y conserva unas 170 `@apply` y algunas utilidades en PHP heredadas: no añadas más, y cuando toques un componente, sustitúyelas por CSS plano.
- **Don't** escribir animaciones a medida si un módulo del tema lo resuelve (ver *Animaciones: primero los módulos del tema*).
- **Don't** fiarse de `theme.json`: su paleta (rojo `#b91c1c`, verde `#15803d`, azul `#0369a1`) es la del boilerplate `_tw` y no representa la marca.
- **Don't** usar la escala `brand-*` de Tailwind (verde agua `#27B294`…), los `backgroundImage` `gradient-A` / `gradient-footer*` (rosa/rojo), `--heading-gradient` (cian/rosa) ni `shadow-card` (rojo): son restos de otro proyecto.
- **Peso 300 inexistente**: el CSS pide 300 en párrafos, h4 y eyebrows (y 500 en el footer), pero solo se cargan 400/700, así que se ven a 400. Este documento recoge el peso que se ve de verdad. Si se quiere ese contraste, hay que añadir los woff2 de 300 y 500.
- **Color de marca**: `CLAUDE.md` dice que el color principal es el navy `rgb(49,93,158)`, pero la interfaz renderizada usa el naranja como primario. Aquí el navy figura como secundario.
