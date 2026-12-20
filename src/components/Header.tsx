import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, Phone, X } from 'lucide-react';
import { SITE } from '../lib/site';
import { useProjekte } from '../lib/daten';
import Wortmarke from './Wortmarke';

const Header = () => {
  const [offen, setOffen] = useState(false);
  const [gescrollt, setGescrollt] = useState(false);
  const { pathname } = useLocation();
  const projekte = useProjekte();

  useEffect(() => setOffen(false), [pathname]);

  useEffect(() => {
    const pruefen = () => setGescrollt(window.scrollY > 12);
    pruefen();
    window.addEventListener('scroll', pruefen, { passive: true });
    return () => window.removeEventListener('scroll', pruefen);
  }, []);

  useEffect(() => {
    if (!offen) return;
    const taste = (e: KeyboardEvent) => e.key === 'Escape' && setOffen(false);
    window.addEventListener('keydown', taste);
    return () => window.removeEventListener('keydown', taste);
  }, [offen]);

  const punkte = [
    ...(projekte?.length ? [{ name: 'Projekte', pfad: '/projekte' }] : []),
    { name: 'Leistungen', pfad: '/leistungen' },
    { name: 'TGA-Planer', pfad: '/tga-planer' },
    { name: 'Über uns', pfad: '/ueber-uns' },
    { name: 'Karriere', pfad: '/karriere' },
    { name: 'Kontakt', pfad: '/kontakt' },
  ];

  return (
    <header
      className={`sticky top-0 z-50 bg-himmel transition-shadow ${
        gescrollt || offen ? 'shadow-[0_1px_0_0_rgba(18,38,46,0.16)]' : ''
      }`}
    >
      <div className="wrap flex h-[4.5rem] items-center justify-between gap-6 lg:h-20">
        <Link to="/" aria-label="Ingenieurbüro Joos, zur Startseite">
          <Wortmarke />
        </Link>

        <nav aria-label="Hauptnavigation" className="hidden items-center gap-7 lg:flex">
          {punkte.map((p) => (
            <NavLink
              key={p.pfad}
              to={p.pfad}
              className={({ isActive }) =>
                `border-b-2 py-2 font-sans text-[1.0625rem] font-medium transition-colors ${
                  isActive ? 'border-vorlauf' : 'border-transparent hover:border-tusche/30'
                }`
              }
            >
              {p.name}
            </NavLink>
          ))}
          <a href={SITE.phoneHref} className="btn btn-linie min-h-11 px-4">
            <Phone size={17} strokeWidth={2.25} aria-hidden="true" />
            {SITE.phone}
          </a>
        </nav>

        <button
          type="button"
          className="-mr-2 grid h-12 w-12 place-items-center rounded lg:hidden"
          onClick={() => setOffen(!offen)}
          aria-expanded={offen}
          aria-controls="mobilmenue"
          aria-label={offen ? 'Menü schließen' : 'Menü öffnen'}
        >
          {offen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {offen && (
        <nav
          id="mobilmenue"
          aria-label="Hauptnavigation"
          className="absolute inset-x-0 top-full max-h-[calc(100dvh-4.5rem)] overflow-y-auto bg-himmel pb-8 shadow-[0_24px_40px_-20px_rgba(18,38,46,0.5)] lg:hidden"
        >
          <div className="wrap">
            {punkte.map((p) => (
              <NavLink
                key={p.pfad}
                to={p.pfad}
                className={({ isActive }) =>
                  `block border-t border-tusche/15 py-4 font-sans text-2xl font-semibold ${isActive ? 'text-vorlauf' : ''}`
                }
              >
                {p.name}
              </NavLink>
            ))}
            <a href={SITE.phoneHref} className="btn btn-vorlauf mt-4 w-full">
              <Phone size={18} aria-hidden="true" />
              {SITE.phone} anrufen
            </a>
          </div>
        </nav>
      )}
    </header>
  );
};

export default Header;
