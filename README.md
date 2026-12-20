# Ingenieurbüro Joos GmbH Website

Moderne Website für ein Ingenieurbüro im Heizungs-, Lüftungs- und Sanitärbereich.

## Features

- Responsive Design
- Dynamische Inhalte aus Supabase
- Projekte, Stellenanzeigen und Team-Mitglieder werden aus der Datenbank geladen
- Jede Seite wird beim Build als fertiges HTML ausgegeben (SEO), samt Sitemap und strukturierten Daten
- TypeScript & React

## Setup

### 1. Dependencies installieren

```bash
npm install
```

### 2. Supabase konfigurieren

**Wichtig:** Um die Supabase-Integration zu nutzen, müssen Sie Ihre Supabase-Credentials konfigurieren.

Tragen Sie die Werte in der Datei `.env` ein (und bei Vercel als Umgebungsvariablen):

```
VITE_SUPABASE_URL=...
VITE_SUPABASE_ANON_KEY=...
```

### 3. Datenbank-Tabellen erstellen

Führen Sie folgende SQL-Befehle in Ihrem Supabase SQL Editor aus:

```sql
-- Projekte Tabelle
CREATE TABLE projects (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  location TEXT NOT NULL,
  description TEXT NOT NULL,
  image TEXT NOT NULL,
  category TEXT NOT NULL,
  year TEXT NOT NULL,
  details TEXT[],
  challenges TEXT,
  solution TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Stellenanzeigen Tabelle
CREATE TABLE job_positions (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  location TEXT NOT NULL,
  type TEXT NOT NULL,
  description TEXT NOT NULL,
  responsibilities TEXT[],
  requirements TEXT[],
  benefits TEXT[],
  salary TEXT,
  start_date TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Team-Mitglieder Tabelle
CREATE TABLE team_members (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  position TEXT NOT NULL,
  image TEXT NOT NULL,
  bio TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Leistungen Tabelle
CREATE TABLE services (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  icon TEXT NOT NULL,
  image TEXT NOT NULL,
  details TEXT[] NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Kontaktanfragen Tabelle
CREATE TABLE contact_submissions (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT,
  subject TEXT NOT NULL,
  message TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Row Level Security aktivieren
ALTER TABLE projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE job_positions ENABLE ROW LEVEL SECURITY;
ALTER TABLE team_members ENABLE ROW LEVEL SECURITY;
ALTER TABLE services ENABLE ROW LEVEL SECURITY;
ALTER TABLE contact_submissions ENABLE ROW LEVEL SECURITY;

-- Policies für öffentlichen Lesezugriff
CREATE POLICY "Allow public read access on projects" ON projects FOR SELECT USING (true);
CREATE POLICY "Allow public read access on job_positions" ON job_positions FOR SELECT USING (true);
CREATE POLICY "Allow public read access on team_members" ON team_members FOR SELECT USING (true);
CREATE POLICY "Allow public read access on services" ON services FOR SELECT USING (true);

-- Policy für das Einfügen von Kontaktanfragen (Öffentlich)
CREATE POLICY "Allow public insert on contact_submissions" ON contact_submissions FOR INSERT WITH CHECK (true);

-- Policy für das Lesen von Kontaktanfragen (Nur Authentifizierte Benutzer/Admins)
CREATE POLICY "Allow authenticated select on contact_submissions" ON contact_submissions FOR SELECT TO authenticated USING (true);

-- Policy für das Löschen von Kontaktanfragen (Nur Authentifizierte Benutzer/Admins)
CREATE POLICY "Allow authenticated delete on contact_submissions" ON contact_submissions FOR DELETE TO authenticated USING (true);

-- Policies für authentifizierte Benutzer (Admin-Zugriff)
-- Erlaubt INSERT, UPDATE und DELETE für angemeldete Benutzer
CREATE POLICY "Allow authenticated insert on projects" ON projects FOR INSERT TO authenticated WITH CHECK (true);
CREATE POLICY "Allow authenticated update on projects" ON projects FOR UPDATE TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "Allow authenticated delete on projects" ON projects FOR DELETE TO authenticated USING (true);

CREATE POLICY "Allow authenticated insert on job_positions" ON job_positions FOR INSERT TO authenticated WITH CHECK (true);
CREATE POLICY "Allow authenticated update on job_positions" ON job_positions FOR UPDATE TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "Allow authenticated delete on job_positions" ON job_positions FOR DELETE TO authenticated USING (true);

CREATE POLICY "Allow authenticated insert on team_members" ON team_members FOR INSERT TO authenticated WITH CHECK (true);
CREATE POLICY "Allow authenticated update on team_members" ON team_members FOR UPDATE TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "Allow authenticated delete on team_members" ON team_members FOR DELETE TO authenticated USING (true);

CREATE POLICY "Allow authenticated insert on services" ON services FOR INSERT TO authenticated WITH CHECK (true);
CREATE POLICY "Allow authenticated update on services" ON services FOR UPDATE TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "Allow authenticated delete on services" ON services FOR DELETE TO authenticated USING (true);
```

