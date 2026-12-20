import { useParams } from 'react-router-dom';
import Layout from '../components/Layout';
import PageHead from '../components/PageHead';
import Kontaktblock from '../components/Kontaktblock';
import { useProjekt } from '../lib/daten';
import NotFoundPage from './NotFoundPage';

const ProjectDetailPage = () => {
  const { id = '' } = useParams();
  const projekt = useProjekt(id);

  if (projekt === null) return <NotFoundPage />;
  if (!projekt) {
    return (
      <Layout meta={{ titel: 'Projekt | Ingenieurbüro Joos', text: '' }}>
        <p role="status" className="wrap py-32">Projekt wird geladen …</p>
      </Layout>
    );
  }

  return (
    <Layout meta={{ titel: `${projekt.title}, ${projekt.location} | Ingenieurbüro Joos`, text: projekt.description }}>
      <PageHead titel={projekt.title} zurueck={{ name: 'Alle Projekte', pfad: '/projekte' }}>
        <p>{projekt.description}</p>
      </PageHead>
      <article className="wrap py-16 lg:py-24">
        {projekt.image && (
          <img src={projekt.image} alt={`${projekt.title} in ${projekt.location}`} className="mb-16 max-h-[44rem] w-full rounded object-cover" />
        )}
        <div className="grid gap-14 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-20">
          <div className="max-w-[42rem] space-y-12">
            {projekt.challenges && (
              <section>
                <h2 className="h-md">Aufgabe</h2>
                <p className="mt-4 whitespace-pre-line text-lg">{projekt.challenges}</p>
              </section>
            )}
            {projekt.solution && (
              <section>
                <h2 className="h-md">Lösung</h2>
                <p className="mt-4 whitespace-pre-line text-lg">{projekt.solution}</p>
              </section>
            )}
          </div>
          <dl className="self-start border-b border-tusche/15">
            {[
              ['Ort', projekt.location],
              ['Art', projekt.category],
              ['Jahr', projekt.year],
            ].filter(([, wert]) => wert).map(([name, wert]) => (
              <div key={name} className="flex justify-between gap-6 border-t border-tusche/15 py-3 text-lg">
                <dt className="text-tusche/75">{name}</dt>
                <dd className="text-right font-medium">{wert}</dd>
              </div>
            ))}
            {!!projekt.details?.length && (
              <div className="border-t border-tusche/15 py-4">
                <dt className="text-lg text-tusche/75">Eckdaten</dt>
                <dd>
                  <ul className="mt-2 space-y-1.5">
                    {projekt.details.map((d) => <li key={d}>{d}</li>)}
                  </ul>
                </dd>
              </div>
            )}
          </dl>
        </div>
      </article>
      <Kontaktblock titel="Etwas Ähnliches geplant?" betreff={`Anfrage zum Projekt ${projekt.title}`} />
    </Layout>
  );
};

export default ProjectDetailPage;
