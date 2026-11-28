# Guía de diseño — hugocecilia.com

Documento de referencia del portfolio de Hugo Cecilia Hellín: qué páginas hay, qué contiene cada
sección, cómo se comporta cada elemento interactivo, qué tokens de diseño se usan, dónde vive cada
componente y cómo se edita el contenido.

- **Stack:** Astro (salida estática) + TypeScript + Tailwind CSS v4. React solo para la demo FDIR.
- **Idiomas:** inglés (`/en/`) y español (`/es/`). Cada página existe en los dos.
- **Despliegue:** Cloudflare Worker con assets estáticos (`wrangler.jsonc`, `worker/index.js`).

---

## 1. Mapa del sitio

```
hugocecilia.com
│
├── /                          → redirección automática a /en/ o /es/
│
├── /en/  ·  /es/              → portada (home)
│     ├── #about               Sobre mí
│     ├── #timeline            Trayectoria profesional
│     ├── #projects            Proyectos
│     ├── #experience          Experiencia
│     ├── #education           Formación
│     ├── #skills              Habilidades
│     └── #contact             Contacto
│
├── /en/projects/asterion-one/  ·  /es/projects/asterion-one/   → caso de estudio Asterion One
├── /en/projects/padeliox/      ·  /es/projects/padeliox/       → caso de estudio Padeliox
│
├── /404.html                  → página de error bilingüe (cualquier ruta inexistente)
├── /cv/CvHugoCecilia.pdf      → CV en inglés
├── /cv/CvHugoCecilia_ES.pdf   → CV en español
├── /sitemap-index.xml         → sitemap (generado)
└── /robots.txt

www.hugocecilia.com/*  ──301──▶  hugocecilia.com/*      (lo hace worker/index.js)
```

---

## 2. Páginas

### 2.1 `/` — redirección por idioma
Archivo: `src/pages/index.astro`

- Script en línea: si el visitante eligió idioma antes (`localStorage.lang`), usa ese; si no, mira
  `navigator.languages` (primer `es*` → `/es/`, primer `en*` → `/en/`). Por defecto `/en/`.
- Sin JavaScript: `<meta http-equiv="refresh">` a `/en/` tras 1 s y dos enlaces visibles.
- `noindex`; canonical y hreflang apuntan a `/en/` y `/es/`.

```
┌──────────────────────────────┐
│                              │
│      English · Español       │   (solo se ve un instante o sin JS)
│                              │
└──────────────────────────────┘
```

### 2.2 `/en/` y `/es/` — portada
Archivo: `src/pages/[lang]/index.astro`

**Escritorio (≥1024 px): dos columnas.** La izquierda es fija (sticky) y nunca supera la altura de
la ventana; la derecha hace scroll.

```
┌──────────────────────────────────────────────────────────────────────────┐
│ ● STATUS: NOMINAL · OPEN TO WORK · MADRID · 13:37:35 CET      (barra fija)│
├───────────────────────────────┬──────────────────────────────────────────┤
│ [foto]                        │ ABOUT ───────────────────────────────    │
│ Hugo Cecilia Hellín           │ 3 párrafos                               │
│ JUNIOR SOFTWARE ENGINEER      │                                          │
│ Frase de valor                │ CAREER PATH ─────────────────────────    │
│                               │ ○────────○────────○────────◉ (ahora)     │
│ [Descargar CV] [Ver en esp.]  │ DAW     Getecom   York SJ   Buscando     │
│ GitHub · LinkedIn · Email     │                                          │
│                               │ PROJECTS ────────────────────────────    │
│ 01 ── ABOUT                   │ ┌ Asterion One (destacado) ──────────┐   │
│ 02 ── PATH                    │ └ Leer caso · Código ────────────────┘   │
│ 03 ── PROJECTS                │ ┌ Padeliox (destacado) ──────────────┐   │
│ 04 ── EXPERIENCE              │ └ Leer caso · Código ────────────────┘   │
│ 05 ── EDUCATION               │                                          │
│ 06 ── SKILLS                  │ EXPERIENCE · EDUCATION · SKILLS          │
│ 07 ── CONTACT                 │ CONTACT (tarjeta con 3 botones)          │
│   (columna sticky)            │ footer                                   │
└───────────────────────────────┴──────────────────────────────────────────┘
```

