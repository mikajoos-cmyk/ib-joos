import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { SITE } from '../lib/site';
import { LEISTUNGEN, leistungPfad } from '../content/leistungen';
import Wortmarke from './Wortmarke';

const Feld = ({ name, className = '', children }: { name: string; className?: string; children: ReactNode }) => (
  <div className={`border-b border-r border-white/25 p-4 sm:p-5 ${className}`}>
    <dt className="font-plan text-[0.9375rem] text-white/70">{name}</dt>
    <dd className="mt-1 font-sans text-lg font-medium leading-snug">{children}</dd>
  </div>
);

/** Fußbereich im Aufbau eines Plan-Schriftfelds. */
const Footer = () => (
  <footer className="bg-tusche pb-10 pt-16 text-white">
    <div className="wrap">
      <nav aria-label="Seiten" className="mb-12 flex flex-col gap-10 lg:flex-row lg:justify-between">
        <div>
          <Link to="/" aria-label="Zur Startseite">
            <Wortmarke hell />
          </Link>
          <p className="mt-4 max-w-sm text-white/80">
            Planung für Heizung, Lüftung, Klima und Sanitär im Ermstal und darüber hinaus.
          </p>
        </div>
        <ul className="grid gap-x-12 sm:grid-flow-col sm:grid-rows-5">
          {[
            ...LEISTUNGEN.map((l) => ({ name: l.name, pfad: leistungPfad(l.slug) })),
            { name: 'Was macht ein TGA-Planer?', pfad: '/tga-planer' },
            { name: 'Über uns', pfad: '/ueber-uns' },
            { name: 'Karriere', pfad: '/karriere' },
          ].map((p) => (
            <li key={p.pfad}>
              <Link to={p.pfad} className="inline-block py-1.5 text-white/90 underline-offset-4 hover:underline">
                {p.name}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <dl className="grid border-l border-t border-white/25 sm:grid-cols-2 lg:grid-cols-4">
        <Feld name="Büro" className="lg:col-span-2">{SITE.nameRegister}</Feld>
        <Feld name="Geschäftsführung" className="lg:col-span-2">{SITE.directors.join(', ')}</Feld>
        <Feld name="Anschrift">
          {SITE.street}, {SITE.zip} {SITE.city}
        </Feld>
        <Feld name="Telefon">
          <a href={SITE.phoneHref} className="underline-offset-4 hover:underline">{SITE.phone}</a>
        </Feld>
        <Feld name="E-Mail">
          <a href={`mailto:${SITE.email}`} className="break-words underline-offset-4 hover:underline">{SITE.email}</a>
        </Feld>
        <Feld name="Bürozeiten">{SITE.hours}</Feld>
      </dl>

      <div className="mt-8 flex flex-wrap justify-between gap-x-8 gap-y-2 text-[0.9375rem] text-white/80">
        <p>© {new Date().getFullYear()} {SITE.name}</p>
        <p className="flex gap-6">
          <Link to="/impressum" className="underline-offset-4 hover:underline">Impressum</Link>
          <Link to="/datenschutz" className="underline-offset-4 hover:underline">Datenschutz</Link>
        </p>
      </div>
    </div>
  </footer>
);

export default Footer;
