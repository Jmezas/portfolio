import type { SiteConfig } from '@/types';
import { formatMonth } from '@/lib/format';
import Reveal from '@/components/ui/Reveal';

export default function Now({ site, number }: { site: SiteConfig; number: string }) {
  const { labels, meta } = site;
  if (!site.now) return null;

  return (
    <section id="now" className="container-narrow scroll-mt-20 py-12 md:py-20">
      <Reveal className="label-row gap-y-6 border-t border-line pt-6">
        <div>
          <div className="flex items-baseline gap-4">
            <span className="eyebrow">{number}</span>
            <h2 className="font-serif text-4xl leading-none tracking-tight md:text-5xl">{labels.now.title}</h2>
          </div>
          <p className="mt-3 font-mono text-xs text-muted">
            {labels.now.updated} {formatMonth(site.now.updated, meta.locale).toLowerCase()}
          </p>
        </div>
        <ul className="dash-list space-y-3 text-[17px] leading-relaxed md:pt-2">
          {site.now.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
}
