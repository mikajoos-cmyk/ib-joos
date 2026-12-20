import type { Gewerk } from '../components/zeichnungen/Gebaeude';

export interface Frage {
  frage: string;
  antwort: string;
}

export interface Abschnitt {
  titel: string;
  absaetze: string[];
  punkte?: string[];
}

export interface Leistung {
  slug: string;
  /** Kennung in der Datenbanktabelle `services` (nur die vier Gewerke) */
  dbId?: string;
  gewerk: Gewerk;
  art: 'gewerk' | 'thema';
  name: string;
  h1: string;
  kurz: string;
  einleitung: string;
  umfang: string[];
  abschnitte: Abschnitt[];
  fragen: Frage[];
  verwandt: string[];
  metaTitel: string;
  metaText: string;
}

export const LEISTUNGEN: Leistung[] = [
  {
    slug: 'heizungsplanung',
    dbId: 'heizung',
    gewerk: 'heizung',
    art: 'gewerk',
    name: 'Heizungsplanung',
    h1: 'Heizungsplanung für Neubau und Bestand',
    kurz: 'Heizlast, Wärmeerzeuger, Hydraulik und Heizflächen: aufeinander abgestimmt, bevor der Heizungsbauer beginnt.',
    einleitung:
      'Eine Heizung arbeitet nur so gut, wie Erzeuger, Speicher, Rohrnetz und Heizflächen zusammenpassen. Wir berechnen die Heizlast, wählen das System aus und liefern Pläne und Leistungsverzeichnis, nach denen gebaut werden kann.',
    umfang: [
      'Heizlastberechnung nach DIN EN 12831',
      'Auslegung von Wärmepumpe, Brennwert- und Hybridanlagen',
      'Hydraulikschema mit Speicher, Pumpen und Mischern',
      'Auslegung von Heizkörpern und Flächenheizung',
      'Rohrnetzberechnung und hydraulischer Abgleich',
      'Einbindung von Solarthermie',
    ],
    abschnitte: [
      {
        titel: 'Wärmepumpe planen: erst rechnen, dann auswählen',
        absaetze: [
          'Bei einer Wärmepumpe entscheidet die Planung über den späteren Stromverbrauch. Je niedriger die nötige Vorlauftemperatur, desto weniger Strom braucht das Gerät. Am Anfang steht deshalb das Gebäude: Welche Räume verlieren wie viel Wärme, und welche Heizflächen sind vorhanden?',
          'Aus der raumweisen Heizlast ergibt sich, ob vorhandene Heizkörper bei niedriger Temperatur ausreichen oder einzelne getauscht werden müssen. Erst danach legen wir Leistung, Speicher und Wärmequelle fest.',
        ],
      },
      {
        titel: 'Was Sie von uns bekommen',
        absaetze: [
          'Am Ende der Planung stehen Unterlagen, mit denen Handwerksbetriebe verbindlich anbieten und bauen können.',
        ],
        punkte: [
          'Berechnungen zu Heizlast, Heizflächen und Rohrnetz',
          'Grundrisse, Strangschema und Hydraulikschema',
          'Leistungsverzeichnis für vergleichbare Angebote',
          'auf Wunsch Bauüberwachung, Abnahme und Rechnungsprüfung',
        ],
      },
    ],
    fragen: [
      {
        frage: 'Wann lohnt sich ein Ingenieurbüro für die Heizungsplanung?',
        antwort:
          'Immer dann, wenn mehrere Gewerke zusammenspielen, mehrere Betriebe anbieten sollen oder das System noch offen ist. Als Planungsbüro stellen wir verschiedene Lösungen unabhängig von einzelnen Herstellern gegenüber.',
      },
      {
        frage: 'Lässt sich eine Wärmepumpe im Altbau einsetzen?',
        antwort:
          'Entscheidend ist die nötige Vorlauftemperatur und weniger das Baujahr. Eine raumweise Heizlastberechnung zeigt, welche Heizflächen bereits genügen und wo nachgebessert werden muss.',
      },
      {
        frage: 'Welche Unterlagen brauchen Sie zum Start?',
        antwort:
          'Hilfreich sind Grundrisse, Schnitte, Angaben zu Wandaufbau und Fenstern sowie bei Bestandsgebäuden der bisherige Energieverbrauch. Fehlt etwas davon, klären wir im ersten Gespräch, wie wir es ermitteln.',
      },
    ],
    verwandt: ['heizlastberechnung', 'hydraulischer-abgleich', 'energiekonzept'],
    metaTitel: 'Heizungsplanung vom Ingenieurbüro | Ingenieurbüro Joos',
    metaText:
      'Heizungsplanung für Neubau und Sanierung: Heizlast, Wärmepumpe, Hydraulik und Heizflächen aus einer Hand. Ingenieurbüro Joos in Dettingen an der Erms.',
  },
  {
    slug: 'lueftungsplanung',
    dbId: 'lueftung',
    gewerk: 'lueftung',
    art: 'gewerk',
    name: 'Lüftungsplanung',
    h1: 'Lüftungsplanung und Klimatechnik',
    kurz: 'Luftmengen, Kanalnetz und Wärmerückgewinnung: frische Luft in jedem Raum, ohne Zug und störende Geräusche.',
    einleitung:
      'Dichte Gebäude brauchen einen geplanten Luftwechsel. Wir ermitteln die Luftmengen je Raum, legen Gerät und Kanalnetz aus und stimmen die Wege früh mit Architektur und Statik ab.',
    umfang: [
      'Lüftungskonzept nach DIN 1946-6',
      'Zentrale und dezentrale Lüftungsanlagen',
      'Wärmerückgewinnung',
      'Kanalnetzberechnung und Schallschutz',
      'Kühlung und Klimatisierung',
      'Schlitz- und Durchbruchsplanung',
    ],
    abschnitte: [
      {
        titel: 'Eine Lüftungsanlage planen heißt Platz planen',
        absaetze: [
          'Luftkanäle sind die größten Leitungen im Haus. Werden sie zu spät berücksichtigt, fehlen Schächte, oder Decken müssen abgehängt werden. Deshalb legen wir Gerätestandort, Schächte und Hauptwege fest, solange der Grundriss noch beweglich ist.',
          'Zuluft strömt in Wohn-, Schlaf- und Arbeitsräume, Abluft wird aus Küche und Bad abgesaugt. Im Gerät gibt die warme Abluft ihre Wärme an die frische Außenluft ab, ohne dass sich beide Luftströme mischen.',
        ],
      },
      {
        titel: 'Zentral oder dezentral?',
        absaetze: [
          'Eine zentrale Anlage versorgt alle Räume über ein Kanalnetz und lässt sich an einer Stelle warten. Dezentrale Geräte sitzen in der Außenwand und kommen ohne Kanäle aus, was bei Sanierungen oft den Ausschlag gibt. Welche Lösung passt, hängt von Grundriss, Schallschutz und Wartung ab.',
        ],
      },
    ],
    fragen: [
      {
        frage: 'Darf man mit Lüftungsanlage noch die Fenster öffnen?',
        antwort:
          'Ja. Die Anlage sorgt für den notwendigen Luftwechsel, auch wenn niemand lüftet. Die Fenster lassen sich trotzdem jederzeit öffnen.',
      },
      {
        frage: 'Wann muss die Lüftung in die Planung aufgenommen werden?',
        antwort:
          'Am besten schon in der Vorplanung. Schächte, Deckenaufbauten und Durchbrüche lassen sich dann mit wenig Aufwand berücksichtigen.',
      },
    ],
    verwandt: ['lueftungskonzept', 'energiekonzept', 'heizungsplanung'],
    metaTitel: 'Lüftungsplanung und Klimatechnik | Ingenieurbüro Joos',
    metaText:
      'Lüftungsplanung für Wohn- und Gewerbebau: Luftmengen, Kanalnetz, Wärmerückgewinnung und Lüftungskonzept nach DIN 1946-6. Ingenieurbüro Joos, Dettingen/Erms.',
  },
  {
    slug: 'sanitaerplanung',
    dbId: 'sanitaer',
    gewerk: 'sanitaer',
    art: 'gewerk',
    name: 'Sanitärplanung',
    h1: 'Sanitärplanung und Trinkwasserinstallation',
    kurz: 'Trinkwasser, Warmwasser und Entwässerung: hygienisch einwandfrei und richtig dimensioniert.',
    einleitung:
      'Trinkwasser soll fließen und nicht in der Leitung stehen. Wir planen Rohrnetze, die zum tatsächlichen Verbrauch passen, halten Kalt- und Warmwasser auf Temperatur und führen Abwasser sicher aus dem Gebäude.',
    umfang: [
      'Trinkwasserinstallation nach DIN 1988 und DIN EN 806',
      'Warmwasserbereitung und Zirkulation',
      'Entwässerung nach DIN EN 12056 und DIN 1986-100',
      'Regenwassernutzung',
      'Strangschema und Schachtplanung',
      'Ausstattung von Bädern und Sanitärräumen',
    ],
    abschnitte: [
      {
        titel: 'Trinkwasserhygiene beginnt im Plan',
        absaetze: [
          'Zu große Leitungen und selten genutzte Abzweige lassen Wasser stehen. Kaltwasser erwärmt sich, Warmwasser kühlt aus, und Legionellen finden günstige Bedingungen. Dagegen helfen knapp bemessene Querschnitte, kurze Wege, getrennte Schächte und eine Zirkulation, die alle Stränge gleichmäßig erreicht.',
        ],
      },
      {
        titel: 'Vom Grundriss zum Strangschema',
        absaetze: [
          'Übereinanderliegende Bäder sparen Leitungen, Schächte und Kosten. Je früher wir mit am Tisch sitzen, desto einfacher lassen sich Sanitärräume, Schallschutz und Leitungswege in Einklang bringen.',
        ],
      },
    ],
    fragen: [
      {
        frage: 'Was gehört zur Sanitärplanung?',
        antwort:
          'Die Trinkwasserversorgung ab Hausanschluss, die Warmwasserbereitung, die Entwässerung bis zum Kanal sowie Anordnung und Anschluss der Sanitärgegenstände.',
      },
      {
        frage: 'Lässt sich Regenwasser im Gebäude nutzen?',
        antwort:
          'Ja, zum Beispiel für die WC-Spülung und den Garten. Das Regenwassernetz muss dabei vollständig vom Trinkwassernetz getrennt und gekennzeichnet sein.',
      },
    ],
    verwandt: ['heizungsplanung', 'energiekonzept', 'lueftungsplanung'],
    metaTitel: 'Sanitärplanung und Trinkwasser | Ingenieurbüro Joos',
    metaText:
      'Sanitärplanung vom Hausanschluss bis zum Kanal: Trinkwasserinstallation, Warmwasser, Entwässerung und Strangschema. Ingenieurbüro Joos, Dettingen/Erms.',
  },
  {
    slug: 'energiekonzept',
    dbId: 'energie',
    gewerk: 'energie',
    art: 'gewerk',
    name: 'Energiekonzept',
    h1: 'Energiekonzepte für Gebäude',
    kurz: 'Wärme, Strom und Regelung gemeinsam betrachtet, damit aus guten Einzelteilen ein sparsames Gebäude wird.',
    einleitung:
      'Wärmepumpe, Photovoltaik, Speicher und Lüftung beeinflussen sich gegenseitig. Wir stellen Varianten gegenüber und zeigen, welche Kombination zu Gebäude, Nutzung und Budget passt.',
    umfang: [
      'Analyse von Bestand und Verbrauch',
      'Variantenvergleich der Energieversorgung',
      'Zusammenspiel von Photovoltaik und Wärmepumpe',
      'Regelung und Gebäudeautomation',
      'Optimierung bestehender Anlagen',
      'Abwärmenutzung',
    ],
    abschnitte: [
      {
        titel: 'Erst der Bedarf, dann die Technik',
        absaetze: [
          'Die günstigste Energie ist die, die ein Gebäude gar nicht erst benötigt. Wir betrachten deshalb zuerst Bedarf und Temperaturen, danach Erzeuger und Speicher. Oft bringen schon eine bessere Regelung oder ein abgeglichenes Heizungsnetz eine spürbare Einsparung.',
        ],
      },
      {
        titel: 'Eigener Strom für Wärme',
        absaetze: [
          'Wärmepumpen können Solarstrom direkt nutzen, wenn Speicher und Regelung darauf vorbereitet sind. Wie viel davon im Alltag ankommt, hängt von Dachfläche, Nutzung und Speichergröße ab. Das rechnen wir für Ihr Gebäude durch, statt Durchschnittswerte anzusetzen.',
        ],
      },
    ],
    fragen: [
      {
        frage: 'Für welche Gebäude ist ein Energiekonzept sinnvoll?',
        antwort:
          'Für jedes Gebäude, bei dem über die Wärmeversorgung neu entschieden wird: Neubauten, anstehender Heizungstausch, Erweiterungen und Gebäude mit hohem Strom- oder Kältebedarf.',
      },
      {
        frage: 'Was brauchen Sie für einen Variantenvergleich?',
        antwort:
          'Pläne des Gebäudes, Verbrauchsdaten der letzten Jahre und Angaben zur Nutzung. Bei Neubauten genügen Entwurfspläne und der geplante energetische Standard.',
      },
    ],
    verwandt: ['heizungsplanung', 'heizlastberechnung', 'lueftungsplanung'],
    metaTitel: 'Energiekonzept für Gebäude | Ingenieurbüro Joos',
    metaText:
      'Energiekonzepte für Neubau und Bestand: Wärmepumpe, Photovoltaik, Speicher und Regelung im Variantenvergleich. Ingenieurbüro Joos in Dettingen an der Erms.',
  },
  {
    slug: 'heizlastberechnung',
    gewerk: 'heizung',
    art: 'thema',
    name: 'Heizlastberechnung',
    h1: 'Heizlastberechnung nach DIN EN 12831',
    kurz: 'Wie viel Wärme jeder Raum am kältesten Tag braucht: die Grundlage für Wärmepumpe, Heizkörper und Abgleich.',
    einleitung:
      'Die Heizlast gibt an, welche Leistung nötig ist, damit ein Gebäude auch am kältesten Tag warm bleibt. Wir berechnen sie Raum für Raum, damit die Wärmepumpe nicht zu groß wird und das Bad nicht zu kalt bleibt.',
    umfang: [
      'Wärmeverluste über Wand, Fenster, Dach und Boden',
      'Lüftungswärmeverluste je Raum',
      'Norm-Außentemperatur am Standort',
      'Gewünschte Raumtemperaturen',
      'Überprüfung vorhandener Heizkörper',
      'Nötige Vorlauftemperatur',
    ],
    abschnitte: [
      {
        titel: 'Raumweise rechnen statt schätzen',
        absaetze: [
          'Faustwerte nach Wohnfläche oder die Leistung des alten Kessels führen häufig zu überdimensionierten Anlagen. Eine zu große Wärmepumpe schaltet oft ein und aus, verbraucht mehr Strom und verschleißt schneller.',
          'Die DIN EN 12831 betrachtet jeden Raum einzeln. In die Rechnung fließen die U-Werte der Bauteile, der Luftwechsel und die Norm-Außentemperatur Ihres Standorts ein. Das Ergebnis ist eine Leistung in Watt, für jeden Raum und für das ganze Gebäude.',
        ],
      },
      {
        titel: 'Wofür Sie das Ergebnis brauchen',
        absaetze: ['Mit der Heizlast lassen sich die folgenden Schritte sauber auslegen:'],
        punkte: [
          'Leistung der Wärmepumpe oder eines anderen Wärmeerzeugers',
          'Größe von Heizkörpern und Verlegeabstände der Fußbodenheizung',
          'hydraulischer Abgleich nach Verfahren B',
          'Vergleich der Angebote verschiedener Heizungsbauer',
        ],
      },
    ],
    fragen: [
      {
        frage: 'Wer macht eine Heizlastberechnung?',
        antwort:
          'TGA-Planer und Ingenieurbüros für Haustechnik, außerdem Energieberater und entsprechend ausgestattete Heizungsbetriebe. Bei uns ist sie Teil der Heizungsplanung.',
      },
      {
        frage: 'Was kostet eine Heizlastberechnung?',
        antwort:
          'Das hängt von der Zahl der Räume ab und davon, ob Pläne und U-Werte vorliegen oder erst aufgenommen werden müssen. Schicken Sie uns Grundrisse und Baujahr, dann nennen wir Ihnen einen Preis.',
      },
      {
        frage: 'Reicht ein Online-Rechner für die Heizlast?',
        antwort:
          'Für eine erste Größenordnung ja. Für die Auslegung einer Wärmepumpe oder den Abgleich brauchen Sie dagegen Werte für jeden einzelnen Raum.',
      },
    ],
    verwandt: ['heizungsplanung', 'hydraulischer-abgleich', 'energiekonzept'],
    metaTitel: 'Heizlastberechnung nach DIN EN 12831 | Ingenieurbüro Joos',
    metaText:
      'Raumweise Heizlastberechnung für Wärmepumpe, Heizkörper und hydraulischen Abgleich. Wer sie macht, wovon die Kosten abhängen und welche Unterlagen nötig sind.',
  },
  {
    slug: 'hydraulischer-abgleich',
    gewerk: 'heizung',
    art: 'thema',
    name: 'Hydraulischer Abgleich',
    h1: 'Hydraulischer Abgleich nach Verfahren B',
    kurz: 'Jeder Heizkörper bekommt die Wassermenge, die er braucht, berechnet für jeden einzelnen Raum.',
    einleitung:
      'Heizungswasser nimmt den Weg des geringsten Widerstands. Ohne Abgleich werden Räume nahe der Pumpe zu warm und entfernte nicht warm genug. Wir berechnen, welche Wassermenge an jeder Heizfläche ankommen muss.',
    umfang: [
      'Raumweise Heizlast als Grundlage',
      'Volumenstrom je Heizkörper und Heizkreis',
      'Voreinstellwerte für alle Ventile',
      'Druckverluste im Rohrnetz',
      'Einstellung der Pumpe',
      'Optimierte Vorlauftemperatur',
    ],
    abschnitte: [
      {
        titel: 'Verfahren A und Verfahren B im Unterschied',
        absaetze: [
          'Verfahren A arbeitet mit vereinfachten Annahmen zur Heizleistung. Verfahren B berechnet für jeden Raum die Heizlast, ermittelt daraus Volumenströme und Ventileinstellungen und berücksichtigt das tatsächliche Rohrnetz. Das ist mehr Arbeit, liefert aber Werte, auf die sich Pumpe und Wärmeerzeuger einstellen lassen.',
        ],
      },
      {
        titel: 'Wann der Abgleich Pflicht ist',
        absaetze: [
          'In Gebäuden mit mindestens sechs Wohnungen oder Nutzungseinheiten muss eine neu eingebaute, wassergeführte Heizung hydraulisch abgeglichen werden. Auch Förderprogramme verlangen den Nachweis häufig. Welche Bedingungen aktuell für Ihr Vorhaben gelten, klären wir zu Projektbeginn.',
        ],
      },
    ],
    fragen: [
      {
        frage: 'Woran erkenne ich einen fehlenden hydraulischen Abgleich?',
        antwort:
          'Einzelne Räume werden nicht warm, während andere überheizen. Ventile rauschen, oder die Vorlauftemperatur muss ungewöhnlich hoch stehen, damit es überall warm wird.',
      },
      {
        frage: 'Kann man den hydraulischen Abgleich selbst machen?',
        antwort:
          'Ventile lassen sich zwar selbst verstellen, ohne berechnete Werte bleibt das aber ein Ausprobieren. Für Nachweise und Förderung wird eine dokumentierte Berechnung benötigt.',
      },
      {
        frage: 'Geht der Abgleich auch bei Fußbodenheizung?',
        antwort:
          'Ja. Dort werden die Durchflüsse der einzelnen Heizkreise am Verteiler eingestellt. Maßgeblich sind Heizlast, Rohrlänge und Verlegeabstand.',
      },
    ],
    verwandt: ['heizlastberechnung', 'heizungsplanung', 'energiekonzept'],
    metaTitel: 'Hydraulischer Abgleich Verfahren B | Ingenieurbüro Joos',
    metaText:
      'Hydraulischer Abgleich nach Verfahren B: raumweise berechnet, mit Einstellwerten für Ventile und Pumpe. Unterschied zu Verfahren A, Pflicht und häufige Fragen.',
  },
  {
    slug: 'lueftungskonzept',
    gewerk: 'lueftung',
    art: 'thema',
    name: 'Lüftungskonzept',
    h1: 'Lüftungskonzept nach DIN 1946-6',
    kurz: 'Der Nachweis, ob ein Gebäude auch ohne Zutun der Bewohner genug gelüftet und vor Schimmel geschützt ist.',
    einleitung:
      'Neue Fenster machen ein Haus dicht. Das spart Energie, doch die Feuchtigkeit bleibt im Raum. Ein Lüftungskonzept klärt, ob der Luftwechsel zum Feuchteschutz noch ausreicht und welche Maßnahme sonst nötig ist.',
    umfang: [
      'Aufnahme von Gebäude, Fenstern und Nutzung',
      'Nachweis der Lüftung zum Feuchteschutz',
      'Luftmengen je Wohnung und Raum',
      'Vorschlag für geeignete Maßnahmen',
      'Abstimmung mit Fenster- und Dacharbeiten',
      'Übergang in die Lüftungsplanung',
    ],
    abschnitte: [
      {
        titel: 'Wann ein Lüftungskonzept erforderlich ist',
        absaetze: [
          'Die DIN 1946-6 verlangt ein Lüftungskonzept für neue Wohngebäude und für Sanierungen, die ein Gebäude deutlich dichter machen. Das ist der Fall,',
        ],
        punkte: [
          'wenn mehr als ein Drittel der Fenster ausgetauscht wird',
          'wenn im Einfamilienhaus mehr als ein Drittel der Dachfläche abgedichtet wird',
        ],
      },
      {
        titel: 'Vier Stufen der Lüftung',
        absaetze: [
          'Die Norm unterscheidet die Lüftung zum Feuchteschutz, die reduzierte Lüftung, die Nennlüftung und die Intensivlüftung. Die erste Stufe muss dauerhaft und ohne Zutun der Bewohner funktionieren.',
          'Reicht die natürliche Undichtheit des Gebäudes dafür nicht aus, sind lüftungstechnische Maßnahmen nötig, zum Beispiel Außenluftdurchlässe, ein Abluftsystem oder eine Anlage mit Wärmerückgewinnung.',
        ],
      },
    ],
    fragen: [
      {
        frage: 'Muss nach einem Lüftungskonzept eine Lüftungsanlage eingebaut werden?',
        antwort:
          'Nicht zwingend. Das Konzept stellt zunächst fest, ob Maßnahmen nötig sind. Manchmal genügen einfache Außenluftdurchlässe.',
      },
      {
        frage: 'Wer erstellt ein Lüftungskonzept?',
        antwort:
          'Fachleute aus Planung und Ausführung, zum Beispiel TGA-Planer, Ingenieurbüros und Energieberater. Wir erstellen es einzeln oder als ersten Schritt der Lüftungsplanung.',
      },
    ],
    verwandt: ['lueftungsplanung', 'heizungsplanung', 'energiekonzept'],
    metaTitel: 'Lüftungskonzept nach DIN 1946-6 | Ingenieurbüro Joos',
    metaText:
      'Wann ein Lüftungskonzept nach DIN 1946-6 nötig ist, was darin steht und wer es erstellt. Beratung und Nachweis vom Ingenieurbüro Joos in Dettingen/Erms.',
  },
];

