import type { ReactNode } from 'react';
import Layout from '../components/Layout';
import PageHead from '../components/PageHead';

const Abschnitt = ({ titel, children }: { titel: string; children: ReactNode }) => (
  <div>
    <h2 className="h-md mb-4">{titel}</h2>
    <div className="space-y-4">{children}</div>
  </div>
);

const DatenschutzPage = () => (
  <Layout>
    <PageHead titel="Datenschutzerklärung">
      <p>Informationen zur Verarbeitung personenbezogener Daten gemäß Art. 13, 14 DSGVO.</p>
    </PageHead>
    <div className="wrap py-16 lg:py-24">
      <div className="max-w-[44rem] space-y-12 [overflow-wrap:anywhere]">
        <Abschnitt titel="1. Verantwortlicher">
          <p>
            Verantwortlicher im Sinne der Datenschutz-Grundverordnung (DSGVO) und anderer
            nationaler Datenschutzgesetze der Mitgliedstaaten sowie sonstiger
            datenschutzrechtlicher Bestimmungen ist:
          </p>
          <p>
            Ingenieurbüro Joos GmbH Heizungs-Sanitär- und Klimatechnik
            <br />
            Burgstraße 19
            <br />
            72581 Dettingen an der Erms
            <br />
            Deutschland
            <br />
            <br />
            Vertreten durch die Geschäftsführer: Andreas Joos, Walter Joos
            <br />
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
        </Abschnitt>

        <Abschnitt titel="2. Datenschutzbeauftragter">
          <p>
            Wir haben keinen Datenschutzbeauftragten bestellt, da die gesetzlichen
            Voraussetzungen hierfür (Art. 37 DSGVO i. V. m. § 38 BDSG) nicht vorliegen.
            Ansprechpartner für alle Fragen zum Datenschutz ist der unter Ziffer 1 genannte
            Verantwortliche.
          </p>
        </Abschnitt>

        <Abschnitt titel="3. Allgemeines zur Datenverarbeitung">
          <p>
            Wir verarbeiten personenbezogene Daten unserer Nutzer grundsätzlich nur, soweit
            dies zur Bereitstellung einer funktionsfähigen Website sowie unserer Inhalte und
            Leistungen erforderlich ist. Die Verarbeitung erfolgt regelmäßig nur nach
            Einwilligung des Nutzers oder wenn eine Rechtsgrundlage dies gestattet.
          </p>
          <p>
            <strong>Rechtsgrundlagen:</strong> Art. 6 Abs. 1 lit. a DSGVO (Einwilligung),
            Art. 6 Abs. 1 lit. b DSGVO (Vertrag / vorvertragliche Maßnahmen), Art. 6 Abs. 1
            lit. c DSGVO (rechtliche Verpflichtung) sowie Art. 6 Abs. 1 lit. f DSGVO
            (berechtigtes Interesse). Für den Zugriff auf Informationen im Endgerät des
            Nutzers bzw. das Speichern von Informationen darauf gilt zusätzlich § 25 TDDDG.
          </p>
          <p>
            <strong>Speicherdauer / Löschung:</strong> Die personenbezogenen Daten werden
            gelöscht oder gesperrt, sobald der Zweck der Speicherung entfällt. Eine
            Speicherung darüber hinaus erfolgt, wenn dies durch gesetzliche Aufbewahrungs­fristen
            (insbesondere aus HGB und AO, i. d. R. 6 bzw. 10 Jahre) vorgesehen ist.
          </p>
        </Abschnitt>

        <Abschnitt titel="4. Bereitstellung der Website und Server-Logfiles">
          <p>
            Bei jedem Aufruf der Website erfasst das System automatisiert Daten und
            Informationen des aufrufenden Endgeräts. Folgende Daten werden hierbei erhoben:
          </p>
          <ul className="list-disc pl-6 space-y-1">
            <li>IP-Adresse des anfragenden Rechners</li>
            <li>Datum und Uhrzeit des Zugriffs</li>
            <li>aufgerufene Seite / Datei sowie übertragene Datenmenge</li>
            <li>Meldung, ob der Abruf erfolgreich war</li>
            <li>verwendeter Browsertyp und dessen Version</li>
            <li>Betriebssystem des Nutzers</li>
            <li>zuvor besuchte Seite (Referrer)</li>
          </ul>
          <p>
            Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO. Unser berechtigtes Interesse
            besteht in der technischen Bereitstellung, der Stabilität und der Sicherheit der
            Website. Die Logfiles werden vom Hoster nur kurzzeitig vorgehalten und in der
            Regel nach wenigen Tagen, spätestens jedoch nach 30 Tagen automatisch gelöscht,
            sofern keine sicherheitsrelevanten Ereignisse eine längere Speicherung erfordern.
          </p>
        </Abschnitt>

        <Abschnitt titel="5. Hosting">
          <p>
            Diese Website wird bei einem externen Dienstleister gehostet (Hoster). Die
            personenbezogenen Daten, die auf dieser Website erfasst werden, werden auf den
            Servern des Hosters gespeichert.
          </p>
          <p>
            Hoster ist die Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, USA.
          </p>
          <p>
            Die Nutzung des Hosters erfolgt auf Grundlage von Art. 6 Abs. 1 lit. f DSGVO
            (berechtigtes Interesse an einer sicheren und effizienten Bereitstellung unseres
            Onlineangebots). Mit dem Hoster besteht ein Vertrag über Auftragsverarbeitung
            nach Art. 28 DSGVO (Data Processing Addendum), der Bestandteil der
            Nutzungsbedingungen von Vercel ist. Da der Hoster seinen Sitz in den USA hat, kann
            eine Übermittlung personenbezogener Daten in die USA nicht ausgeschlossen werden;
            sie wird auf die EU-Standardvertragsklauseln (Art. 46 Abs. 2 lit. c DSGVO)
            gestützt.
          </p>
        </Abschnitt>

        <Abschnitt titel="6. Datenbank- und Backend-Dienst (Supabase)">
          <p>
            Zur Speicherung von Inhalten (z. B. Leistungen, Projekte, Stellenangebote) sowie
            der über das Kontaktformular übermittelten Anfragen und für die Authentifizierung
            im internen Verwaltungsbereich nutzen wir den Dienst Supabase.
          </p>
          <p>
            Anbieter ist die Supabase Pte. Ltd., 65 Chulia Street #38-02/03, OCBC Centre,
            Singapur 049513.
          </p>
          <p>
            Beim Aufruf der Website werden Anfragen an die Supabase-Server gesendet; dabei
            wird die IP-Adresse des Nutzers verarbeitet. Rechtsgrundlage ist Art. 6 Abs. 1
            lit. f DSGVO (berechtigtes Interesse am Betrieb der Website) sowie, soweit
            Vertrags- oder Anfragedaten betroffen sind, Art. 6 Abs. 1 lit. b DSGVO. Mit dem
            Anbieter besteht ein Auftragsverarbeitungsvertrag nach Art. 28 DSGVO (Data
            Processing Addendum), der Bestandteil der Nutzungsbedingungen von Supabase ist.
            Soweit Daten in ein Drittland außerhalb der EU bzw. des EWR übermittelt werden
            oder von dort aus darauf zugegriffen wird, erfolgt dies auf Grundlage der
            EU-Standardvertragsklauseln (Art. 46 Abs. 2 lit. c DSGVO).
          </p>
        </Abschnitt>

        <Abschnitt titel="7. Kontaktformular und Kontaktaufnahme per E-Mail / Telefon">
          <p>
            Auf unserer Website steht ein Kontaktformular zur Verfügung, das für die
            elektronische Kontaktaufnahme genutzt werden kann. Nimmt ein Nutzer diese
            Möglichkeit wahr, werden die in der Eingabemaske eingegebenen Daten an uns
            übermittelt und gespeichert. Dies sind:
          </p>
          <ul className="list-disc pl-6 space-y-1">
            <li>Name</li>
            <li>E-Mail-Adresse</li>
            <li>Telefonnummer (optional)</li>
            <li>Betreff</li>
            <li>Nachrichtentext</li>
            <li>Datum und Uhrzeit der Übermittlung</li>
          </ul>
          <p>
            Die Speicherung der Anfragen erfolgt in unserer bei Supabase gehosteten Datenbank
            (siehe Ziffer 6). Alternativ ist eine Kontaktaufnahme über die bereitgestellte
            E-Mail-Adresse oder telefonisch möglich; in diesem Fall werden die mit der
            E-Mail bzw. dem Anruf übermittelten personenbezogenen Daten gespeichert.
          </p>
          <p>
            Zusätzlich werden die Angaben aus dem Kontaktformular per E-Mail an unser Büro
            weitergeleitet. Dafür nutzen wir den Versanddienst Resend der Plus Five Five, Inc., 2261
            Market Street #5039, San Francisco, CA 94114, USA. Mit dem Anbieter besteht ein Vertrag
            über Auftragsverarbeitung nach Art. 28 DSGVO (Data Processing Addendum), der Bestandteil
            der Nutzungsbedingungen von Resend ist. Die Daten werden dabei in den USA verarbeitet;
            die Übermittlung wird auf die EU-Standardvertragsklauseln (Art. 46 Abs. 2 lit. c DSGVO)
            gestützt.
          </p>
          <p>
            Zweck der Verarbeitung ist die Bearbeitung der Kontaktanfrage. Rechtsgrundlage
            ist Art. 6 Abs. 1 lit. b DSGVO, sofern die Anfrage auf den Abschluss oder die
            Durchführung eines Vertrags gerichtet ist, im Übrigen Art. 6 Abs. 1 lit. f DSGVO
            (berechtigtes Interesse an der Beantwortung von Anfragen).
          </p>
          <p>
            Die Daten werden gelöscht, sobald sie für die Erreichung des Zwecks ihrer
            Erhebung nicht mehr erforderlich sind. Dies ist in der Regel der Fall, wenn die
            jeweilige Anfrage abschließend bearbeitet ist und keine gesetzlichen
            Aufbewahrungsfristen (z. B. für Geschäftsbriefe nach § 257 HGB, § 147 AO)
            entgegenstehen.
          </p>
        </Abschnitt>

        <Abschnitt titel="8. Bewerbungen">
          <p>
            Über das Kontaktformular sowie per E-Mail können Bewerbungen auf ausgeschriebene
            Stellen übermittelt werden. Wir verarbeiten die übermittelten Bewerberdaten zur
            Durchführung des Bewerbungsverfahrens. Rechtsgrundlage ist § 26 Abs. 1 BDSG
            i. V. m. Art. 88 DSGVO sowie Art. 6 Abs. 1 lit. b DSGVO
            (Anbahnung eines Beschäftigungsverhältnisses).
          </p>
          <p>
            Kommt kein Beschäftigungsverhältnis zustande, werden die Bewerberdaten in der
            Regel sechs Monate nach Abschluss des Bewerbungsverfahrens gelöscht, sofern der
            Löschung keine gesetzlichen Vorschriften entgegenstehen oder die bewerbende
            Person in eine längere Speicherung (z. B. Aufnahme in einen Bewerberpool)
            eingewilligt hat.
          </p>
        </Abschnitt>

        <Abschnitt titel="9. Karten-Einbindung: Google Maps">
          <p>
            Auf der Kontaktseite binden wir Kartenmaterial des Dienstes Google Maps ein.
            Anbieter ist die Google Ireland Limited, Gordon House, Barrow Street, Dublin 4,
            Irland („Google").
          </p>
          <p>
            Wir binden die Karte über eine sogenannte Zwei-Klick-Lösung ein: Beim Aufruf der
            Kontaktseite wird zunächst nur ein Hinweisfeld angezeigt; eine Verbindung zu
            Google besteht zu diesem Zeitpunkt nicht. Erst wenn Sie aktiv auf die
            Schaltfläche „Google Maps laden" klicken, wird die interaktive Karte nachgeladen
            und eine Verbindung zu den Servern von Google hergestellt. Dabei wird u. a. Ihre
            IP-Adresse an Google übertragen; eine Übermittlung in die USA findet statt. Die
            weitere Verarbeitung durch Google erfolgt nach dessen Datenschutzerklärung.
          </p>
          <p>
            Rechtsgrundlage für das Laden der Karte ist Ihre Einwilligung gemäß Art. 6 Abs. 1
            lit. a DSGVO und § 25 Abs. 1 TDDDG. Die Erteilung der Einwilligung ist freiwillig
            und kann jederzeit mit Wirkung für die Zukunft widerrufen werden. Setzen Sie das
            Häkchen „Meine Auswahl für zukünftige Besuche merken", speichern wir Ihre
            Einwilligung im lokalen Speicher (Local Storage) Ihres Browsers unter dem
            Schlüssel „ib-joos-maps-consent", damit die Karte bei weiteren Besuchen ohne
            erneute Nachfrage angezeigt wird. Zum Widerruf löschen Sie die Website-Daten
            bzw. den Local Storage in Ihren Browser-Einstellungen.
          </p>
          <p>
            Weitere Informationen:{' '}
            <a
              href="https://policies.google.com/privacy"
              target="_blank"
              rel="noopener noreferrer"
              className="textlink"
            >
              https://policies.google.com/privacy
            </a>
            .
          </p>
        </Abschnitt>

        <Abschnitt titel="10. Schriftarten (Web Fonts)">
          <p>
            Zur einheitlichen Darstellung verwendet diese Website die Schriftfamilien
            „Barlow", „Barlow Semi Condensed" und „Barlow Condensed". Die Schriftdateien sind lokal auf
            unserem Server hinterlegt und werden ausschließlich von dort geladen. Eine
            Verbindung zu Servern Dritter – insbesondere zu Google Fonts – wird dabei nicht
            aufgebaut; es werden keine personenbezogenen Daten (insbesondere keine
            IP-Adressen) an Dritte übermittelt.
          </p>
        </Abschnitt>

        <Abschnitt titel="11. Bilder">
          <p>
            Zeichnungen und Grafiken werden direkt mit der Website ausgeliefert. Fotos zu
            Projekten, Team oder weiteren Leistungen liegen im Speicherdienst unseres
            Datenbankanbieters Supabase (siehe Ziffer 6). Beim Abruf dieser Bilder wird Ihre
            IP-Adresse dorthin übertragen. Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO
            (berechtigtes Interesse an der Darstellung der Website-Inhalte).
          </p>
        </Abschnitt>

        <Abschnitt titel="12. Cookies und vergleichbare Technologien">
          <p>
            Für den Betrieb der öffentlich zugänglichen Seiten setzen wir keine Analyse-,
            Tracking- oder Marketing-Cookies ein. Technisch notwendige lokale Speicher werden
            nur im internen Verwaltungsbereich (Login) zur Aufrechterhaltung der Sitzung
            verwendet; Rechtsgrundlage hierfür ist § 25 Abs. 2 Nr. 2 TDDDG i. V. m. Art. 6
            Abs. 1 lit. f DSGVO.
          </p>
          <p>
            Durch die Einbindung von Google Maps können beim Laden der Karte Cookies bzw.
            vergleichbare Technologien von Google gesetzt werden (siehe Ziffer 9).
          </p>
        </Abschnitt>

        <Abschnitt titel="13. Rechte der betroffenen Person">
          <p>Ihnen stehen im Hinblick auf Ihre personenbezogenen Daten folgende Rechte zu:</p>
          <ul className="list-disc pl-6 space-y-1">
            <li>Recht auf Auskunft (Art. 15 DSGVO)</li>
            <li>Recht auf Berichtigung (Art. 16 DSGVO)</li>
            <li>Recht auf Löschung (Art. 17 DSGVO)</li>
            <li>Recht auf Einschränkung der Verarbeitung (Art. 18 DSGVO)</li>
            <li>Recht auf Datenübertragbarkeit (Art. 20 DSGVO)</li>
            <li>Recht auf Widerspruch gegen die Verarbeitung (Art. 21 DSGVO)</li>
            <li>
              Recht auf Widerruf einer erteilten Einwilligung mit Wirkung für die Zukunft
              (Art. 7 Abs. 3 DSGVO)
            </li>
          </ul>
          <p>
            Zur Ausübung Ihrer Rechte genügt eine formlose Mitteilung an die unter Ziffer 1
            genannten Kontaktdaten.
          </p>
          <p>
            <strong>Beschwerderecht bei der Aufsichtsbehörde:</strong> Unbeschadet eines
            anderweitigen verwaltungsrechtlichen oder gerichtlichen Rechtsbehelfs steht Ihnen
            das Recht auf Beschwerde bei einer Aufsichtsbehörde zu (Art. 77 DSGVO). Die für
            uns zuständige Aufsichtsbehörde ist:
          </p>
          <p>
            Der Landesbeauftragte für den Datenschutz und die Informationsfreiheit
            Baden-Württemberg
            <br />
            Lautenschlagerstraße 20, 70173 Stuttgart
            <br />
            <a
              href="https://www.baden-wuerttemberg.datenschutz.de"
              target="_blank"
              rel="noopener noreferrer"
              className="textlink"
            >
              www.baden-wuerttemberg.datenschutz.de
            </a>
          </p>
        </Abschnitt>

        <Abschnitt titel="14. Widerspruchsrecht (Art. 21 DSGVO)">
          <p>
            Sofern Ihre personenbezogenen Daten auf Grundlage von berechtigten Interessen
            gemäß Art. 6 Abs. 1 lit. f DSGVO verarbeitet werden, haben Sie das Recht, aus
            Gründen, die sich aus Ihrer besonderen Situation ergeben, jederzeit Widerspruch
            gegen diese Verarbeitung einzulegen. Legen Sie Widerspruch ein, werden wir Ihre
            personenbezogenen Daten nicht mehr verarbeiten, es sei denn, wir können
            zwingende schutzwürdige Gründe für die Verarbeitung nachweisen, die Ihre
            Interessen, Rechte und Freiheiten überwiegen, oder die Verarbeitung dient der
            Geltendmachung, Ausübung oder Verteidigung von Rechtsansprüchen.
          </p>
        </Abschnitt>

        <Abschnitt titel="15. Datensicherheit">
          <p>
            Wir verwenden innerhalb des Website-Besuchs das verbreitete TLS-Verfahren
            (Transport Layer Security) in Verbindung mit der jeweils höchsten
            Verschlüsselungsstufe, die von Ihrem Browser unterstützt wird. Eine verschlüsselte
            Verbindung erkennen Sie an der Adresszeile „https://" und dem Schloss-Symbol in
            Ihrer Browserzeile.
          </p>
        </Abschnitt>

        <Abschnitt titel="16. Aktualität und Änderung dieser Datenschutzerklärung">
          <p>
            Diese Datenschutzerklärung hat den Stand Dezember 2026. Durch die
            Weiterentwicklung unserer Website oder aufgrund geänderter gesetzlicher bzw.
            behördlicher Vorgaben kann es notwendig werden, diese Datenschutzerklärung
            anzupassen. Die jeweils aktuelle Fassung kann jederzeit auf dieser Seite
            abgerufen werden.
          </p>
        </Abschnitt>
      </div>
    </div>
  </Layout>
);

export default DatenschutzPage;
