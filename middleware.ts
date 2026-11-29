import { NextResponse, type NextRequest } from 'next/server';
import { COUNTRY_HEADERS, LOCALE_COOKIE, resolveLocale } from '@/lib/i18n';

/** Rutas sin idioma: redirige a `/es` o `/en` según cookie, país o idioma del navegador. */
export function middleware(request: NextRequest) {
  const country = COUNTRY_HEADERS.map((header) => request.headers.get(header)).find(Boolean);
  const locale = resolveLocale({
    cookie: request.cookies.get(LOCALE_COOKIE)?.value,
    country,
    acceptLanguage: request.headers.get('accept-language'),
  });

  // Mismo origen que la petición: Next emite la Location relativa, válida detrás de un proxy.
  const url = request.nextUrl.clone();
  url.pathname = `/${locale}${url.pathname === '/' ? '' : url.pathname}`;
  const response = NextResponse.redirect(url, 307);
  response.headers.set('Cache-Control', 'private, no-store');
  response.headers.set('Vary', 'Cookie, Accept-Language');
  return response;
}

// `[^.]+` deja fuera los archivos de /public/projects (capturas .jpg), que no llevan idioma.
export const config = { matcher: ['/', '/offline', '/projects/:id([^.]+)'] };