export const GEWERKE = LEISTUNGEN.filter((l) => l.art === 'gewerk');
export const THEMEN = LEISTUNGEN.filter((l) => l.art === 'thema');
export const leistungPfad = (slug: string) => `/leistungen/${slug}`;
export const findeLeistung = (slug?: string) => LEISTUNGEN.find((l) => l.slug === slug);

/** Leistungsphasen der Technischen Ausrüstung mit Honoraranteil in Prozent nach § 55 HOAI. */
export const PHASEN = [
  { nr: 1, name: 'Grundlagenermittlung', anteil: 2, text: 'Aufgabe, Bedarf und Rahmenbedingungen klären.' },
  { nr: 2, name: 'Vorplanung', anteil: 9, text: 'Varianten vergleichen, Konzept und Kostenschätzung erarbeiten.' },
  { nr: 3, name: 'Entwurfsplanung', anteil: 17, text: 'System festlegen, Anlagen bemessen, Kosten berechnen.' },
  { nr: 4, name: 'Genehmigungsplanung', anteil: 2, text: 'Unterlagen für Anträge und Nachweise zusammenstellen.' },
  { nr: 5, name: 'Ausführungsplanung', anteil: 22, text: 'Pläne, Schemata, Schlitze und Durchbrüche baureif zeichnen.' },
  { nr: 6, name: 'Vorbereitung der Vergabe', anteil: 7, text: 'Mengen ermitteln und Leistungsverzeichnisse aufstellen.' },
  { nr: 7, name: 'Mitwirkung bei der Vergabe', anteil: 5, text: 'Angebote prüfen und vergleichen, Vergabe vorschlagen.' },
  { nr: 8, name: 'Objektüberwachung', anteil: 35, text: 'Ausführung überwachen, abnehmen und Rechnungen prüfen.' },
  { nr: 9, name: 'Objektbetreuung', anteil: 1, text: 'Mängel innerhalb der Verjährungsfristen bewerten.' },
];

