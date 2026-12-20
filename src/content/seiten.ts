import { SITE } from '../lib/site';
import { LEISTUNGEN, TGA_FRAGEN, findeLeistung, leistungPfad, type Frage } from './leistungen';

export interface Seite {
  pfad: string;
  titel: string;
  text: string;
  /** Name in der Brotkrumen-Navigation */
  name: string;
}

/** Alle statisch ausgelieferten Seiten: Grundlage für Prerendering, Sitemap und Meta-Angaben. */
export const SEITEN: Seite[] = [
  {
    pfad: '/',
    name: 'Start',
    titel: 'Ingenieurbüro für Heizung, Lüftung, Sanitär | Joos GmbH',
    text: 'TGA- und HLS-Planung aus Dettingen an der Erms: Heizung, Lüftung, Klima und Sanitär von der Heizlastberechnung bis zur Bauüberwachung. Tel. 07123 88261.',
  },
  {
    pfad: '/leistungen',
    name: 'Leistungen',
    titel: 'HLS-Planung: Heizung, Lüftung, Sanitär | Ingenieurbüro Joos',
    text: 'Leistungen in der technischen Gebäudeausrüstung: Heizungsplanung, Lüftungsplanung, Sanitärplanung, Energiekonzept, Heizlast und hydraulischer Abgleich.',
  },
  ...LEISTUNGEN.map((l) => ({
    pfad: leistungPfad(l.slug),
    name: l.name,
    titel: l.metaTitel,
    text: l.metaText,
  })),
  {
    pfad: '/tga-planer',
    name: 'Was macht ein TGA-Planer?',
    titel: 'Was macht ein TGA-Planer? Aufgaben, Phasen, Kosten | Joos',
    text: 'Aufgaben eines TGA-Planers, die neun Leistungsphasen der HOAI mit Prozentanteilen und wovon das Honorar abhängt. Erklärt vom Ingenieurbüro Joos.',
  },
  {
    pfad: '/projekte',
    name: 'Projekte',
    titel: 'Projekte und Referenzen | Ingenieurbüro Joos',
    text: 'Projekte des Ingenieurbüros Joos aus der Planung von Heizung, Lüftung, Klima und Sanitär.',
  },
  {
    pfad: '/ueber-uns',
    name: 'Über uns',
    titel: 'Über uns | Ingenieurbüro Joos in Dettingen an der Erms',
    text: 'Das Ingenieurbüro Joos plant seit über 20 Jahren Heizung, Lüftung, Klima und Sanitär. Geschäftsführer sind Andreas Joos und Walter Joos.',
  },
  {
    pfad: '/karriere',
    name: 'Karriere',
    titel: 'Karriere in der TGA-Planung | Ingenieurbüro Joos',
    text: 'Arbeiten im Ingenieurbüro Joos in Dettingen an der Erms: offene Stellen in der Planung von Heizung, Lüftung und Sanitär.',
  },
  {
    pfad: '/kontakt',
    name: 'Kontakt',
    titel: 'Kontakt und Anfahrt | Ingenieurbüro Joos, Dettingen/Erms',
    text: 'Ingenieurbüro Joos GmbH, Burgstraße 19, 72581 Dettingen an der Erms. Telefon 07123 88261, Montag bis Freitag von 8 bis 17 Uhr.',
  },
  {
    pfad: '/impressum',
    name: 'Impressum',
    titel: 'Impressum | Ingenieurbüro Joos GmbH',
    text: 'Impressum der Ingenieurbüro Joos GmbH Heizungs-Sanitär- und Klimatechnik in Dettingen an der Erms.',
  },
  {
    pfad: '/datenschutz',
    name: 'Datenschutz',
    titel: 'Datenschutzerklärung | Ingenieurbüro Joos GmbH',
    text: 'Informationen zur Verarbeitung personenbezogener Daten auf der Website der Ingenieurbüro Joos GmbH.',
  },
];

export const findeSeite = (pfad: string) => SEITEN.find((s) => s.pfad === pfad);

const BUERO_ID = `${SITE.url}/#buero`;

const buero = {
  '@type': 'ProfessionalService',
  '@id': BUERO_ID,
  name: SITE.name,
  legalName: SITE.nameRegister,
  description:
    'Ingenieurbüro für technische Gebäudeausrüstung: Planung von Heizung, Lüftung, Klima und Sanitär.',
  url: `${SITE.url}/`,
  image: `${SITE.url}/og.jpg`,
  telephone: SITE.phoneIntl,
  email: SITE.email,
  address: {
    '@type': 'PostalAddress',
    streetAddress: SITE.street,
    postalCode: SITE.zip,
    addressLocality: SITE.city,
    addressRegion: 'Baden-Württemberg',
    addressCountry: 'DE',
  },
  geo: { '@type': 'GeoCoordinates', latitude: SITE.geo.lat, longitude: SITE.geo.lng },
  openingHoursSpecification: {
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
    opens: '08:00',
    closes: '17:00',
  },
  employee: SITE.directors.map((name) => ({ '@type': 'Person', name, jobTitle: 'Geschäftsführer' })),
};

const faq = (fragen: Frage[]) => ({
  '@type': 'FAQPage',
  mainEntity: fragen.map((f) => ({
    '@type': 'Question',
    name: f.frage,
    acceptedAnswer: { '@type': 'Answer', text: f.antwort },
  })),
});

/** Strukturierte Daten (schema.org) für eine Seite; wird beim Prerendering in den <head> geschrieben. */
export const strukturierteDaten = (pfad: string) => {
  const graph: object[] = [buero];
  const seite = findeSeite(pfad);
  const leistung = pfad.startsWith('/leistungen/') ? findeLeistung(pfad.split('/')[2]) : undefined;

  if (pfad === '/') {
    graph.push({
      '@type': 'WebSite',
      '@id': `${SITE.url}/#website`,
      url: `${SITE.url}/`,
      name: SITE.name,
      inLanguage: 'de-DE',
      publisher: { '@id': BUERO_ID },
    });
  } else if (seite) {
    const kette = [{ name: 'Start', pfad: '/' }];
    if (leistung) kette.push({ name: 'Leistungen', pfad: '/leistungen' });
    kette.push({ name: seite.name, pfad });
    graph.push({
      '@type': 'BreadcrumbList',
      itemListElement: kette.map((k, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name: k.name,
        item: `${SITE.url}${k.pfad}`,
      })),
    });
  }
  if (leistung) {
    graph.push(
      {
        '@type': 'Service',
        name: leistung.name,
        serviceType: leistung.name,
        description: leistung.metaText,
        url: `${SITE.url}${pfad}`,
        provider: { '@id': BUERO_ID },
      },
      faq(leistung.fragen)
    );
  }
  if (pfad === '/tga-planer') graph.push(faq(TGA_FRAGEN));
  return { '@context': 'https://schema.org', '@graph': graph };
};
