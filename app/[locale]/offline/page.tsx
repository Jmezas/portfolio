import type { Metadata } from 'next';
import { getSite } from '@/content';
import { requireLocale, type LocaleParams } from '@/lib/params';
import RetryButton from '@/components/ui/RetryButton';

export async function generateMetadata({ params }: { params: LocaleParams }): Promise<Metadata> {
  const locale = requireLocale((await params).locale);
  return { title: getSite(locale).labels.pwa.offlineTitle, robots: { index: false } };
}

/** Página que muestra el service worker cuando no hay red ni copia en caché. */
export default async function OfflinePage({ params }: { params: LocaleParams }) {
  const locale = requireLocale((await params).locale);
  const site = getSite(locale);
  const { pwa } = site.labels;
  return (
    <main id="main" tabIndex={-1} className="container-narrow flex min-h-[100dvh] flex-col items-start justify-center py-16 outline-none">
      <p className="eyebrow">{site.person.shortName ?? site.person.name}</p>
      <h1 className="mt-4 font-serif text-5xl leading-none tracking-tight md:text-6xl">{pwa.offlineTitle}</h1>
      <p className="mt-6 max-w-prose text-lg text-muted">{pwa.offlineText}</p>
      <RetryButton label={pwa.retry} href={`/${locale}`} />
    </main>
  );
}