export const TGA_FRAGEN: Frage[] = [
  {
    frage: 'Was ist der Unterschied zwischen TGA- und HLS-Planer?',
    antwort:
      'HLS steht für Heizung, Lüftung und Sanitär und ist ein Teil der technischen Gebäudeausrüstung (TGA). Unser Büro plant den Bereich HLS samt Klimatechnik.',
  },
  {
    frage: 'Was kostet ein TGA-Planer?',
    antwort:
      'Das Honorar wird frei vereinbart. Als Orientierung dient die HOAI: Dort richtet es sich nach den anrechenbaren Kosten der Anlagen, der Honorarzone und den beauftragten Leistungsphasen. Für einzelne Aufgaben wie eine Heizlastberechnung kommt auch ein Festpreis in Frage.',
  },
  {
    frage: 'Kann man auch einzelne Leistungsphasen beauftragen?',
    antwort:
      'Ja. Üblich ist zum Beispiel, zunächst nur Vorplanung und Entwurf zu beauftragen und über Ausführungsplanung und Bauüberwachung später zu entscheiden.',
  },
  {
    frage: 'Wann sollte ein TGA-Planer einbezogen werden?',
    antwort:
      'Möglichst in der Vorplanung. Dann lassen sich Technikraum, Schächte und Leitungswege in den Grundriss einarbeiten, statt sie später unterzubringen.',
  },
];
