import { useLocation } from 'react-router-dom';
import Layout from '../components/Layout';
import PageHead from '../components/PageHead';
import ContactForm from '../components/ContactForm';
import MapEmbed from '../components/MapEmbed';
import { SITE } from '../lib/site';

const KontaktPage = () => {
  const { state } = useLocation();

  return (
    <Layout>
      <PageHead titel="Kontakt" ausschnitt="900 400 280 220">
        <p>
          Beschreiben Sie kurz Ihr Vorhaben, oder rufen Sie an. Je genauer wir Gebäude und Zeitplan
          kennen, desto schneller können wir einschätzen, was zu tun ist.
        </p>
      </PageHead>

      <section className="bg-tusche py-16 lg:py-24">
        <div className="wrap grid gap-14 text-white lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-20">
          <ContactForm key={state?.subject} betreff={state?.subject} />
          <div>
            <h2 className="h-md">Direkt ins Büro</h2>
            <p className="mt-5 font-sans text-[clamp(1.75rem,1.4rem+1.4vw,2.5rem)] font-semibold leading-tight">
              <a href={SITE.phoneHref} className="decoration-2 underline-offset-8 hover:underline">{SITE.phone}</a>
            </p>
            <p className="mt-3 text-lg">
              <a href={`mailto:${SITE.email}`} className="underline underline-offset-4">{SITE.email}</a>
            </p>
            <h3 className="mt-10 font-sans text-lg font-semibold">Bürozeiten</h3>
            <p className="mt-1 text-white/90">{SITE.hours}</p>
            <h3 className="mt-6 font-sans text-lg font-semibold">Anschrift</h3>
            <address className="mt-1 not-italic text-white/90">
              {SITE.name}<br />{SITE.street}<br />{SITE.zip} {SITE.city}
            </address>
          </div>
        </div>
      </section>

      <section className="bg-himmel py-16 lg:py-24">
        <div className="wrap">
          <h2 className="h-lg mb-8">Anfahrt</h2>
          <MapEmbed
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2642.07548475765!2d9.3527794!3d48.53178510000001!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x479992e53b94787d%3A0x7bd3a4e62a7c873!2sIngenieur%20B%C3%BCro%20Joos%20GmbH!5e0!3m2!1sde!2sde!4v1771323944099!5m2!1sde!2sde"
            title="Standort der Ingenieurbüro Joos GmbH"
          />
        </div>
      </section>
    </Layout>
  );
};

export default KontaktPage;
