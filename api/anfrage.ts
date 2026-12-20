// Nimmt Anfragen aus dem Kontaktformular an, speichert sie in Supabase und
// benachrichtigt das Büro per E-Mail. Läuft als Serverfunktion bei Vercel.
//
// Benötigte Umgebungsvariablen:
//   VITE_SUPABASE_URL, VITE_SUPABASE_ANON_KEY  (bereits vorhanden)
//   RESEND_API_KEY                             (nur Sendeberechtigung nötig)

const EMPFAENGER = 'info@ib-joos-gmbh.de';
const ABSENDER = 'Website Ingenieurbüro Joos <ib-joos@mail.hausverwaltung.joos-soft-solutions.de>';

const GRENZEN = { name: 200, email: 254, phone: 60, subject: 200, message: 10000 } as const;
type Feld = keyof typeof GRENZEN;
type Anfrage = Record<Feld, string>;

const antwort = (status: number, ok: boolean) => Response.json({ ok }, { status });

const lies = (roh: unknown): Anfrage | null => {
  if (typeof roh !== 'object' || roh === null) return null;
  const a = {} as Anfrage;
  for (const feld of Object.keys(GRENZEN) as Feld[]) {
    const wert = (roh as Record<string, unknown>)[feld] ?? '';
    if (typeof wert !== 'string' || wert.length > GRENZEN[feld]) return null;
    // Nur die Nachricht darf mehrzeilig sein
    a[feld] = (feld === 'message' ? wert : wert.replace(/\s+/g, ' ')).trim();
  }
  const vollstaendig = a.name && a.subject && a.message && /^[^\s@,;<>]+@[^\s@,;<>]+\.[^\s@,;<>]+$/.test(a.email);
  return vollstaendig ? a : null;
};

const sende = async (url: string, headers: Record<string, string>, body: unknown) => {
  const r = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', ...headers },
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(8000),
  });
  if (!r.ok) throw new Error(`HTTP ${r.status}: ${(await r.text()).slice(0, 300)}`);
};

const speichern = async (a: Anfrage) => {
  const schluessel = process.env.VITE_SUPABASE_ANON_KEY ?? '';
  await sende(
    `${process.env.VITE_SUPABASE_URL}/rest/v1/contact_submissions`,
    { apikey: schluessel, Authorization: `Bearer ${schluessel}`, Prefer: 'return=minimal' },
    a
  );
};

const benachrichtigen = async (a: Anfrage) => {
  if (!process.env.RESEND_API_KEY) throw new Error('RESEND_API_KEY fehlt');
  await sende(
    'https://api.resend.com/emails',
    { Authorization: `Bearer ${process.env.RESEND_API_KEY}` },
    {
      from: ABSENDER,
      to: [EMPFAENGER],
      reply_to: a.email,
      subject: `Neue Anfrage: ${a.subject}`,
      text: [
        'Über das Kontaktformular der Website ist eine Anfrage eingegangen.',
        '',
        `Name:    ${a.name}`,
        `E-Mail:  ${a.email}`,
        `Telefon: ${a.phone || 'nicht angegeben'}`,
        `Betreff: ${a.subject}`,
        '',
        a.message,
        '',
        '--',
        'Mit „Antworten“ schreiben Sie direkt an die anfragende Person.',
        'Alle Anfragen: https://www.ib-joos-gmbh.de/admin/login',
      ].join('\n'),
    }
  );
};

export async function POST(request: Request): Promise<Response> {
  const roh = await request.json().catch(() => null);
  // Für Menschen unsichtbares Feld: Wer es ausfüllt, ist ein Bot.
  if (roh?.website) return antwort(200, true);
  const anfrage = lies(roh);
  if (!anfrage) return antwort(400, false);

  const [db, mail] = await Promise.allSettled([speichern(anfrage), benachrichtigen(anfrage)]);
  if (db.status === 'rejected') console.error('Anfrage nicht gespeichert:', db.reason);
  if (mail.status === 'rejected') console.error('Benachrichtigung nicht gesendet:', mail.reason);

  // Ein Weg genügt, damit die Anfrage im Büro ankommt.
  const angekommen = db.status === 'fulfilled' || mail.status === 'fulfilled';
  return antwort(angekommen ? 200 : 502, angekommen);
}
