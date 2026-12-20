import { SITE } from '../lib/site';
import ContactForm from './ContactForm';

const Kontaktblock = ({ titel = 'Erzählen Sie uns von Ihrem Gebäude', betreff }: { titel?: string; betreff?: string }) => (
  <section className="bg-tusche py-20 text-white lg:py-28">
    <div className="wrap grid gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-20">
      <div>
        <h2 className="h-lg">{titel}</h2>
        <p className="lead mt-5 max-w-md text-white/85">
          Neubau, Sanierung oder eine einzelne Berechnung: Schreiben Sie uns kurz, worum es geht,
          oder rufen Sie direkt im Büro an.
        </p>
        <p className="mt-8 font-sans text-[clamp(1.75rem,1.4rem+1.4vw,2.5rem)] font-semibold leading-tight">
          <a href={SITE.phoneHref} className="decoration-2 underline-offset-8 hover:underline">{SITE.phone}</a>
        </p>
        <p className="mt-3 text-lg">
          <a href={`mailto:${SITE.email}`} className="underline underline-offset-4 hover:decoration-strom">{SITE.email}</a>
        </p>
        <p className="mt-6 text-white/85">{SITE.hours}</p>
      </div>
      <ContactForm betreff={betreff} />
    </div>
  </section>
);

export default Kontaktblock;