**Móvil (<1024 px): una columna.** El índice de secciones se oculta; la cabecera (foto, nombre,
botones, enlaces) va arriba y después todas las secciones en orden.

```
┌──────────────────────┐
│ ● STATUS … (scroll→) │
├──────────────────────┤
│ [foto]               │
│ Hugo Cecilia Hellín  │
│ ROL                  │
│ Frase                │
│ [Descargar CV]       │
│ [View in English]    │
│ GitHub LinkedIn Mail │
│ ABOUT …              │
│ PATH (vertical)      │
│ │ ○ DAW              │
│ │ ○ Getecom          │
│ │ ○ York St John     │
│ │ ◉ Buscando trabajo │
│ PROJECTS …           │
│ …                    │
└──────────────────────┘
```

Secciones de la columna derecha:

| Sección | id | Contenido | Datos |
|---|---|---|---|
| Sobre mí | `#about` | 3 párrafos de perfil | `about` en `src/data/content.{en,es}.ts` |
| Trayectoria | `#timeline` | Línea de tiempo DAW → Getecom → York St John → Buscando trabajo | `src/data/timeline.ts` |
| Proyectos | `#projects` | Tarjetas (destacados primero): contexto, resumen, 4 logros, tecnologías, enlaces | `projects` en `content.{en,es}.ts` |
| Experiencia | `#experience` | Getecom, prácticas feb–jun 2025 | `experience` |
| Formación | `#education` | York St John (BSc, First Class) e Instituto Nebrija (CFGS DAW) | `education` |
| Habilidades | `#skills` | Lenguajes, frameworks, herramientas, idiomas (chips) | `skills` en `src/data/shared.ts` + `spoken` |
| Contacto | `#contact` | Tarjeta con correo, LinkedIn y CV | textos en `src/i18n/ui.ts` |

También incluye datos estructurados JSON-LD (`Person`) para buscadores.

### 2.3 `/[lang]/projects/asterion-one/` — caso de estudio Asterion One
Archivo: `src/pages/[lang]/projects/asterion-one.astro` · datos: `asterion` en `content.{en,es}.ts`

```
┌────────────────────────────────────────────────────────┐
│ ← Volver al portfolio                  🌐 View in English │
│ CONTEXTO (TFG 2025–2026)                                 │
│ Asterion One                                             │
│ Subtítulo · [chips de tecnologías] · [Ver repositorio]   │
│ 01 · EL PROBLEMA        2 párrafos                       │
│ 02 · ARQUITECTURA       diagrama SVG de 4 capas          │
│                         + 4 tarjetas (una por capa)      │
│ 03 · DECISIONES CLAVE   lista numerada (4)               │
│ 04 · PRUÉBALO           demo FDIR interactiva (React)    │
│ 05 · RESULTADOS         5 tarjetas de métricas + nota    │
│ [← Volver]                          [Ver repositorio]    │
└────────────────────────────────────────────────────────┘
```

### 2.4 `/[lang]/projects/padeliox/` — caso de estudio Padeliox
Archivo: `src/pages/[lang]/projects/padeliox.astro` · datos: `padeliox` en `content.{en,es}.ts`

