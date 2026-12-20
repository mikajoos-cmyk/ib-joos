import { Link } from 'react-router-dom';
import Layout from '../components/Layout';
import PageHead from '../components/PageHead';
import Kontaktblock from '../components/Kontaktblock';
import Strichliste from '../components/Strichliste';
import { SCHEMA } from '../components/zeichnungen/Schemata';
import { GEWERKE, THEMEN, leistungPfad } from '../content/leistungen';
import { useWeitereLeistungen } from '../lib/daten';

const LeistungenPage = () => {
  const weitere = useWeitereLeistungen();

  return (
    <Layout>
      <PageHead titel="HLS-Planung aus einer Hand" ausschnitt="690 290 480 290">
        <p>
          Heizung, Lüftung und Sanitär teilen sich Schächte, Decken und den Technikraum. Wir planen
          die Gewerke gemeinsam, damit sie sich auf der Baustelle nicht in die Quere kommen.
        </p>
      </PageHead>

      <div className="wrap">
        {GEWERKE.map((g) => {
          const Schema = SCHEMA[g.slug];
          return (
            <section
              key={g.slug}
              className="grid gap-10 border-b border-tusche/15 py-16 last:border-b-0 lg:grid-cols-2 lg:gap-20 lg:py-24"
            >
              <div>
                <h2 className="h-lg">{g.name}</h2>
                <p className="lead mt-5">{g.kurz}</p>
                <Strichliste punkte={g.umfang} className="mt-6" />
                <Link to={leistungPfad(g.slug)} className="btn btn-linie mt-8">
                  {g.name} im Detail
                </Link>
              </div>
              <div className="self-center">
                <Schema />
              </div>
            </section>
          );
        })}
      </div>

      <section className="bg-blatt py-20 lg:py-28">
        <div className="wrap">
          <h2 className="h-lg">Berechnungen und Nachweise</h2>
          <div className="mt-10 grid gap-10 md:grid-cols-3 lg:gap-14">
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

      {!!weitere?.length && (
        <section className="py-20 lg:py-28">
          <div className="wrap">
            <h2 className="h-lg">Weitere Leistungen</h2>
            <div className="mt-10 grid gap-10 md:grid-cols-2">
              {weitere.map((s) => (
                <div key={s.id}>
                  {s.image && (
                    <img src={s.image} alt={s.title} loading="lazy" className="mb-5 aspect-[16/9] w-full rounded object-cover" />
                  )}
                  <h3 className="h-md">{s.title}</h3>
                  <p className="mt-3">{s.description}</p>
                  <Strichliste punkte={s.details} className="mt-4" />
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      <Kontaktblock />
    </Layout>
  );
};

export default LeistungenPage;
