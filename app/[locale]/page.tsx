import { getSite } from '@/content';
import { visibleSections } from '@/lib/format';
import { requireLocale, type LocaleParams } from '@/lib/params';
import { profileJsonLd } from '@/lib/seo';
import PageShell from '@/components/layout/PageShell';
import JsonLd from '@/components/ui/JsonLd';
import Hero from '@/components/sections/Hero';
import Now from '@/components/sections/Now';
import Experience from '@/components/sections/Experience';
import Projects from '@/components/sections/Projects';
import Skills from '@/components/sections/Skills';
import Education from '@/components/sections/Education';
import Testimonials from '@/components/sections/Testimonials';
import Contact from '@/components/sections/Contact';

export default async function Home({ params }: { params: LocaleParams }) {
  const locale = requireLocale((await params).locale);
  const site = getSite(locale);
  const sections = visibleSections(site);
  const index = (key: (typeof sections)[number]) => String(sections.indexOf(key) + 1).padStart(2, '0');

  return (
    <PageShell site={site} locale={locale}>
      <JsonLd data={profileJsonLd(site)} />
      <Hero site={site} />
      {site.now && site.now.items.length > 0 && <Now site={site} number={index('now')} />}
      {site.experience.length > 0 && <Experience site={site} number={index('experience')} />}
      {site.projects.length > 0 && <Projects site={site} number={index('projects')} />}
      {site.skills.length > 0 && <Skills site={site} number={index('skills')} />}
      {(site.education.length > 0 || site.certifications.length > 0) && (
        <Education site={site} number={index('education')} />
      )}
      {site.testimonials.length > 0 && <Testimonials site={site} number={index('testimonials')} />}
      <Contact site={site} number={index('contact')} />
    </PageShell>
  );
}
