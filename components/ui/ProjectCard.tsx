import Image from 'next/image';
import Link from 'next/link';
import type { Labels, Project } from '@/types';
import { projectImageAlt } from '@/lib/format';
import ExternalLink from '@/components/ui/ExternalLink';

interface ProjectCardProps {
  project: Project;
  /** Página propia del proyecto. Sin ella la tarjeta no enlaza a detalles. */
  href?: string;
  labels: Labels['projects'];
  a11y: Labels['a11y'];
}

export default function ProjectCard({ project, href, labels, a11y }: ProjectCardProps) {
  return (
      <article className="project-card flex w-full flex-col overflow-hidden rounded-xl border border-line bg-elev hover:border-accent">
        {project.image ? (
          <div className="project-image">
            <Image
              src={project.image}
              alt={projectImageAlt(project)}
              width={1200}
              height={750}
              sizes="(min-width: 768px) 50vw, 100vw"
            />
          </div>
        ) : (
          <div className="project-image project-cover" aria-hidden>
            <div className="project-cover-grid" />
            <div className="relative flex h-full flex-col items-start justify-end p-6 md:p-7">
              <span className="mb-3 h-px w-10 bg-accent" />
              <p className="font-serif text-3xl italic leading-tight tracking-tight md:text-4xl">
                {project.stack.slice(0, 3).join(' · ')}
              </p>
              {project.stack.length > 3 && (
                <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
                  {project.stack.slice(3).join(' · ')}
                </p>
              )}
            </div>
          </div>
        )}
        <div className="flex flex-1 flex-col p-5 md:p-7">
        <header className="flex items-start justify-between gap-4">
          <div>
            <h3 className="font-serif text-[1.375rem] leading-tight tracking-tight md:text-2xl">
              {href ? (
                <Link href={href} className="hover:text-accent">
                  {project.title}
                </Link>
              ) : (
                project.title
              )}
            </h3>
            {project.client && <p className="mt-1 text-sm text-muted">{project.client}</p>}
          </div>
          {project.year && <span className="eyebrow shrink-0 pt-1.5">{project.year}</span>}
        </header>

        <p className="mt-3 line-clamp-3 text-[15px] leading-relaxed text-fg md:mt-4 md:line-clamp-none">{project.description}</p>

        <ul className="mt-4 flex flex-wrap gap-1.5 md:mt-5 [&>li:nth-child(n+5)]:hidden md:[&>li:nth-child(n+5)]:inline-flex" aria-label={labels.stack}>
          {project.stack.map((tech) => (
            <li key={tech} className="chip">
              {tech}
            </li>
          ))}
          {project.stack.length > 4 && (
            <li aria-hidden className="chip !inline-flex md:!hidden">
              +{project.stack.length - 4}
            </li>
          )}
        </ul>

        <footer className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-2 pt-5 text-sm md:pt-6">
          {project.url && (
            <ExternalLink href={project.url} className="link-underline font-medium" srHint={a11y.externalLink}>
              {labels.view}
            </ExternalLink>
          )}
          {project.repoUrl && (
            <ExternalLink href={project.repoUrl} className="link-underline font-medium" srHint={a11y.externalLink}>
              {labels.code}
            </ExternalLink>
          )}
          {href && (
            <Link href={href} className="link-underline font-medium text-muted" aria-label={`${labels.details}: ${project.title}`}>
              {labels.details}
            </Link>
          )}
        </footer>
        </div>
      </article>
  );
}
