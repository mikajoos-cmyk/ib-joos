import { Link } from 'react-router-dom';
import Layout from '../components/Layout';
import PageHead from '../components/PageHead';
import Phasen from '../components/Phasen';
import Fragen from '../components/Fragen';
import Kontaktblock from '../components/Kontaktblock';
import { TGA_FRAGEN } from '../content/leistungen';

const TgaPlanerPage = () => (
  <Layout>
    <PageHead titel="Was macht ein TGA-Planer?" ausschnitt="440 420 560 340">
      <p>
        Ein TGA-Planer plant die technische Gebäudeausrüstung: Heizung, Lüftung, Klima, Sanitär und
        je nach Büro auch Elektrotechnik. Er berechnet den Bedarf, legt Anlagen und Leitungswege
        fest, schreibt die Arbeiten aus und überwacht die Ausführung.
      </p>
    </PageHead>

    <section className="py-16 lg:py-24">
      <div className="wrap grid gap-14 lg:grid-cols-2 lg:gap-20">
        <div className="max-w-[38rem]">
          <h2 className="h-md">Bindeglied zwischen Architektur und Handwerk</h2>
          <p className="mt-4">
            Architekten entwerfen das Gebäude, Fachbetriebe bauen die Anlagen ein. Dazwischen müssen
            Leistungen berechnet, Schächte dimensioniert und Durchbrüche abgestimmt werden. Das ist
            die Aufgabe der Fachplanung, auch Haustechnikplanung oder HLS-Planung genannt.
          </p>
        </div>
        <div className="max-w-[38rem]">
          <h2 className="h-md">Was Bauherren davon haben</h2>
          <p className="mt-4">
            Alle Betriebe bieten auf Grundlage desselben Leistungsverzeichnisses an, die Angebote
            werden vergleichbar. Anlagen sind nach Bedarf ausgelegt, etwa auf Basis einer{' '}
            <Link to="/leistungen/heizlastberechnung" className="textlink">Heizlastberechnung</Link>,
            und jemand prüft auf Ihrer Seite, ob die Ausführung dem Plan entspricht.
          </p>
        </div>
      </div>
    </section>

    <section className="bg-blatt py-16 lg:py-24">
      <div className="wrap">
        <h2 className="h-lg">Leistungsphasen der HOAI für die TGA</h2>
        <p className="lead mb-12 mt-5 max-w-3xl">
          Die Honorarordnung für Architekten und Ingenieure teilt die Planung in neun Phasen. Der
          größte Anteil entfällt auf die Überwachung der Ausführung, gefolgt von der
          Ausführungsplanung.
        </p>
        <Phasen ausfuehrlich />
      </div>
    </section>

    <section className="py-16 lg:py-24">
      <div className="wrap">
        <Fragen titel="Fragen zu Kosten und Zusammenarbeit" fragen={TGA_FRAGEN} />
      </div>
    </section>

    <Kontaktblock />
  </Layout>
);

export default TgaPlanerPage;
