import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Phone } from 'lucide-react';
import Gebaeude, { type Gewerk } from './zeichnungen/Gebaeude';
import { SITE } from '../lib/site';
import { GEWERKE, leistungPfad } from '../content/leistungen';

const PUNKT: Record<Gewerk, string[]> = {
  heizung: ['#E2452F', '#2F6BEA'],
  lueftung: ['#17A2B8', '#8AA3AD'],
  sanitaer: ['#1F9D63', '#9A6F44'],
  energie: ['#F2B01E'],
};

const KURZNAME: Record<Gewerk, string> = {
  heizung: 'Heizung',
  lueftung: 'Lüftung',
  sanitaer: 'Sanitär',
  energie: 'Energie',
};

const Hero = () => {
  const [aktiv, setAktiv] = useState<Gewerk | null>(null);
  const leistung = GEWERKE.find((g) => g.gewerk === aktiv);

  return (
    <section className="overflow-hidden bg-himmel">
      {/* Ab xl teilt der Geländeverlauf der Zeichnung (64,2 % der Höhe) auch die Textspalte:
          Überschrift im Himmel, Auswahl der Gewerke im Erdreich. */}
      <div className="wrap relative xl:grid xl:grid-cols-[minmax(0,43fr)_minmax(0,57fr)]">
        <div className="relative z-10 pb-4 pt-8 sm:pt-12 xl:col-start-1 xl:row-start-1 xl:h-[64.2%] xl:pr-6 xl:pt-9">
          <h1 className="h-xl xl:text-[clamp(3.25rem,4.5vw,4.25rem)]">Ingenieurbüro für Heizung, Lüftung und Sanitär</h1>
          <p className="lead mt-5 max-w-xl xl:mt-6">
            Wir planen, was im Gebäude fließt: Wärme, Luft, Wasser und Energie. Von der
            Heizlastberechnung bis zur Abnahme, aus Dettingen an der Erms.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link to="/kontakt" className="btn btn-vorlauf">Projekt anfragen</Link>
            <a href={SITE.phoneHref} className="btn btn-linie">
              <Phone size={18} strokeWidth={2.25} aria-hidden="true" />
              {SITE.phone}
            </a>
          </div>
        </div>

        <div className="-mx-3 sm:mx-auto sm:max-w-2xl xl:col-start-2 xl:row-start-1 xl:mx-0 xl:max-w-none">
          <Gebaeude aktiv={aktiv} beschriftung className="block h-auto w-full overflow-visible [&_.schilder]:hidden xl:[&_.schilder]:block" />
        </div>

        <div className="relative z-10 -mx-5 bg-tusche px-5 pb-12 pt-2 text-white sm:-mx-8 sm:px-8 xl:absolute xl:bottom-0 xl:left-0 xl:mx-0 xl:h-[35.8%] xl:w-[41%] xl:bg-transparent xl:pb-0 xl:pl-12 xl:pr-0 xl:pt-7">
          <div role="group" aria-label="Gewerk in der Zeichnung hervorheben" className="flex flex-wrap gap-2">
            {GEWERKE.map((g) => {
              const an = aktiv === g.gewerk;
              return (
                <button
                  key={g.slug}
                  type="button"
                  aria-pressed={an}
                  onClick={() => setAktiv(an ? null : g.gewerk)}
                  className={`inline-flex min-h-11 items-center gap-2.5 rounded border-[1.5px] px-3.5 font-sans font-semibold transition-colors ${
                    an ? 'border-white bg-white text-tusche' : 'border-white/40 hover:border-white'
                  }`}
                >
                  <span className="flex gap-1" aria-hidden="true">
                    {PUNKT[g.gewerk].map((f) => (
                      <span key={f} className="h-4 w-1.5 rounded-sm" style={{ background: f }} />
                    ))}
                  </span>
                  {KURZNAME[g.gewerk]}
                </button>
              );
            })}
          </div>
          <div aria-live="polite" className="mt-5 min-h-[7.5rem] max-w-lg">
            <p className="text-lg leading-relaxed text-white/90">
              {leistung
                ? leistung.kurz
                : 'Vier Gewerke teilen sich ein Haus. Wählen Sie eines aus und verfolgen Sie seine Leitungen durch das Gebäude.'}
            </p>
            {leistung && (
              <Link
                to={leistungPfad(leistung.slug)}
                className="mt-3 inline-flex items-center gap-2 font-sans text-lg font-semibold underline decoration-[1.5px] underline-offset-4 hover:decoration-strom"
              >
                Mehr zur {leistung.name === 'Energiekonzept' ? 'Energieplanung' : leistung.name}
                <ArrowRight size={18} aria-hidden="true" />
              </Link>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
