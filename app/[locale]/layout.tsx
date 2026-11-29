import type { Metadata, Viewport } from 'next';
import type { CSSProperties } from 'react';
import { Inter, Instrument_Serif, JetBrains_Mono } from 'next/font/google';
import { getSite } from '@/content';
import { localeStaticParams, requireLocale, type LocaleParams } from '@/lib/params';
import { buildMetadata, siteJsonLd } from '@/lib/seo';
import JsonLd from '@/components/ui/JsonLd';
import PwaRegister from '@/components/ui/PwaRegister';
import '../globals.css';

const sans = Inter({ subsets: ['latin'], variable: '--font-sans', display: 'swap' });
const serif = Instrument_Serif({
  subsets: ['latin'],
  weight: '400',
  style: ['normal', 'italic'],
  variable: '--font-serif',
  display: 'swap',
});
const mono = JetBrains_Mono({ subsets: ['latin'], variable: '--font-mono', display: 'swap' });

export const dynamicParams = false;
export const generateStaticParams = localeStaticParams;

export async function generateMetadata({ params }: { params: LocaleParams }): Promise<Metadata> {
  const locale = requireLocale((await params).locale);
  return buildMetadata(getSite(locale), locale);
}

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#f6f4ef' },
    { media: '(prefers-color-scheme: dark)', color: '#121110' },
  ],
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
};

/* Aplica el tema guardado antes del primer render para evitar el parpadeo. */
const themeScript = `(function(){document.documentElement.classList.add('js');try{var t=localStorage.getItem('theme');var d=t?t==='dark':window.matchMedia('(prefers-color-scheme: dark)').matches;if(d)document.documentElement.classList.add('dark');}catch(e){}})();`;

export default async function RootLayout({ children, params }: { children: React.ReactNode; params: LocaleParams }) {
  const locale = requireLocale((await params).locale);
  const site = getSite(locale);
  const accentVars = {
    '--accent-light': site.theme.accent,
    '--accent-dark': site.theme.accentDark,
  } as CSSProperties;

  return (
    <html lang={locale} suppressHydrationWarning style={accentVars}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <JsonLd data={siteJsonLd(site)} />
      </head>
      <body className={`${sans.variable} ${serif.variable} ${mono.variable} font-sans antialiased`}>
        {/*
          Va aquí y no dentro de la página: al navegar, Next enfoca el primer elemento
          de la página nueva, y si fuera este enlace aparecería solo en cada cambio.
        */}
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded focus:bg-accent focus:px-3 focus:py-2 focus:text-accent-fg"
        >
          {site.labels.a11y.skipToContent}
        </a>
        {children}
        <PwaRegister labels={site.labels.pwa} backToTop={site.labels.footer.backToTop} />
      </body>
    </html>
  );
}
