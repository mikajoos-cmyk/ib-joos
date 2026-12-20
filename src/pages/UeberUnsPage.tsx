import Layout from '../components/Layout';
import PageHead from '../components/PageHead';
import Kontaktblock from '../components/Kontaktblock';
import Lageplan from '../components/zeichnungen/Lageplan';
import { SITE } from '../lib/site';
import { useTeam } from '../lib/daten';

const GRUNDSAETZE = [
  {
    titel: 'Rechnen, bevor gezeichnet wird',
    text: 'Heizlast, Luftmengen und Rohrnetz bestimmen die Anlage. So wird sie weder zu groß noch zu knapp.',
  },
  {
    titel: 'Alle Gewerke auf einem Plan',
    text: 'Heizung, Lüftung und Sanitär brauchen dieselben Schächte. Wir stimmen sie ab, solange Änderungen nur einen Strich auf dem Papier kosten.',
  },
  {
    titel: 'Bis zur Abnahme dabei',
    text: 'Auf Wunsch übernehmen wir Bauüberwachung, Bauleitung, Abnahme und die Prüfung der Abrechnung.',
  },
];

const UeberUnsPage = () => {
  const team = useTeam();

  return (
    <Layout>
      <PageHead titel="Planung aus Dettingen an der Erms" ausschnitt="900 400 280 220">
        <p>
          Das Ingenieurbüro Joos plant seit über 20 Jahren Heizungs-, Lüftungs-, Klima- und
          Sanitäranlagen. Wir sind ein Team von drei Personen und begleiten Vorhaben von der ersten
          Berechnung bis zur Abnahme.
        </p>
      </PageHead>

      <section className="py-16 lg:py-24">
        <div className="wrap">
          <h2 className="h-lg">So arbeiten wir</h2>
          <div className="mt-10 grid gap-10 md:grid-cols-3 lg:gap-14">
            {GRUNDSAETZE.map((g) => (
              <div key={g.titel} className="border-t-[3px] border-tusche pt-5">
                <h3 className="h-md">{g.titel}</h3>
                <p className="mt-3">{g.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-blatt py-16 lg:py-24">
        <div className="wrap grid gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-20">
          <h2 className="h-lg">Ihre Ansprechpartner</h2>
          {team?.length ? (
            <ul className="grid gap-10 sm:grid-cols-2">
              {team.map((t) => (
                <li key={t.id}>
                  {t.image && <img src={t.image} alt={t.name} loading="lazy" className="mb-4 aspect-[4/5] w-full rounded object-cover" />}
                  <h3 className="h-md">{t.name}</h3>
                  <p className="font-medium text-tusche/75">{t.position}</p>
                  {t.bio && <p className="mt-2">{t.bio}</p>}
                </li>
              ))}
            </ul>
          ) : (
            <ul className="border-b border-tusche/20">
              {SITE.directors.map((name) => (
                <li key={name} className="flex flex-wrap items-baseline justify-between gap-x-8 border-t border-tusche/20 py-6">
                  <h3 className="font-sans text-[clamp(1.75rem,1.4rem+1.5vw,2.5rem)] font-semibold">{name}</h3>
                  <p className="text-lg">Geschäftsführer</p>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>

      <section className="overflow-hidden bg-himmel py-16 lg:py-24">
        <div className="wrap grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <h2 className="h-lg">Zwischen Metzingen und Bad Urach</h2>
            <p className="lead mt-5">
              Unser Büro liegt im Ermstal im Landkreis Reutlingen. Reutlingen, Metzingen, Bad Urach,
              Nürtingen und Tübingen sind von hier aus schnell erreicht.
            </p>
            <address className="mt-6 text-lg not-italic">
              {SITE.street}<br />{SITE.zip} {SITE.city}
            </address>
          </div>
          <Lageplan className="mx-auto h-auto w-full max-w-xl" />
        </div>
      </section>

      <Kontaktblock />
    </Layout>
  );
};

export default UeberUnsPage;
