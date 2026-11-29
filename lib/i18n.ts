/**
 * Idiomas del sitio y reglas para elegir cuál mostrar.
 *
 * Cada idioma vive en su propia ruta (`/es`, `/en`). La raíz `/` redirige según,
 * en este orden: elección manual (cookie), país del visitante y, si el servidor
 * no informa el país, el idioma del navegador.
 */

export const locales = ['es', 'en'] as const;
export type Locale = (typeof locales)[number];

/** Idioma para visitantes fuera de Latinoamérica o sin ninguna señal. */
export const defaultLocale: Locale = 'en';

/** Nombre de cada idioma en su propio idioma, para el selector. */
export const localeNames: Record<Locale, string> = { es: 'Español', en: 'English' };

/** Código Open Graph de cada idioma. */
export const ogLocales: Record<Locale, string> = { es: 'es_LA', en: 'en_US' };

/** Cookie que guarda la elección manual del visitante. */
export const LOCALE_COOKIE = 'locale';

/**
 * Cabeceras donde un proxy o CDN informa el país (ISO 3166-1 alfa-2):
 * Cloudflare, Vercel, CloudFront y una genérica para nginx con GeoIP.
 */
export const COUNTRY_HEADERS = ['cf-ipcountry', 'x-vercel-ip-country', 'cloudfront-viewer-country', 'x-country-code'];

/**
 * Idioma por país. Latinoamérica va en español; el resto usa `defaultLocale`.
 * Para sumar un idioma por región, agrégalo a `locales` y asigna aquí sus países.
 */
const countryLocales: Record<string, Locale> = Object.fromEntries(
  ['AR', 'BO', 'BR', 'CL', 'CO', 'CR', 'CU', 'DO', 'EC', 'SV', 'GT', 'HN', 'MX', 'NI', 'PA', 'PY', 'PE', 'PR', 'UY', 'VE'].map(
    (country) => [country, 'es' as const],
  ),
);

/** Una ruta en todos los idiomas: `{ es: '/es/…', en: '/en/…' }`. Para `hreflang` y el sitemap. */
export function localizedPaths(pathFor: (locale: Locale) => string): Record<Locale, string> {
  return Object.fromEntries(locales.map((locale) => [locale, pathFor(locale)])) as Record<Locale, string>;
}

export function isLocale(value: unknown): value is Locale {
  return typeof value === 'string' && (locales as readonly string[]).includes(value);
}

/** País -> idioma. Devuelve null si el país es desconocido o no viene informado. */
export function localeFromCountry(country: string | null | undefined): Locale | null {
  const code = country?.trim().toUpperCase();
  // "XX" (desconocido) y "T1" (Tor) son valores de Cloudflare sin país real.
  if (!code || !/^[A-Z]{2}$/.test(code) || code === 'XX') return null;
  return countryLocales[code] ?? defaultLocale;
}

/** Primer idioma soportado de la cabecera Accept-Language, respetando los pesos `q`. */
export function localeFromAcceptLanguage(header: string | null | undefined): Locale | null {
  if (!header) return null;
  const preferred = header
    .split(',')
    .map((part) => {
      const [tag, ...params] = part.trim().split(';');
      const q = params.map((param) => param.trim()).find((param) => param.startsWith('q='));
      return { base: tag.toLowerCase().split('-')[0], q: q ? Number(q.slice(2)) : 1 };
    })
    .filter((item) => item.q > 0)
    .sort((a, b) => b.q - a.q);
  return preferred.map((item) => item.base).find(isLocale) ?? null;
}

export function resolveLocale(signals: {
  cookie?: string | null;
  country?: string | null;
  acceptLanguage?: string | null;
}): Locale {
  if (isLocale(signals.cookie)) return signals.cookie;
  return localeFromCountry(signals.country) ?? localeFromAcceptLanguage(signals.acceptLanguage) ?? defaultLocale;
}
