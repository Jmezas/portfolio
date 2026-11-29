import { notFound } from 'next/navigation';
import { isLocale, locales, type Locale } from '@/lib/i18n';

/** Parámetros de las rutas bajo `app/[locale]`. */
export type LocaleParams = Promise<{ locale: string }>;

/** Valores de `[locale]` que se generan en el build. */
export function localeStaticParams() {
  return locales.map((locale) => ({ locale }));
}

/** Idioma de la ruta, o 404 si el segmento no es un idioma del sitio. */
export function requireLocale(value: string): Locale {
  if (!isLocale(value)) notFound();
  return value;
}
