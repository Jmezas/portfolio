import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import { getSite } from '@/content';
import { site as baseSite } from '@/content/site';
import { hasProjectPage, projectImageAlt, projectPath } from '@/lib/format';
import { requireLocale } from '@/lib/params';
import { buildProjectMetadata, projectJsonLd } from '@/lib/seo';
import PageShell from '@/components/layout/PageShell';
import JsonLd from '@/components/ui/JsonLd';
import ExternalLink from '@/components/ui/ExternalLink';
import Reveal from '@/components/ui/Reveal';

type Params = Promise<{ locale: string; id: string }>;

/** Otros proyectos enlazados al pie de cada página. */
const MORE_PROJECTS = 3;

export const dynamicParams = false;

export function generateStaticParams() {
  return baseSite.projects.filter(hasProjectPage).map((project) => ({ id: project.id }));
}

async function load(params: Params) {
  const { locale: segment, id } = await params;
  const locale = requireLocale(segment);
  const site = getSite(locale);
  const pages = site.projects.filter(hasProjectPage);
  const index = pages.findIndex((item) => item.id === id);
  if (index < 0) notFound();
  const more = Array.from({ length: Math.min(MORE_PROJECTS, pages.length - 1) }, (_, step) => pages[(index + step + 1) % pages.length]);
  return { locale, site, project: pages[index], more };
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { locale, site, project } = await load(params);
  return buildProjectMetadata(site, project, locale);
}

export default async function ProjectPage({ params }: { params: Params }) {
  const { locale, site, project, more } = await load(params);
  const { labels } = site;
  const details = project.details ?? {};
  const home = `/${locale}`;
  const rowClass = 'label-row gap-y-3 border-t border-line py-7 md:py-9';

  return (
    <PageShell site={site} locale={locale} path={`/projects/${project.id}`} activeTab="projects">
      <JsonLd data={projectJsonLd(site, project)} />

      <article id="top" className="container-narrow scroll-mt-20 pb-12 pt-8 md:pb-24 md:pt-16">
        <Reveal>
          <Link href={`${home}#projects`} className="link-underline inline-flex items-center gap-2 text-sm text-muted">
            <ArrowLeft size={15} strokeWidth={1.75} aria-hidden />
            {labels.projects.all}
          </Link>
        </Reveal>

        <Reveal delay={0.05}>
          <header className="mt-8 md:mt-10">
            <p className="eyebrow flex flex-wrap items-center gap-x-3 gap-y-1">
              {project.client && <span>{project.client}</span>}
              {project.client && project.year && <span aria-hidden className="inline-block h-1 w-1 rounded-full bg-accent" />}
              {project.year && <span>{project.year}</span>}
            </p>
            <h1 className="mt-4 break-words font-serif text-[2.5rem] leading-[1] tracking-tight sm:text-5xl md:text-6xl">
              {project.title}
            </h1>
            <p className="mt-6 max-w-prose text-lg leading-relaxed md:text-xl">{project.description}</p>

            {(project.url || project.repoUrl) && (
              <div className="mt-8 flex flex-wrap gap-3">
                {project.url && (
                  <ExternalLink
                    href={project.url}
                    className="btn-press rounded-full bg-accent px-5 py-2.5 text-sm font-medium text-accent-fg hover:opacity-90"
                    srHint={labels.a11y.externalLink}
                  >
                    {labels.projects.view}
                  </ExternalLink>
                )}
                {project.repoUrl && (
                  <ExternalLink
                    href={project.repoUrl}
                    className="btn-press rounded-full border border-line bg-elev px-5 py-2.5 text-sm font-medium hover:border-accent hover:text-accent"
                    srHint={labels.a11y.externalLink}
                  >
                    {labels.projects.code}
                  </ExternalLink>
                )}
              </div>
            )}
          </header>
        </Reveal>

        {project.image && (
          <Reveal delay={0.1}>
            <figure className="mt-10 overflow-hidden rounded-xl border border-line bg-elev md:mt-14">
              <Image
                src={project.image}
                alt={projectImageAlt(project)}
                width={1200}
                height={750}
                priority
                sizes="(min-width: 1024px) 960px, 100vw"
                className="h-auto w-full"
              />
            </figure>
          </Reveal>
        )}

        <div className="mt-10 md:mt-16">
          {details.context && (
            <Reveal className={rowClass}>
              <h2 className="eyebrow pt-1">{labels.projects.context}</h2>
              <p className="max-w-prose text-[17px] leading-relaxed">{details.context}</p>
            </Reveal>
          )}

          {details.role && (
            <Reveal className={rowClass}>
              <h2 className="eyebrow pt-1">{labels.projects.role}</h2>
              <p className="max-w-prose text-[17px] leading-relaxed">{details.role}</p>
            </Reveal>
          )}

          {details.highlights && details.highlights.length > 0 && (
            <Reveal className={rowClass}>
              <h2 className="eyebrow pt-1">{labels.projects.highlights}</h2>
              <ul className="dash-list max-w-prose space-y-3 text-[17px] leading-relaxed">
                {details.highlights.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </Reveal>
          )}

          <Reveal className={rowClass}>
            <h2 className="eyebrow pt-1">{labels.projects.stack}</h2>
            <ul className="flex flex-wrap gap-1.5">
              {project.stack.map((tech) => (
                <li key={tech} className="chip">
                  {tech}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </article>

      {more.length > 0 && (
        <nav aria-label={labels.projects.more} className="container-narrow pb-16 md:pb-28">
          <Reveal className="border-t border-line pt-6">
            <h2 className="font-serif text-3xl leading-none tracking-tight md:text-4xl">{labels.projects.more}</h2>
            <ul className="mt-6 divide-y divide-line border-y border-line">
              {more.map((item) => (
                <li key={item.id}>
                  <Link
                    href={projectPath(locale, item.id)}
                    className="group label-row gap-y-1 py-5"
                  >
                    <span className="eyebrow pt-1">{[item.client, item.year].filter(Boolean).join(' · ')}</span>
                    <span>
                      <span className="font-serif text-2xl leading-tight tracking-tight group-hover:text-accent">{item.title}</span>
                      <span className="mt-1.5 block max-w-prose text-[15px] leading-relaxed text-muted line-clamp-2">{item.description}</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </Reveal>
        </nav>
      )}
    </PageShell>
  );
}