```
┌────────────────────────────────────────────────────────┐
│ ← Volver al portfolio                  🌐 View in English │
│ CONTEXTO (proyecto final CFGS, 2025)                     │
│ Padeliox · subtítulo · [chips] · [Ver repositorio]       │
│ 01 · EL PROBLEMA          2 párrafos                     │
│ 02 · ARQUITECTURA         4 tarjetas (front, API, BD, pagos) │
│ 03 · MODELO DE DATOS      diagrama E-R en SVG            │
│                           users ─1:N─ reservations ─N:1─ courts │
│                                         ┆ 0..1                 │
│                                  Stripe PaymentIntent          │
│ 04 · CASOS DE USO         Jugador | Organizador          │
│ 05 · FLUJO DE PAGO        5 pasos numerados              │
│ 06 · DECISIONES CLAVE     4 decisiones                   │
│ 07 · PRUEBAS              3 puntos (manuales, honestos)  │
│ 08 · RESULTADOS           4 métricas + lecciones         │
│ [← Volver]                          [Ver repositorio]    │
└────────────────────────────────────────────────────────┘
```

### 2.5 `/404.html` — error bilingüe
Archivo: `src/pages/404.astro`. Cloudflare la sirve para cualquier ruta que no existe
(`not_found_handling: "404-page"`).

```
┌─────────────────────────────────────────────┐
│ ● ERROR 404 · LOS                           │
│ Signal lost              │ Señal perdida     │
│ This page doesn't exist… │ Esta página no…   │
│ [← Return to base]       │ [← Volver a la base] │
└─────────────────────────────────────────────┘
```

---

## 3. Elementos interactivos

| Elemento | Dónde | Comportamiento |
|---|---|---|
| **Reloj de la barra de estado** | `src/components/StatusBar.astro` | Muestra la hora de Madrid (`Europe/Madrid`, CET/CEST) y se actualiza cada segundo con `Intl.DateTimeFormat`. El punto verde parpadea; con `prefers-reduced-motion` no se anima. La barra es fija arriba y en móvil se desplaza horizontalmente si no cabe. |
| **Cambio de idioma** | `Sidebar.astro` (portada) y cabecera de cada caso de estudio | Enlaza a la misma página en el otro idioma. Guarda la elección en `localStorage.lang` para que `/` la recuerde. |
| **Descarga del CV** | `Sidebar.astro` y tarjeta de contacto | `/es/` descarga el CV en español y `/en/` el inglés (`cvFile` en `src/i18n/ui.ts`). Atributo `download`. |
| **Índice de secciones (nav)** | `Sidebar.astro` (solo ≥1024 px) | Enlaces a las anclas. Un `IntersectionObserver` marca con `aria-current` la sección visible: la línea se alarga y se pinta de turquesa. |
| **Enlaces sociales** | `Sidebar.astro` | GitHub y LinkedIn (`rel="me"`). |
| **Correo ofuscado** | `src/components/EmailLink.astro` | La dirección no aparece en el HTML: se guarda invertida en `data-*` y se monta como `mailto:` con JavaScript. Sin JS se muestra `hugo.cecilia.hellin [at] gmail [dot] com`. |
| **Demo FDIR** | `src/components/FdirDemo.tsx` (isla React, `client:visible`) | Simula la máquina de estados del software de vuelo de Asterion One: **Inyectar fallo** (NOMINAL→SAFE; en SAFE cuenta reinicios del watchdog; más de 3 → CRITICAL), **Recuperar** (SAFE→NOMINAL; CRITICAL→BOOT→NOMINAL), **Reiniciar**. El estado se anuncia con `aria-live`; el registro de eventos usa tiempo de misión `T+mm:ss`. |
| **Línea de tiempo** | `src/components/Timeline.astro` | Lista ordenada (`<ol>`). Horizontal desde 640 px, vertical en móvil. La entrada con `current: true` va resaltada, con `aria-current="step"` y punto pulsante (estático con movimiento reducido). Las entradas pueden enlazar a un caso de estudio. |
| **Diagramas SVG** | `ArchitectureDiagram.astro`, `ErDiagram.astro` | SVG en línea con `<title>`/`<desc>` accesibles. En pantallas estrechas el contenedor hace scroll horizontal y se puede enfocar con el teclado. |
| **Enlace "Saltar al contenido"** | `src/layouts/Base.astro` | Primer elemento enfocable; visible al tabular. |

