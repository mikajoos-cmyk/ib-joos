import { useEffect, type ReactNode } from 'react';
import { useLocation } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';
import { SITE } from '../lib/site';
import { findeSeite } from '../content/seiten';

interface LayoutProps {
  children: ReactNode;
  /** Für Seiten mit Inhalten aus der Datenbank; sonst gelten die Angaben aus content/seiten.ts. */
  meta?: { titel: string; text: string };
  noindex?: boolean;
}

const setzeMeta = (name: string, inhalt: string) => {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[name="${name}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.name = name;
    document.head.append(el);
  }
  el.content = inhalt;
};

const Layout = ({ children, meta, noindex = false }: LayoutProps) => {
  const { pathname, hash } = useLocation();
  const { titel, text } = meta ?? findeSeite(pathname) ?? { titel: SITE.name, text: '' };

  useEffect(() => {
    document.title = titel;
    if (text) setzeMeta('description', text);
    setzeMeta('robots', noindex ? 'noindex' : 'index, follow');
    let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.append(canonical);
    }
    canonical.href = SITE.url + pathname;
  }, [titel, text, noindex, pathname]);

  useEffect(() => {
    const ziel = hash && document.getElementById(hash.slice(1));
    if (ziel) ziel.scrollIntoView();
    else window.scrollTo(0, 0);
  }, [pathname, hash]);

  return (
    <div className="flex min-h-screen flex-col bg-white text-tusche">
      <a
        href="#inhalt"
        className="sr-only z-[60] rounded bg-tusche px-4 py-3 text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Zum Inhalt springen
      </a>
      <Header />
      <main id="inhalt" className="flex-1">{children}</main>
      <Footer />
    </div>
  );
};

export default Layout;
