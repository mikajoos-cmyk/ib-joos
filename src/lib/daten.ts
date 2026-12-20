import { useEffect, useState } from 'react';
import type { JobPosition, Project, Service, TeamMember } from './supabase';
import { GEWERKE } from '../content/leistungen';

export type { JobPosition, Project, Service, TeamMember };

// Der Datenbank-Client wird erst im Browser und erst bei Bedarf geladen. Das hält die
// Startseite klein und erlaubt das Vorrendern ohne Datenbankverbindung.
const db = () => import('./supabase');

/** Schickt das Kontaktformular an die Serverfunktion api/anfrage.ts. */
export const sendeAnfrage = async (anfrage: Record<string, string>) =>
  (await fetch('/api/anfrage', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(anfrage),
  })).ok;

const zwischenspeicher = new Map<string, Promise<unknown>>();

/** Lädt Daten einmal pro Besuch. `undefined` heißt: noch nicht geladen. */
const useGeladen = <T,>(schluessel: string, laden: () => Promise<T>): T | undefined => {
  const [stand, setStand] = useState<{ schluessel: string; wert: T }>();
  useEffect(() => {
    let aktuell = true;
    if (!zwischenspeicher.has(schluessel)) zwischenspeicher.set(schluessel, laden());
    (zwischenspeicher.get(schluessel) as Promise<T>)
      .then((wert) => aktuell && setStand({ schluessel, wert }))
      .catch((fehler) => {
        console.error(`Laden fehlgeschlagen (${schluessel}):`, fehler);
        zwischenspeicher.delete(schluessel);
      });
    return () => {
      aktuell = false;
    };
  }, [schluessel]);
  return stand?.schluessel === schluessel ? stand.wert : undefined;
};

export const useProjekte = () =>
  useGeladen<Project[]>('projekte', async () => (await db()).getProjects());

export const useProjekt = (id: string) =>
  useGeladen<Project | null>(`projekt-${id}`, async () => (await db()).getProjectById(id));

export const useStellen = () =>
  useGeladen<JobPosition[]>('stellen', async () => (await db()).getJobPositions());

export const useStelle = (id: string) =>
  useGeladen<JobPosition | null>(`stelle-${id}`, async () => (await db()).getJobPositionById(id));

export const useTeam = () =>
  useGeladen<TeamMember[]>('team', async () => (await db()).getTeamMembers());

/**
 * Leistungen, die im Verwaltungsbereich zusätzlich zu den vier Gewerken angelegt wurden.
 * Die Gewerke selbst haben eigene, ausgearbeitete Seiten (src/content/leistungen.ts).
 */
export const useWeitereLeistungen = () =>
  useGeladen<Service[]>('leistungen', async () => {
    const alle = await (await db()).getServices();
    return alle.filter((s) => !GEWERKE.some((g) => g.dbId === s.id));
  });
