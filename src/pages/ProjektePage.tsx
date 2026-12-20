import { useState } from 'react';
import { Link } from 'react-router-dom';
import Layout from '../components/Layout';
import PageHead from '../components/PageHead';
import Projektliste from '../components/Projektliste';
import { SITE } from '../lib/site';
import { useProjekte } from '../lib/daten';

const ProjektePage = () => {
  const projekte = useProjekte();
  const [kategorie, setKategorie] = useState('Alle');
  const kategorien = ['Alle', ...new Set(projekte?.map((p) => p.category).filter(Boolean))];

  return (
    <Layout noindex={projekte?.length === 0}>
      <PageHead titel="Projekte" ausschnitt="440 290 560 340">
        <p>Planungen für Heizung, Lüftung, Klima und Sanitär in Neubau und Bestand.</p>
      </PageHead>
      <section className="py-16 lg:py-24">
        <div className="wrap">
          {projekte?.length ? (
            <>
              {kategorien.length > 2 && (
                <div className="mb-12 flex flex-wrap gap-2" role="group" aria-label="Nach Kategorie filtern">
                  {kategorien.map((k) => (
                    <button
                      key={k}
                      type="button"
                      aria-pressed={k === kategorie}
                      onClick={() => setKategorie(k)}
                      className={`min-h-11 rounded border-[1.5px] border-tusche px-4 font-sans font-semibold transition-colors ${
                        k === kategorie ? 'bg-tusche text-white' : 'hover:bg-himmel'
                      }`}
                    >
                      {k}
                    </button>
                  ))}
                </div>
              )}
              <Projektliste projekte={projekte.filter((p) => kategorie === 'Alle' || p.category === kategorie)} />
            </>
          ) : (
            <div className="max-w-2xl">
              <h2 className="h-lg">Referenzen nennen wir Ihnen gern persönlich</h2>
              <p className="lead mt-5">
                Rufen Sie uns unter{' '}
                <a href={SITE.phoneHref} className="textlink">{SITE.phone}</a> an und beschreiben Sie
                Ihr Vorhaben. Wir sprechen dann über vergleichbare Planungen.
              </p>
              <Link to="/kontakt" className="btn btn-vorlauf mt-8">Projekt anfragen</Link>
            </div>
          )}
        </div>
      </section>
    </Layout>
  );
};

export default ProjektePage;
