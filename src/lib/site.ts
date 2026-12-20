/** Stammdaten des Büros – einzige Quelle für Kontaktblöcke, Footer und strukturierte Daten. */
export const SITE = {
  url: 'https://www.ib-joos-gmbh.de',
  name: 'Ingenieurbüro Joos GmbH',
  nameRegister: 'Ingenieurbüro Joos GmbH Heizungs-Sanitär- und Klimatechnik',
  street: 'Burgstraße 19',
  zip: '72581',
  city: 'Dettingen an der Erms',
  phone: '07123 88261',
  phoneHref: 'tel:+49712388261',
  phoneIntl: '+49 7123 88261',
  email: 'info@ib-joos-gmbh.de',
  hours: 'Montag bis Freitag, 8 bis 17 Uhr',
  directors: ['Andreas Joos', 'Walter Joos'],
  geo: { lat: 48.5317851, lng: 9.3527794 },
} as const;
