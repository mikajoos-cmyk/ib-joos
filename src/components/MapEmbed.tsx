import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Lageplan from './zeichnungen/Lageplan';

const STORAGE_KEY = 'ib-joos-maps-consent';

interface MapEmbedProps {
  src: string;
  title: string;
}

const readStoredConsent = (): boolean => {
  try {
    return localStorage.getItem(STORAGE_KEY) === 'true';
  } catch {
    return false;
  }
};

/**
 * Zwei-Klick-Lösung für Google Maps: Die Karte (und damit jede Verbindung zu
 * Google) wird erst geladen, nachdem der Nutzer aktiv eingewilligt hat
 * (Art. 6 Abs. 1 lit. a DSGVO, § 25 Abs. 1 TDDDG).
 */
const MapEmbed = ({ src, title }: MapEmbedProps) => {
  const [consented, setConsented] = useState(false);
  const [remember, setRemember] = useState(false);

  // Erst nach dem Hydrieren lesen, damit vorgerendertes HTML und Browser übereinstimmen.
  useEffect(() => setConsented(readStoredConsent()), []);

  const handleConsent = () => {
    if (remember) {
      try {
        localStorage.setItem(STORAGE_KEY, 'true');
      } catch {
        // localStorage nicht verfügbar – Auswahl gilt nur für diese Sitzung
      }
    }
    setConsented(true);
  };

  if (consented) {
    return (
      <iframe
        src={src}
        className="block h-[30rem] w-full rounded border-0"
        allowFullScreen
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        title={title}
      />
    );
  }

  return (
    <div className="grid items-center gap-8 rounded bg-white p-6 sm:p-10 lg:grid-cols-2 lg:gap-16">
      <Lageplan className="mx-auto h-auto w-full max-w-md" />
      <div>
        <h3 className="h-md">Route planen</h3>
        <p className="mt-4">
          Beim Laden der Karte werden Daten, unter anderem Ihre IP-Adresse, an Google übertragen.
          Dabei findet eine Übermittlung in die USA statt. Details stehen in unserer{' '}
          <Link to="/datenschutz" className="textlink">Datenschutzerklärung</Link>.
        </p>
        <label className="mt-5 flex items-start gap-3">
          <input
            type="checkbox"
            checked={remember}
            onChange={(e) => setRemember(e.target.checked)}
            className="mt-1 h-5 w-5 shrink-0 accent-ruecklauf"
          />
          Meine Auswahl für zukünftige Besuche merken
        </label>
        <button type="button" onClick={handleConsent} className="btn btn-linie mt-6">
          Google Maps laden
        </button>
      </div>
    </div>
  );
};

export default MapEmbed;
