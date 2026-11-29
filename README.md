# Portafolio personal

Sitio de portafolio de una sola página construido con Next.js 15, React 19, Tailwind CSS 3 y Framer Motion.
Todo el contenido vive en **un solo archivo** (`content/site.ts`), así que cualquier persona puede
clonar el repositorio, editar ese archivo y tener su propio portafolio sin tocar los componentes.

## Requisitos

- Node.js 20 o superior
- npm 10 o superior

## Puesta en marcha

```bash
npm install
npm run dev
```

Abre http://localhost:3000.

## Personalización (lo único que necesitas editar)

### 1. `content/site.ts`

| Bloque           | Qué contiene                                                                 |
| ---------------- | ---------------------------------------------------------------------------- |
| `meta`           | URL pública, descripción SEO, palabras clave e idioma en que escribes.        |
| `theme`          | Color de acento en modo claro y oscuro (hex).                                 |
| `person`         | Nombre, rol, bio, ubicación, correo, teléfono, foto, CV y disponibilidad.     |
| `socials`        | Enlaces externos (GitHub, LinkedIn, WhatsApp, sitio web...).                  |
| `experience`     | Puestos de trabajo con fechas `YYYY-MM`, logros y tecnologías.                |
| `projects`       | Proyectos con descripción, stack, enlaces y detalles opcionales.              |
| `skills`         | Grupos de habilidades (sin porcentajes inventados).                           |
| `education`      | Títulos y estudios.                                                           |
| `certifications` | Certificados con emisor y año.                                                |
| `languages`      | Idiomas y nivel.                                                              |
| `testimonials`   | Referencias reales. Vacío = la sección no se muestra.                         |

Reglas:

- Cualquier arreglo vacío (`[]`) oculta su sección y su enlace en el menú.
- Los años de experiencia se calculan solos a partir de la fecha más antigua de `experience`.
- Si un puesto no tiene `end`, se muestra como "Actualidad".
- Las fechas se formatean según el idioma de la página (por ejemplo "May 2025" o "Mayo 2025").

### 2. Archivos en `/public`

- `perfil.jpg`: tu foto. Actualiza `person.avatar` y `person.avatarSize` con las dimensiones reales.
- `cv/<tu-cv>.pdf`: tu CV. Actualiza `person.cvFile`.

### 3. Favicon y vista previa para redes

Se generan automáticamente a partir de tu nombre y color de acento:

- `/icon` usa tus iniciales (`app/icon.tsx`).
- `/opengraph-image` muestra nombre, rol y ubicación (`app/[locale]/opengraph-image.tsx`).

No necesitas diseñar imágenes.

### 4. Idiomas

El sitio se publica en español (`/es`) e inglés (`/en`). La raíz `/` redirige según, en este orden:

1. La elección manual del visitante (botón `EN` / `ES` del encabezado, guardada en la cookie `locale`).
2. El país: Latinoamérica ve español, el resto inglés. El país llega en una cabecera del proxy o CDN
   (`CF-IPCountry` de Cloudflare, `X-Vercel-IP-Country`, `CloudFront-Viewer-Country` o `X-Country-Code`
   si configuras GeoIP en nginx).
3. Si ninguna cabecera informa el país, el idioma del navegador (`Accept-Language`).

Dónde va cada cosa:

- `content/site.ts`: contenido en español.
- `content/site.en.ts`: su traducción. Experiencia y proyectos se enlazan por `id`. Si agregas algo en
  español y falta la traducción, `npm run build` falla y dice qué falta.
- `lib/labels.ts`: textos de la interfaz por idioma.
- `lib/i18n.ts`: lista de idiomas y países. Para otro idioma: agrégalo a `locales`, asigna sus países en
  `countryLocales`, traduce `labels` y crea `content/site.<idioma>.ts` (regístralo en `content/index.ts`).

## Estructura

```
app/                 Layout, página, favicon, imagen OG, robots y sitemap
components/layout/   Header (navegación + tema) y Footer
components/sections/ Hero, Experiencia, Proyectos, Habilidades, Formación, Referencias, Contacto
components/ui/       Piezas reutilizables (Reveal, ProjectCard, ThemeToggle...)
content/site.ts      TODO el contenido del sitio
lib/                 Etiquetas por idioma, formato de fechas y SEO
types/               Interfaces TypeScript del contenido
```

## PWA y actualización automática

- `app/[locale]/manifest.webmanifest/route.ts` genera el manifiesto de cada idioma desde el contenido; `app/icon.tsx` y `app/apple-icon.tsx` crean los iconos con tus iniciales y color de acento.
- `app/sw.js/route.ts` sirve el service worker con el identificador del build dentro. Páginas con red primero y respaldo en caché; estáticos con caché primero. Sin red se muestra lo último visto o `app/[locale]/offline/page.tsx`.
- `components/ui/PwaRegister.tsx` registra el service worker, consulta `/version` cada minuto y al volver a la pestaña. Si hay un build nuevo, muestra un aviso y recarga sola. También ofrece "Instalar" cuando el navegador lo permite y el botón de volver arriba.
- Cada `npm run build` genera un identificador nuevo (`next.config.ts`). Para fijarlo, define `BUILD_ID` al compilar.

## Scripts

```bash
npm run dev     # desarrollo
npm run build   # build de producción
npm run start   # servir el build
npm run lint    # ESLint
```

## Despliegue

El proyecto genera una salida `standalone` lista para Docker. Consulta `DEPLOY.md` para el flujo
con AWS ECR y servidor Linux, o despliega directamente en Vercel, Netlify o cualquier host con Node.js.

## Licencia

MIT. Úsalo, modifícalo y publícalo con tu propio contenido.
