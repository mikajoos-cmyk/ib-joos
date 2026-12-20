import { useState, type ChangeEvent, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2 } from 'lucide-react';
import { SITE } from '../lib/site';
import { sendeAnfrage } from '../lib/daten';

const LEER = { name: '', email: '', phone: '', subject: '', message: '', website: '' };

const FELDER = [
  { id: 'name', label: 'Name', type: 'text', auto: 'name', pflicht: true },
  { id: 'email', label: 'E-Mail', type: 'email', auto: 'email', pflicht: true },
  { id: 'phone', label: 'Telefon (optional)', type: 'tel', auto: 'tel', pflicht: false },
  { id: 'subject', label: 'Betreff', type: 'text', auto: 'off', pflicht: true },
] as const;

const ContactForm = ({ betreff = '' }: { betreff?: string }) => {
  const [daten, setDaten] = useState({ ...LEER, subject: betreff });
  const [status, setStatus] = useState<'bereit' | 'sendet' | 'gesendet' | 'fehler'>('bereit');

  const aendern = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setDaten({ ...daten, [e.target.name]: e.target.value });

  const absenden = async (e: FormEvent) => {
    e.preventDefault();
    setStatus('sendet');
    const ok = await sendeAnfrage(daten).catch(() => false);
    if (ok) setDaten(LEER);
    setStatus(ok ? 'gesendet' : 'fehler');
  };

  if (status === 'gesendet') {
    return (
      <div role="status" className="rounded bg-white p-8 text-tusche sm:p-10">
        <CheckCircle2 size={40} className="text-wasser" aria-hidden="true" />
        <h3 className="h-md mt-4">Ihre Nachricht ist angekommen</h3>
        <p className="mt-3">Vielen Dank. Wir melden uns per E-Mail oder Telefon bei Ihnen.</p>
        <button type="button" className="textlink mt-6" onClick={() => setStatus('bereit')}>
          Weitere Nachricht schreiben
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={absenden} className="rounded bg-white p-6 text-tusche sm:p-9">
      <div className="grid gap-5 sm:grid-cols-2">
        {FELDER.map((f) => (
          <div key={f.id}>
            <label htmlFor={f.id} className="font-medium">{f.label}</label>
            <input
              id={f.id}
              name={f.id}
              type={f.type}
              autoComplete={f.auto}
              required={f.pflicht}
              value={daten[f.id]}
              onChange={aendern}
              className="feld"
            />
          </div>
        ))}
        {/* Falle für Spam-Bots, für Menschen unsichtbar */}
        <div className="absolute -left-[9999px]" aria-hidden="true">
          <label htmlFor="website">Dieses Feld bitte frei lassen</label>
          <input id="website" name="website" tabIndex={-1} autoComplete="off" value={daten.website} onChange={aendern} />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="message" className="font-medium">Worum geht es?</label>
          <textarea
            id="message"
            name="message"
            required
            rows={5}
            value={daten.message}
            onChange={aendern}
            aria-describedby="message-hinweis"
            className="feld"
          />
          <p id="message-hinweis" className="mt-2 text-[0.9375rem] text-tusche/75">
            Hilfreich sind Ort, Gebäudeart, Baujahr und der gewünschte Zeitraum.
          </p>
        </div>
      </div>

      {status === 'fehler' && (
        <p role="alert" className="mt-5 rounded border-[1.5px] border-vorlauf p-4">
          Die Nachricht konnte nicht gesendet werden. Bitte versuchen Sie es erneut oder schreiben Sie an{' '}
          <a href={`mailto:${SITE.email}`} className="textlink">{SITE.email}</a>.
        </p>
      )}

      <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center">
        <button type="submit" disabled={status === 'sendet'} className="btn btn-vorlauf">
          {status === 'sendet' ? 'Wird gesendet …' : 'Nachricht senden'}
        </button>
        <p className="text-[0.9375rem] text-tusche/75">
          Wie wir Ihre Angaben verarbeiten, steht in der{' '}
          <Link to="/datenschutz" className="textlink">Datenschutzerklärung</Link>.
        </p>
      </div>
    </form>
  );
};

export default ContactForm;