### 4. Development Server starten

```bash
npm run dev
```

Die Website ist dann unter [http://localhost:5174/](http://localhost:5174/) erreichbar.

### 5. Supabase Storage konfigurieren

Um Bilder hochladen zu können, müssen Sie einen Storage-Bucket in Supabase erstellen und die entsprechenden RLS-Richtlinien (Row Level Security) festlegen.

1. Gehen Sie in Ihrem Supabase-Projekt zu "Storage".
2. Erstellen Sie einen neuen Bucket mit dem Namen `ib_images`.
3. Stellen Sie sicher, dass der Bucket auf "Public" gesetzt ist (oder passen Sie die Richtlinien entsprechend an).
4. Führen Sie folgende SQL-Befehle in Ihrem Supabase SQL Editor aus, um den Zugriff für authentifizierte Benutzer zu erlauben:

```sql
-- Erlaubt das Lesen von Bildern für alle (öffentlich)
CREATE POLICY "Public Access" ON storage.objects FOR SELECT USING (bucket_id = 'ib_images');

-- Erlaubt authentifizierten Benutzern das Hochladen von Bildern
CREATE POLICY "Allow authenticated upload" ON storage.objects FOR INSERT TO authenticated WITH CHECK (bucket_id = 'ib_images');

-- Erlaubt authentifizierten Benutzern das Aktualisieren von Bildern
CREATE POLICY "Allow authenticated update" ON storage.objects FOR UPDATE TO authenticated USING (bucket_id = 'ib_images');

-- Erlaubt authentifizierten Benutzern das Löschen von Bildern
CREATE POLICY "Allow authenticated delete" ON storage.objects FOR DELETE TO authenticated USING (bucket_id = 'ib_images');
```

## Projekt-Struktur

- `/src/pages` - Alle Seiten (Home, Leistungen, Projekte, etc.)
- `/src/components` - Wiederverwendbare Komponenten
- `/src/components/zeichnungen` - Gebäudeschnitt, Anlagenschemata und Lageplan als SVG
- `/src/content/leistungen.ts` - Texte der Leistungsseiten und häufige Fragen
- `/src/content/seiten.ts` - Titel, Beschreibungen und strukturierte Daten je Seite
- `/src/lib/site.ts` - Adresse, Telefon, Bürozeiten (an einer Stelle gepflegt)
- `/src/lib` - Utility-Funktionen und Supabase-Client
- `/api/anfrage.ts` - speichert Kontaktanfragen und mailt sie an info@ib-joos-gmbh.de (braucht `RESEND_API_KEY` bei Vercel)
- `/scripts/prerender.mjs` - erzeugt nach dem Build HTML, `sitemap.xml` und `robots.txt`
- `/src/components/ui` - UI-Komponenten (Buttons, Cards, etc.)

## Datenbank-Schema

### projects
- `id` - UUID (Primary Key)
- `title` - Projekttitel
- `location` - Standort
- `description` - Beschreibung
- `image` - Bild-URL
- `category` - Kategorie (Gewerbe, Wohnbau, Industrie, etc.)
- `year` - Jahr
- `details` - Array von Details
- `challenges` - Herausforderungen
- `solution` - Lösung

### job_positions
- `id` - UUID (Primary Key)
- `title` - Stellentitel
- `location` - Standort
- `type` - Typ (Vollzeit, Teilzeit, Ausbildung)
- `description` - Beschreibung
- `responsibilities` - Array von Aufgaben
- `requirements` - Array von Anforderungen
- `benefits` - Array von Benefits
- `salary` - Gehaltsangabe
- `start_date` - Startdatum

### team_members
- `id` - UUID (Primary Key)
- `name` - Name
- `position` - Position
- `image` - Bild-URL
- `bio` - Biografie

### services
- `id` - UUID (Primary Key)
- `title` - Titel der Leistung
- `description` - Kurzbeschreibung
- `icon` - Icon-Name (Flame, Wind, Droplet, Zap)
- `image` - Bild-URL
- `details` - Array von Details

### contact_submissions
- `id` - UUID (Primary Key)
- `name` - Name des Absenders
- `email` - E-Mail des Absenders
- `phone` - Telefonnummer des Absenders (optional)
- `subject` - Betreff der Nachricht
- `message` - Inhalt der Nachricht
- `created_at` - Zeitstempel der Erstellung

## Admin Panel

Die Website verfügt über ein vollständiges Admin-Panel zur Verwaltung aller Inhalte.

### Zugriff auf das Admin-Panel

1. Navigieren Sie zu `/admin/login`
2. Melden Sie sich mit Ihren Supabase-Credentials an
3. Nach erfolgreicher Anmeldung werden Sie zum Dashboard weitergeleitet

### Admin-Funktionen

- **Projekte verwalten**: Erstellen, bearbeiten und löschen Sie Projekte
- **Stellenanzeigen verwalten**: Verwalten Sie alle offenen Stellen
- **Leistungen verwalten**: Zusätzliche Leistungen neben den vier fest ausgearbeiteten Gewerken
- **Team verwalten**: Fügen Sie Team-Mitglieder hinzu oder bearbeiten Sie diese

### Supabase Authentication einrichten

Um das Admin-Panel zu nutzen, müssen Sie die Supabase Authentication aktivieren:

1. Gehen Sie zu Ihrem Supabase-Projekt
2. Navigieren Sie zu "Authentication" > "Providers"
3. Aktivieren Sie "Email" als Provider
4. Erstellen Sie einen Admin-Benutzer unter "Authentication" > "Users"

### Row Level Security (RLS) Policies für Admin

Fügen Sie folgende Policies hinzu, um Admin-Zugriff zu ermöglichen:

```sql
-- Policies für Admin-Schreibzugriff auf projects
CREATE POLICY "Allow authenticated users to insert projects" ON projects FOR INSERT TO authenticated USING (true);
CREATE POLICY "Allow authenticated users to update projects" ON projects FOR UPDATE TO authenticated USING (true);
CREATE POLICY "Allow authenticated users to delete projects" ON projects FOR DELETE TO authenticated USING (true);

-- Policies für Admin-Schreibzugriff auf job_positions
CREATE POLICY "Allow authenticated users to insert job_positions" ON job_positions FOR INSERT TO authenticated USING (true);
CREATE POLICY "Allow authenticated users to update job_positions" ON job_positions FOR UPDATE TO authenticated USING (true);
CREATE POLICY "Allow authenticated users to delete job_positions" ON job_positions FOR DELETE TO authenticated USING (true);

-- Policies für Admin-Schreibzugriff auf services
CREATE POLICY "Allow authenticated users to insert services" ON services FOR INSERT TO authenticated USING (true);
CREATE POLICY "Allow authenticated users to update services" ON services FOR UPDATE TO authenticated USING (true);
CREATE POLICY "Allow authenticated users to delete services" ON services FOR DELETE TO authenticated USING (true);

-- Policies für Admin-Schreibzugriff auf team_members
CREATE POLICY "Allow authenticated users to insert team_members" ON team_members FOR INSERT TO authenticated USING (true);
CREATE POLICY "Allow authenticated users to update team_members" ON team_members FOR UPDATE TO authenticated USING (true);
CREATE POLICY "Allow authenticated users to delete team_members" ON team_members FOR DELETE TO authenticated USING (true);
```

## Hinweis zur Supabase-Integration

Projekte, Stellen, Team und weitere Leistungen kommen aus der Datenbank. Ist eine Tabelle leer, blendet die Website den Bereich aus. Neue Projekte und Stellen stehen sofort auf der Website, in die Sitemap kommen sie beim nächsten Build.

## Build für Production

```bash
npm run build
```
