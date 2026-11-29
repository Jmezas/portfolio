import type { MetadataRoute } from 'next';
import { site } from '@/content/site';
import { hasProjectPage, projectPath } from '@/lib/format';
import { localizedPaths, locales, type Locale } from '@/lib/i18n';

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  // Cada página se lista en todos sus idiomas, con las alternativas enlazadas entre sí.
  const entries = (path: (locale: Locale) => string, priority: number): MetadataRoute.Sitemap => {
    const languages = localizedPaths((locale) => `${site.meta.url}${path(locale)}`);
    return locales.map((locale) => ({
      url: languages[locale],
      lastModified,
      changeFrequency: 'monthly',
      priority,
      alternates: { languages },
    }));
  };

  return [
    ...entries((locale) => `/${locale}`, 1),
    ...site.projects.filter(hasProjectPage).flatMap((project) => entries((locale) => projectPath(locale, project.id), 0.8)),
  ];
}
