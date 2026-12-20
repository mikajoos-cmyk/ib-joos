import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import Layout from '../components/Layout';
import Hero from '../components/Hero';
import Phasen from '../components/Phasen';
import Projektliste from '../components/Projektliste';
import Kontaktblock from '../components/Kontaktblock';
import Lageplan from '../components/zeichnungen/Lageplan';
import { GEWERKE, THEMEN, leistungPfad } from '../content/leistungen';
import { useProjekte, useStellen } from '../lib/daten';

const HomePage = () => {
  const projekte = useProjekte();
  const stellen = useStellen();

  return (
    <Layout>
      <Hero />

      <section className="relative -mt-px bg-tusche pb-20 pt-10 text-white lg:pb-28 lg:pt-16">
        <div className="wrap">
          <h2 className="h-lg max-w-2xl">Vier Gewerke, eine abgestimmte Planung</h2>
          <ul className="mt-12 border-b border-white/25">
            {GEWERKE.map((g) => (
              <li key={g.slug} className="border-t border-white/25">
                <Link
                  to={leistungPfad(g.slug)}
                  className="group grid items-baseline gap-x-10 gap-y-2 py-7 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)_auto] lg:py-9"
                >
                  <h3 className="font-sans text-[clamp(1.75rem,1.4rem+1.5vw,2.5rem)] font-semibold leading-tight decoration-2 underline-offset-8 group-hover:underline">
                    {g.name}
                  </h3>
                  <p className="text-lg leading-relaxed text-white/85">{g.kurz}</p>
                  <ArrowRight size={28} className="hidden transition-transform group-hover:translate-x-1.5 lg:block" aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="py-20 lg:py-28">
        <div className="wrap">
          <h2 className="h-lg max-w-3xl">Einzelne Berechnung oder Nachweis gesucht?</h2>
          <p className="lead mt-5 max-w-2xl">
            Viele Vorhaben kommen ohne komplette Fachplanung aus. Diese Berechnungen werden oft für
            sich genommen gebraucht.
          </p>
          <div className="mt-12 grid gap-10 md:grid-cols-3 lg:gap-14">
            {THEMEN.map((t) => (
              <div key={t.slug} className="border-t-[3px] border-tusche pt-5">
                <h3 className="h-md">{t.name}</h3>
                <p className="mt-3">{t.kurz}</p>
                <Link to={leistungPfad(t.slug)} className="textlink mt-4 inline-block">
                  {t.name} im Detail
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-blatt py-20 lg:py-28">
        <div className="wrap">
          <div className="mb-12 grid gap-6 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-end lg:gap-16">
            <h2 className="h-lg">Von der ersten Idee bis zur Abnahme auf der Baustelle</h2>
            <p className="text-lg">
              Sie können uns für alle Phasen beauftragen oder für einzelne. Was dahintersteckt und
              was ein Fachplaner kostet, lesen Sie unter{' '}
              <Link to="/tga-planer" className="textlink">Was macht ein TGA-Planer?</Link>
            </p>
          </div>
          <Phasen />
        </div>
      </section>

      {!!projekte?.length && (
        <section className="py-20 lg:py-28">
          <div className="wrap">
            <h2 className="h-lg mb-12">Aus unseren Projekten</h2>
            <Projektliste projekte={projekte.slice(0, 3)} />
            <Link to="/projekte" className="btn btn-linie mt-12">Alle Projekte ansehen</Link>
          </div>
        </section>
      )}

      <section className="overflow-hidden bg-himmel py-20 lg:py-28">
        <div className="wrap grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <h2 className="h-lg">Ein kleines Büro im Ermstal</h2>
            <p className="lead mt-6">
              Andreas Joos und Walter Joos führen das Ingenieurbüro in Dettingen an der Erms. Seit
              über 20 Jahren entstehen hier Planungen für Heizung, Lüftung, Klima und Sanitär.
            </p>
            <p className="mt-5 text-lg">
              Wir sind zu dritt. Wer Ihr Gebäude berechnet, kennt deshalb auch die Baustelle und
              geht ans Telefon, wenn Sie anrufen.
            </p>
            <Link to="/ueber-uns" className="btn btn-linie mt-8">Mehr über uns</Link>
          </div>
          <Lageplan className="mx-auto h-auto w-full max-w-xl" />
        </div>
      </section>

      {!!stellen?.length && (
        <section className="py-16">
          <div className="wrap flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <h2 className="h-lg">Wir suchen Verstärkung</h2>
            <Link to="/karriere" className="btn btn-vorlauf">Offene Stellen ansehen</Link>
          </div>
        </section>
      )}

      <Kontaktblock />
    </Layout>
  );
};

export default HomePage;
