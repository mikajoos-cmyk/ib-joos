import Layout from '../components/Layout';
import PageHead from '../components/PageHead';

const ImpressumPage = () => (
  <Layout>
    <PageHead titel="Impressum">
      <p>Angaben gemäß § 5 Digitale-Dienste-Gesetz (DDG) und § 18 Medienstaatsvertrag (MStV).</p>
    </PageHead>
    <div className="wrap py-16 lg:py-24">
      <div className="max-w-[44rem] space-y-12 [overflow-wrap:anywhere]">
        <div>
          <h2 className="h-md mb-4">Diensteanbieter</h2>
          <p>
            Ingenieurbüro Joos GmbH Heizungs-Sanitär- und Klimatechnik
            <br />
            Burgstraße 19
            <br />
            72581 Dettingen an der Erms
            <br />
            Deutschland
          </p>
        </div>

        <div>
          <h2 className="h-md mb-4">
            Vertretungsberechtigte Geschäftsführer
          </h2>
          <p>
            Andreas Joos
            <br />
            Walter Joos
          </p>
        </div>

        <div>
          <h2 className="h-md mb-4">Kontakt</h2>
          <p>
            Telefon:{' '}
            <a
              href="tel:0049712388261"
              className="textlink"
            >
              +49 7123 88261
            </a>
            <br />
            E-Mail:{' '}
            <a
              href="mailto:info@ib-joos-gmbh.de"
              className="textlink"
            >
              info@ib-joos-gmbh.de
            </a>
          </p>
        </div>

        <div>
          <h2 className="h-md mb-4">Handelsregister</h2>
          <p>
            Registergericht: Amtsgericht Stuttgart
            <br />
            Registernummer: HRB 361109
            <br />
            EU-Identifikationsnummer (EUID): DEB8534.HRB361109
          </p>
        </div>

        <div>
          <h2 className="h-md mb-4">Steuernummer</h2>
          <p>
            Steuernummer: 89078/18378
          </p>
        </div>

        <div>
          <h2 className="h-md mb-4">
            Unternehmensgegenstand
          </h2>
          <p>
            Planung, Konstruktion und Projektierung von Heizungs-, Sanitär- und Klimaanlagen
            aller Art, sowie die Durchführung sämtlicher Ingenieur- und
            Beratungsdienstleistungen in diesen Bereichen. Desweiteren die Bauüberwachung, die
            Bauleitung, die Abnahmen und Abrechnungen dieser Gewerke.
          </p>
        </div>

        <div>
          <h2 className="h-md mb-4">
            Redaktionell verantwortlich (§ 18 Abs. 2 MStV)
          </h2>
          <p>
            Andreas Joos, Walter Joos
            <br />
            Ingenieurbüro Joos GmbH Heizungs-Sanitär- und Klimatechnik
            <br />
            Burgstraße 19, 72581 Dettingen an der Erms
          </p>
        </div>

        <div>
          <h2 className="h-md mb-4">
            Verbraucherstreitbeilegung / Universalschlichtungsstelle
          </h2>
          <p>
            Wir sind nicht bereit und nicht verpflichtet, an Streitbeilegungsverfahren vor
            einer Verbraucherschlichtungsstelle teilzunehmen.
          </p>
        </div>

        <div>
          <h2 className="h-md mb-4">Haftung für Inhalte</h2>
          <p>
            Als Diensteanbieter sind wir gemäß § 7 Abs. 1 DDG für eigene Inhalte auf diesen
            Seiten nach den allgemeinen Gesetzen verantwortlich. Nach §§ 8 bis 10 DDG sind wir
            als Diensteanbieter jedoch nicht verpflichtet, übermittelte oder gespeicherte
            fremde Informationen zu überwachen oder nach Umständen zu forschen, die auf eine
            rechtswidrige Tätigkeit hinweisen. Verpflichtungen zur Entfernung oder Sperrung der
            Nutzung von Informationen nach den allgemeinen Gesetzen bleiben hiervon unberührt.
            Eine diesbezügliche Haftung ist jedoch erst ab dem Zeitpunkt der Kenntnis einer
            konkreten Rechtsverletzung möglich. Bei Bekanntwerden von entsprechenden
            Rechtsverletzungen werden wir diese Inhalte umgehend entfernen.
          </p>
        </div>

        <div>
          <h2 className="h-md mb-4">Haftung für Links</h2>
          <p>
            Unser Angebot enthält Links zu externen Websites Dritter, auf deren Inhalte wir
            keinen Einfluss haben. Deshalb können wir für diese fremden Inhalte auch keine
            Gewähr übernehmen. Für die Inhalte der verlinkten Seiten ist stets der jeweilige
            Anbieter oder Betreiber der Seiten verantwortlich. Die verlinkten Seiten wurden zum
            Zeitpunkt der Verlinkung auf mögliche Rechtsverstöße überprüft. Rechtswidrige
            Inhalte waren zum Zeitpunkt der Verlinkung nicht erkennbar. Eine permanente
            inhaltliche Kontrolle der verlinkten Seiten ist jedoch ohne konkrete Anhaltspunkte
            einer Rechtsverletzung nicht zumutbar. Bei Bekanntwerden von Rechtsverletzungen
            werden wir derartige Links umgehend entfernen.
          </p>
        </div>

        <div>
          <h2 className="h-md mb-4">Urheberrecht</h2>
          <p>
            Die durch die Seitenbetreiber erstellten Inhalte und Werke auf diesen Seiten
            unterliegen dem deutschen Urheberrecht. Die Vervielfältigung, Bearbeitung,
            Verbreitung und jede Art der Verwertung außerhalb der Grenzen des Urheberrechtes
            bedürfen der schriftlichen Zustimmung des jeweiligen Autors bzw. Erstellers.
            Downloads und Kopien dieser Seite sind nur für den privaten, nicht kommerziellen
            Gebrauch gestattet. Soweit die Inhalte auf dieser Seite nicht vom Betreiber
            erstellt wurden, werden die Urheberrechte Dritter beachtet. Insbesondere werden
            Inhalte Dritter als solche gekennzeichnet. Sollten Sie trotzdem auf eine
            Urheberrechtsverletzung aufmerksam werden, bitten wir um einen entsprechenden
            Hinweis. Bei Bekanntwerden von Rechtsverletzungen werden wir derartige Inhalte
            umgehend entfernen.
          </p>
        </div>
      </div>
    </div>
  </Layout>
);

export default ImpressumPage;
