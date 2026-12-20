import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import Layout from '../components/Layout';
import PageHead from '../components/PageHead';
import { SITE } from '../lib/site';
import { useStellen } from '../lib/daten';

const ANGEBOT = [
  {
    titel: 'Ganze Projekte statt Teilaufgaben',
    text: 'In einem Büro unserer Größe begleiten Sie ein Vorhaben von der Berechnung bis auf die Baustelle.',
  },
  {
    titel: 'Flexible Arbeitszeiten',
    text: 'Wir stimmen die Zeiten im Team ab. Bei drei Personen geht das im direkten Gespräch.',
  },
  {
    titel: 'Weiterbildung',
    text: 'Normen, Wärmepumpentechnik und Planungssoftware ändern sich laufend. Wir bleiben gemeinsam auf dem Stand.',
  },
];

const KarrierePage = () => {
  const stellen = useStellen();

  return (
    <Layout>
      <PageHead titel="Arbeiten im Ingenieurbüro Joos" ausschnitt="900 280 280 290">
        <p>
          Wir planen Heizung, Lüftung, Klima und Sanitär in einem kleinen Team mit kurzen Wegen,
          mitten im Ermstal.
        </p>
      </PageHead>

      <section className="py-16 lg:py-24">
        <div className="wrap">
          <h2 className="h-lg">Offene Stellen</h2>
          {stellen?.length ? (
            <ul className="mt-10 border-b border-tusche/20">
              {stellen.map((s) => (
                <li key={s.id} className="border-t border-tusche/20">
                  <Link to={`/karriere/${s.id}`} className="group flex items-center justify-between gap-8 py-7">
                    <div>
                      <h3 className="h-md decoration-2 underline-offset-4 group-hover:underline">{s.title}</h3>
                      <p className="mt-1 text-tusche/75">{[s.location, s.type].filter(Boolean).join(', ')}</p>
                    </div>
                    <ArrowRight size={26} className="shrink-0" aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <div className="mt-6 max-w-2xl">
              <p className="lead">
                {stellen
                  ? 'Zurzeit ist keine Stelle ausgeschrieben. Wenn Sie in der TGA-Planung arbeiten oder einsteigen möchten, schreiben Sie uns trotzdem.'
                  : 'Ausgeschriebene Stellen erscheinen hier. Auskunft geben wir auch per Telefon und E-Mail.'}
              </p>
              <a href={`mailto:${SITE.email}?subject=Initiativbewerbung`} className="btn btn-vorlauf mt-7">
                Initiativ bewerben
              </a>
            </div>
          )}
        </div>
      </section>

      <section className="bg-blatt py-16 lg:py-24">
        <div className="wrap">
          <h2 className="h-lg">Was Sie erwartet</h2>
          <div className="mt-10 grid gap-10 md:grid-cols-3 lg:gap-14">
            {ANGEBOT.map((a) => (
              <div key={a.titel} className="border-t-[3px] border-tusche pt-5">
                <h3 className="h-md">{a.titel}</h3>
                <p className="mt-3">{a.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default KarrierePage;
