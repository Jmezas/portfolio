import type { SiteConfig, SiteContent, SiteTranslation } from '@/types';
import type { Locale } from '@/lib/i18n';
import { labels } from '@/lib/labels';
import { site } from './site';
import { en } from './site.en';

/** Traducciones del contenido. El idioma de `content/site.ts` no necesita entrada. */
const translations: Partial<Record<Locale, SiteTranslation>> = { en };

/** Contenido completo del sitio en el idioma pedido. */
export function getSite(locale: Locale): SiteConfig {
  const translation = translations[locale];
  const content = translation ? translate(site, translation, locale) : site;
  return { ...content, meta: { ...content.meta, locale }, labels: labels[locale] };
}

/**
 * Aplica una traducción sobre el contenido base. Si falta un texto, el build
 * falla con el nombre de lo que falta: así nunca se publica una página a medio traducir.
 */
function translate(base: SiteContent, translation: SiteTranslation, locale: Locale): SiteContent {
  const term = (value: string) => translation.terms?.[value] ?? value;
  const required = <T>(value: T | undefined, path: string): T => {
    if (value === undefined) throw new Error(`Falta la traducción de "${path}" en content/site.${locale}.ts`);
    return value;
  };

  return {
    ...base,
    meta: { ...base.meta, ...translation.meta },
    theme: {
      ...base.theme,
      marqueeItems: base.theme.marqueeItems?.map(term),
      robotMessages: base.theme.robotMessages && required(translation.robotMessages, 'robotMessages'),
    },
    person: { ...base.person, ...translation.person },
    now: base.now && { ...base.now, items: required(translation.now, 'now') },
    experience: base.experience.map((job) => {
      const path = `experience.${job.id}`;
      const translated = required(translation.experience[job.id], path);
      if (job.summary) required(translated.summary, `${path}.summary`);
      return { ...job, location: job.location && term(job.location), stack: job.stack?.map(term), ...translated };
    }),
    projects: base.projects.map((project) => {
      const path = `projects.${project.id}`;
      const translated = required(translation.projects[project.id], path);
      if (project.details) required(translated.details, `${path}.details`);
      return { ...project, stack: project.stack.map(term), ...translated };
    }),
    skills: base.skills.map((group) => ({ label: term(group.label), items: group.items.map(term) })),
    education: translation.education,
    certifications: translation.certifications,
    languages: translation.languages,
    testimonials: base.testimonials.length ? required(translation.testimonials, 'testimonials') : [],
  };
}
