import { Link, useParams } from 'react-router-dom';
import Layout from '../components/Layout';
import PageHead from '../components/PageHead';
import Kontaktblock from '../components/Kontaktblock';
import Fragen from '../components/Fragen';
import Strichliste from '../components/Strichliste';
import { SCHEMA } from '../components/zeichnungen/Schemata';
import { findeLeistung, leistungPfad } from '../content/leistungen';
import type { Gewerk } from '../components/zeichnungen/Gebaeude';
import NotFoundPage from './NotFoundPage';

const AUSSCHNITT: Record<Gewerk, string> = {
  heizung: '466 462 290 290',
  lueftung: '660 74 300 300',
  sanitaer: '728 298 300 300',
  energie: '890 90 310 310',
};

const LeistungDetailPage = () => {
  const { slug } = useParams();
  const l = findeLeistung(slug);
  if (!l) return <NotFoundPage />;
  const Schema = SCHEMA[l.slug];

  return (
    <Layout>
      <PageHead
        titel={l.h1}
        ausschnitt={AUSSCHNITT[l.gewerk]}
        gewerk={l.gewerk}
        zurueck={{ name: 'Alle Leistungen', pfad: '/leistungen' }}
      >
        <p>{l.einleitung}</p>
      </PageHead>

      <section className="py-16 lg:py-24">
        <div className="wrap grid gap-12 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-20">
          <Schema />
          <div>
            <h2 className="h-md">{l.art === 'gewerk' ? 'Das planen wir' : 'Das fließt ein'}</h2>
            <ul className="mt-5 border-b border-tusche/15">
              {l.umfang.map((u) => (
                <li key={u} className="border-t border-tusche/15 py-3 text-lg leading-snug">{u}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="bg-blatt py-16 lg:py-24">
        <div className="wrap grid gap-14 lg:grid-cols-2 lg:gap-20">
          {l.abschnitte.map((a) => (
            <div key={a.titel} className="max-w-[38rem]">
              <h2 className="h-md">{a.titel}</h2>
              {a.absaetze.map((t) => <p key={t} className="mt-4">{t}</p>)}
              {a.punkte && <Strichliste punkte={a.punkte} className="mt-4" />}
            </div>
          ))}
        </div>
      </section>

      <section className="py-16 lg:py-24">
        <div className="wrap">
          <Fragen titel={`Häufige Fragen: ${l.name}`} fragen={l.fragen} />
          <p className="mt-14 flex flex-wrap gap-x-8 gap-y-3 text-lg">
            <span className="font-medium">Passt dazu:</span>
            {l.verwandt.map((v) => (
              <Link key={v} to={leistungPfad(v)} className="textlink">{findeLeistung(v)!.name}</Link>
            ))}
            <Link to="/tga-planer" className="textlink">Was macht ein TGA-Planer?</Link>
          </p>
        </div>
      </section>

      <Kontaktblock key={l.slug} titel="Fragen Sie Ihr Vorhaben an" betreff={l.name} />
    </Layout>
  );
};

export default LeistungDetailPage;