---

## 4. Tokens de diseño

Definidos en `src/styles/global.css` (bloque `@theme` de Tailwind v4). Se usan como clases
(`bg-bg`, `text-muted`, `border-line`, `text-accent`…) o como variables CSS (`var(--color-accent)`).

### Colores (tema oscuro único)

| Token | Valor | Uso |
|---|---|---|
| `--color-bg` | `#0b0f14` | Fondo de página |
| `--color-surface` | `#10161d` | Tarjetas, botones |
| `--color-surface-2` | `#151d26` | Cajas de los diagramas |
| `--color-line` | `#1f2a35` | Bordes y separadores |
| `--color-ink` | `#e6edf3` | Texto principal |
| `--color-muted` | `#9fb0bf` | Texto secundario (contraste AA sobre el fondo) |
| `--color-dim` | `#7d8e9e` | Etiquetas, metadatos |
| `--color-accent` | `#2dd4bf` | **Único color de acento** (turquesa): enlaces, estado, botón primario |
| `--color-accent-soft` | `#2dd4bf1f` | Fondo del hito actual |
| `--color-warn` | `#fbbf24` | Estado SAFE, claves primarias, notas |
| `--color-danger` | `#f87171` | Estado CRITICAL, 404 |

### Tipografía
- **Sans** (`--font-sans`): fuentes del sistema (`system-ui`, Segoe UI, Roboto…). Sin fuentes web, para que cargue rápido.
- **Mono** (`--font-mono`): `ui-monospace`, Cascadia Code, Consolas… Para etiquetas, estado, chips y botones: es la firma "mission control".
- Etiquetas: mono, 0.72–0.8 rem, MAYÚSCULAS, `letter-spacing` 0.12–0.16 em.
- Nombre: 2.25–3 rem, negrita. Cuerpo: 1–1.05 rem, `line-height` 1.65.

### Espaciado
- Escala de Tailwind (1 unidad = 0.25 rem).
- Entre secciones de la portada: `mt-24` (6 rem). Entre secciones de los casos: `mt-16`.
- Padding de tarjeta: `p-5`–`p-7`. Radio: tarjetas 0.75 rem, botones 0.5 rem, chips redondos del todo.
- Ancho máximo: portada `max-w-6xl`, casos de estudio `max-w-4xl`.

### Breakpoints
| Breakpoint | Qué cambia |
|---|---|
| `< 640 px` | Línea de tiempo vertical; botones apilados si no caben |
| `≥ 640 px` (`sm`) | Línea de tiempo horizontal; rejillas de 2 columnas en los casos |
| `≥ 1024 px` (`lg`) | Portada en dos columnas, columna izquierda sticky, índice visible |
| `lg` y altura `≤ 860 px` | Columna izquierda compacta: foto más pequeña, menos espaciado |
| `lg` y altura `≤ 680 px` | Se oculta la foto para que CV e idioma sigan visibles |

### Movimiento y accesibilidad
- `prefers-reduced-motion`: se desactivan animaciones, transiciones y scroll suave; los puntos pulsantes quedan estáticos.
- Foco visible: contorno turquesa de 2 px (`:focus-visible`).
- HTML semántico (`header`, `nav`, `main`, `section` con `aria-labelledby`, listas ordenadas).
- `lang` correcto en cada página y en los enlaces al otro idioma.

---

## 5. Componentes y archivos

