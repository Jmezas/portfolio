import type { Metadata } from 'next';
import type { Project, SiteConfig } from '@/types';
import { localizedPaths, locales, ogLocales, type Locale } from '@/lib/i18n';
import { projectPath } from '@/lib/format';

export function siteTitle(site: SiteConfig): string {
  return site.meta.title ?? `${site.person.shortName ?? site.person.name} · ${site.person.role}`;
}

export function buildMetadata(site: SiteConfig, locale: Locale): Metadata {
  const title = siteTitle(site);
  return {
    metadataBase: new URL(site.meta.url),
    title: {
      default: title,
      template: `%s · ${site.person.shortName ?? site.person.name}`,
    },
    description: site.meta.description,
    keywords: site.meta.keywords,
    authors: [{ name: site.person.name, url: site.meta.url }],
    creator: site.person.name,
    alternates: {
      canonical: `/${locale}`,
      // x-default apunta a la ruta sin idioma, que redirige según el visitante.
      languages: { ...localizedPaths((item) => `/${item}`), 'x-default': '/' },
    },
    openGraph: {
      type: 'profile',
      locale: ogLocales[locale],
      alternateLocale: locales.filter((item) => item !== locale).map((item) => ogLocales[item]),
      url: `${site.meta.url}/${locale}`,
      siteName: site.person.name,
      title,
      description: site.meta.description,
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description: site.meta.description,
    },
    robots: { index: true, follow: true },
    manifest: `/${locale}/manifest.webmanifest`,
    appleWebApp: {
      capable: true,
      statusBarStyle: 'default',
      title: site.person.shortName ?? site.person.name,
    },
    formatDetection: { telephone: true, email: true },
  };
}

/**
 * Datos estructurados (schema.org) comunes a todas las páginas: el sitio y la persona,
 * con el mismo `@id` en todos los idiomas.
 */
export function siteJsonLd(site: SiteConfig) {
  const { person, meta } = site;
  const pageUrl = `${meta.url}/${meta.locale}`;
  const personId = `${meta.url}/#person`;
  const currentJob = site.experience.find((job) => !job.end);

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': `${meta.url}/#website`,
        url: meta.url,
        name: person.shortName ?? person.name,
        inLanguage: [...locales],
        publisher: { '@id': personId },
      },
      {
        '@type': 'Person',
        '@id': personId,
        name: person.name,
        alternateName: person.shortName,
        jobTitle: person.role,
        description: person.bio,
        email: `mailto:${person.email}`,
        telephone: person.phone,
        url: pageUrl,
        image: person.avatar ? `${meta.url}${person.avatar}` : undefined,
        address: { '@type': 'PostalAddress', addressLocality: person.location },
        sameAs: site.socials.map((social) => social.url),
        worksFor: currentJob && { '@type': 'Organization', name: currentJob.company, url: currentJob.url },
        alumniOf: site.education.map((item) => ({
          '@type': 'EducationalOrganization',
          name: item.institution,
          url: item.url,
        })),
        hasCredential: site.certifications.map((item) => ({
          '@type': 'EducationalOccupationalCredential',
          name: item.name,
          url: item.url,
          recognizedBy: { '@type': 'Organization', name: item.issuer },
        })),
        knowsLanguage: site.languages.map((item) => item.name),
        knowsAbout: Array.from(new Set(site.skills.flatMap((group) => group.items))),
      },
    ],
  };
}

/** Datos estructurados de la portada: es la página de perfil de la persona. */
export function profileJsonLd(site: SiteConfig) {
  const { meta } = site;
  const url = `${meta.url}/${meta.locale}`;
  const personId = `${meta.url}/#person`;
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    '@id': `${url}#profile`,
    url,
    name: siteTitle(site),
    description: meta.description,
    inLanguage: meta.locale,
    isPartOf: { '@id': `${meta.url}/#website` },
    about: { '@id': personId },
    mainEntity: { '@id': personId },
  };
}

/** Metadatos de la página de un proyecto: título, descripción, canonical, idiomas e imagen propios. */
export function buildProjectMetadata(site: SiteConfig, project: Project, locale: Locale): Metadata {
  // El cliente se suma al título salvo que el título ya lo nombre ("Kippu · Gestión de condominios").
  const title = project.client && !project.title.includes(project.client) ? `${project.title} · ${project.client}` : project.title;
  const path = projectPath(locale, project.id);
  const author = site.person.shortName ?? site.person.name;
  return {
    title,
    description: project.description,
    keywords: [project.title, ...project.stack, author],
    alternates: {
      canonical: path,
      languages: { ...localizedPaths((item) => projectPath(item, project.id)), 'x-default': `/projects/${project.id}` },
    },
    openGraph: {
      type: 'article',
      locale: ogLocales[locale],
      alternateLocale: locales.filter((item) => item !== locale).map((item) => ogLocales[item]),
      url: `${site.meta.url}${path}`,
      siteName: site.person.name,
      title: `${title} · ${author}`,
      description: project.description,
      authors: [site.person.name],
      tags: project.stack,
      images: project.image ? [{ url: project.image, width: 1200, height: 750, alt: title }] : undefined,
    },
    twitter: {
      card: 'summary_large_image',
      title: `${title} · ${author}`,
      description: project.description,
      images: project.image ? [project.image] : undefined,
    },
  };
}

/** Datos estructurados de un proyecto: la obra, enlazada a la persona, y su ruta de navegación. */
export function projectJsonLd(site: SiteConfig, project: Project) {
  const { meta, labels } = site;
  const home = `${meta.url}/${meta.locale}`;
  const url = `${meta.url}${projectPath(meta.locale, project.id)}`;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CreativeWork',
        '@id': `${url}#project`,
        url,
        name: project.title,
        description: project.description,
        abstract: project.details?.context,
        image: project.image ? `${meta.url}${project.image}` : undefined,
        inLanguage: meta.locale,
        dateCreated: project.year,
        keywords: project.stack.join(', '),
        sameAs: [project.url, project.repoUrl].filter(Boolean),
        creator: { '@id': `${meta.url}/#person` },
        sourceOrganization: project.client ? { '@type': 'Organization', name: project.client } : undefined,
        isPartOf: { '@id': `${meta.url}/#website` },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: labels.nav.home, item: home },
          { '@type': 'ListItem', position: 2, name: labels.projects.title, item: `${home}#projects` },
          { '@type': 'ListItem', position: 3, name: project.title, item: url },
        ],
      },
    ],
  };
}
