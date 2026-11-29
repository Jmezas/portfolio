import type { ReactNode } from 'react';
import type { SiteConfig } from '@/types';
import type { Locale } from '@/lib/i18n';
import { visibleSections } from '@/lib/format';
import Footer from '@/components/layout/Footer';
import Header from '@/components/layout/Header';
import MobileNav from '@/components/layout/MobileNav';

interface PageShellProps {
  site: SiteConfig;
  locale: Locale;
  /** Ruta de la página sin el idioma (por ejemplo "/projects/kippu"). Vacío en la portada. */
  path?: string;
  /** Pestaña de la barra inferior que corresponde a esta página. En la portada se calcula sola. */
  activeTab?: 'experience' | 'projects' | 'contact';
  children: ReactNode;
}

/** Marco común de todas las páginas: encabezado, contenido, pie y barra inferior. */
export default function PageShell({ site, locale, path = '', activeTab, children }: PageShellProps) {
  const { labels, person } = site;
  // En la portada los enlaces son anclas de la misma página; fuera de ella vuelven a la portada.
  const home = path ? `/${locale}` : '';
  const sections = visibleSections(site);
  const navItems = sections.map((key) => ({ href: `${home}#${key}`, label: labels.nav[key] }));
  const tabItems = [
    { key: 'top', href: `${home}#top`, label: labels.nav.home },
    ...(['experience', 'projects', 'contact'] as const)
      .filter((key) => sections.includes(key))
      .map((key) => ({ key, href: `${home}#${key}`, label: labels.nav[key] })),
  ];

  return (
    <>
      <Header
        name={person.shortName ?? person.name}
        items={navItems}
        labels={labels.a11y}
        locale={locale}
        path={path}
        homeHref={`${home}#top`}
        clock={person.timeZone ? { timeZone: person.timeZone, locale, label: labels.hero.localTime } : undefined}
      />

      {/* tabIndex -1: recibe el foco del enlace de salto (en el layout) y al cambiar de página. */}
      <main id="main" tabIndex={-1} className="scroll-mt-16 pb-[calc(3.75rem+env(safe-area-inset-bottom))] outline-none md:pb-0">
        {children}
      </main>

      <Footer site={site} />
      <MobileNav items={tabItems} label={labels.a11y.sectionsNav} current={activeTab} />
    </>
  );
}
