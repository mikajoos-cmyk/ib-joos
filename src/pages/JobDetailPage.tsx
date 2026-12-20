import { Link, useParams } from 'react-router-dom';
import Layout from '../components/Layout';
import PageHead from '../components/PageHead';
import Strichliste from '../components/Strichliste';
import { SITE } from '../lib/site';
import { useStelle } from '../lib/daten';
import NotFoundPage from './NotFoundPage';

const JobDetailPage = () => {
  const { id = '' } = useParams();
  const stelle = useStelle(id);

  if (stelle === null) return <NotFoundPage />;
  if (!stelle) {
    return (
      <Layout meta={{ titel: 'Stellenangebot | Ingenieurbüro Joos', text: '' }}>
        <p role="status" className="wrap py-32">Stellenangebot wird geladen …</p>
      </Layout>
    );
  }

  return (
    <Layout meta={{ titel: `${stelle.title} in ${stelle.location} | Ingenieurbüro Joos`, text: stelle.description }}>
      <PageHead titel={stelle.title} zurueck={{ name: 'Alle Stellen', pfad: '/karriere' }}>
        <p>{stelle.description}</p>
      </PageHead>
      <div className="wrap grid gap-14 py-16 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-20 lg:py-24">
        <div className="max-w-[42rem] space-y-12">
          {([
            ['Ihre Aufgaben', stelle.responsibilities],
            ['Ihr Profil', stelle.requirements],
            ['Wir bieten', stelle.benefits],
          ] as const).map(([titel, punkte]) => !!punkte?.length && (
            <section key={titel}>
              <h2 className="h-md">{titel}</h2>
              <Strichliste punkte={punkte} className="mt-4 text-lg" />
            </section>
          ))}
        </div>
        <aside className="self-start rounded bg-himmel p-7 sm:p-9">
          <dl className="space-y-3 text-lg">
            {[
              ['Ort', stelle.location],
              ['Umfang', stelle.type],
              ['Gehalt', stelle.salary],
              ['Beginn', stelle.start_date],
            ].filter(([, wert]) => wert).map(([name, wert]) => (
              <div key={name} className="flex justify-between gap-6">
                <dt className="text-tusche/75">{name}</dt>
                <dd className="text-right font-medium">{wert}</dd>
              </div>
            ))}
          </dl>
          <Link to="/kontakt" state={{ subject: `Bewerbung: ${stelle.title}` }} className="btn btn-vorlauf mt-8 w-full">
            Jetzt bewerben
          </Link>
          <p className="mt-5">
            Unterlagen gern per E-Mail an{' '}
            <a href={`mailto:${SITE.email}`} className="textlink">{SITE.email}</a>, Fragen unter{' '}
            <a href={SITE.phoneHref} className="textlink">{SITE.phone}</a>.
          </p>
        </aside>
      </div>
    </Layout>
  );
};

export default JobDetailPage;
