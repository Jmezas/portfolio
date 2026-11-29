'use client';

import { LOCALE_COOKIE, localeNames, locales, type Locale } from '@/lib/i18n';

/**
 * Enlaces a los otros idiomas. Guarda la elección para que la raíz `/` la respete.
 * `path` es la ruta actual sin el idioma (por ejemplo "/projects/kippu").
 */
export default function LanguageSwitch({ current, path = '' }: { current: Locale; path?: string }) {
  return (
    <>
      {locales
        .filter((locale) => locale !== current)
        .map((locale) => (
          <a
            key={locale}
            href={`/${locale}${path}`}
            hrefLang={locale}
            lang={locale}
            aria-label={localeNames[locale]}
            title={localeNames[locale]}
            onClick={(event) => {
              document.cookie = `${LOCALE_COOKIE}=${locale}; path=/; max-age=31536000; samesite=lax`;
              event.currentTarget.href = `/${locale}${path}${window.location.hash}`;
            }}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-line font-mono text-[11px] uppercase text-muted transition-colors hover:border-accent hover:text-accent"
          >
            {locale}
          </a>
        ))}
    </>
  );
}