```
src/
├── i18n/ui.ts                    Textos de interfaz EN/ES, useTranslations(), cvFile
├── data/
│   ├── content.en.ts / .es.ts    Contenido por idioma (about, projects, experience,
│   │                             education, skills, asterion, padeliox)
│   ├── shared.ts                 Nombre, enlaces, URLs de repos, skills comunes
│   ├── timeline.ts               Entradas de la línea de tiempo
│   ├── types.ts                  Tipos TypeScript del contenido
│   └── index.ts                  getContent(lang)
├── layouts/Base.astro            <head> (SEO, Open Graph, hreflang, favicon), barra de estado,
│                                 enlace "saltar al contenido"
├── components/
│   ├── StatusBar.astro           Barra superior con reloj de Madrid
│   ├── Sidebar.astro             Columna izquierda: identidad, CV, idioma, enlaces, índice
│   ├── Timeline.astro            Línea de tiempo
│   ├── ProjectCard.astro         Tarjeta de proyecto
│   ├── EmailLink.astro           Enlace de correo ofuscado
│   ├── Icon.astro                Iconos SVG (github, linkedin, mail, download…)
│   ├── ArchitectureDiagram.astro Diagrama de 4 capas de Asterion One
│   ├── ErDiagram.astro           Diagrama E-R de Padeliox
│   └── FdirDemo.tsx              Demo interactiva (React)
├── pages/
│   ├── index.astro               Redirección por idioma
│   ├── 404.astro                 Error bilingüe
│   └── [lang]/
│       ├── index.astro           Portada
│       └── projects/
│           ├── asterion-one.astro
│           └── padeliox.astro
└── styles/global.css             Tailwind + tokens + clases base (.btn, .chip, .card, .label…)

scripts/assets.mjs   Genera foto WebP/JPG, imágenes Open Graph y favicons PNG (antes de cada build)
assets/photo-source.jpg   Foto original
public/              favicon.svg, robots.txt, cv/*.pdf (y los archivos generados)
worker/index.js      Redirección www → dominio raíz y cabeceras de seguridad
wrangler.jsonc       Configuración de Cloudflare (dominios, assets, 404)
```

Clases reutilizables (en `global.css`): `.label`, `.section-title`, `.chip`, `.card`, `.btn`,
`.btn-primary`, `.link-accent`.

---

## 6. Cómo editar el contenido

| Quiero cambiar… | Archivo | Notas |
|---|---|---|
| Textos de "Sobre mí", proyectos, experiencia, formación | `src/data/content.en.ts` y `content.es.ts` | Cambia siempre los dos idiomas. |
| Etiquetas de la interfaz (botones, títulos de sección, 404…) | `src/i18n/ui.ts` | Mismas claves en `en` y `es`. |
| Línea de tiempo | `src/data/timeline.ts` | Un objeto por hito; ver README → "Editing the timeline". |
| Añadir un proyecto | `projects` en `content.{en,es}.ts` | Para tener página propia, añade `caseStudy: 'projects/<slug>/'` y crea `src/pages/[lang]/projects/<slug>.astro`. |
| Caso de estudio Asterion / Padeliox | `asterion` / `padeliox` en `content.{en,es}.ts` | Problema, capas, decisiones, resultados… |
| Habilidades | `skills` en `src/data/shared.ts` (idiomas hablados en `content.*`) | |
| Enlaces (GitHub, LinkedIn, correo, repos) | `src/data/shared.ts` | El correo se monta en el navegador; no lo pongas en HTML a mano. |
| CV | Sustituye `public/cv/CvHugoCecilia.pdf` (EN) y `public/cv/CvHugoCecilia_ES.pdf` (ES) | Mismo nombre de archivo. |
| Foto | Sustituye `assets/photo-source.jpg` | El build genera `public/img/hugo.webp` y `.jpg` (400 px). |
| Imagen al compartir (Open Graph) | `scripts/assets.mjs` | Textos de `og-en.png` / `og-es.png`. |
| Colores, tipografía | `src/styles/global.css` (`@theme`) | |

Después de editar:

```bash
npm run dev      # vista previa en http://localhost:4321
npm run build    # comprobar que compila
npm run deploy   # publicar en hugocecilia.com
```

---

## 7. Comprobación responsive

Capturas en `docs/screenshots/` (portada a 1280×650, 1440×720, 1536×730, 1920×900 y 1920×1080,
y móvil a 375×812). En todas, los botones **Descargar CV** y **cambio de idioma** se ven sin hacer scroll.
