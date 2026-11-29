import type { MetadataRoute } from 'next';
import { getSite } from '@/content';
import { localeStaticParams, requireLocale, type LocaleParams } from '@/lib/params';

export const dynamic = 'force-static';
export const dynamicParams = false;

export const generateStaticParams = localeStaticParams;

/** Manifiesto de la PWA en el idioma de la ruta: la app instalada abre en ese idioma. */
export async function GET(_request: Request, { params }: { params: LocaleParams }) {
  const locale = requireLocale((await params).locale);
  const site = getSite(locale);
  const name = site.person.shortName ?? site.person.name;
  const manifest: MetadataRoute.Manifest = {
    name: `${name} · ${site.person.role}`,
    short_name: name,
    description: site.meta.description,
    lang: locale,
    start_url: `/${locale}`,
    scope: '/',
    display: 'standalone',
    orientation: 'portrait',
    background_color: '#f6f4ef',
    theme_color: '#f6f4ef',
    categories: ['portfolio', 'business'],
    icons: [
      { src: '/icon/192', sizes: '192x192', type: 'image/png' },
      { src: '/icon/512', sizes: '512x512', type: 'image/png' },
      { src: '/icon/maskable', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
    ],
  };
  return Response.json(manifest, { headers: { 'Content-Type': 'application/manifest+json; charset=utf-8' } });
}
