// Jurnal disimpan di perangkat pengguna (localStorage). Tidak perlu login.

export type JurnalEntry = {
  id: string;
  date: string; // ISO
  verseKey: string;
  chapterName: string;
  translation: string;
  mood?: string;
  note?: string;
  kind: 'renungan' | 'cerita' | 'nanti';
};

const KEY = 'ayatpilihan.jurnal.v1';
const OPENS_KEY = 'ayatpilihan.opens.v1';
export const DAILY_LIMIT = 3;

function safeGet<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}
function safeSet(key: string, value: unknown) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* penyimpanan penuh / diblokir: abaikan */
  }
}

export function getEntries(): JurnalEntry[] {
  return safeGet<JurnalEntry[]>(KEY, []).sort((a, b) => b.date.localeCompare(a.date));
}

export function addEntry(e: Omit<JurnalEntry, 'id' | 'date'>): JurnalEntry {
  const entry: JurnalEntry = { ...e, id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`, date: new Date().toISOString() };
  safeSet(KEY, [entry, ...getEntries()].slice(0, 500));
  return entry;
}

export function removeEntry(id: string) {
  safeSet(KEY, getEntries().filter((e) => e.id !== id));
}

export function latestNoteFor(verseKey: string): string | undefined {
  return getEntries().find((e) => e.verseKey === verseKey && e.note)?.note;
}

const today = () => new Date().toLocaleDateString('en-CA'); // YYYY-MM-DD lokal

/** Berapa kali ayat acak dibuka hari ini */
export function opensToday(): number {
  const o = safeGet<{ day: string; count: number }>(OPENS_KEY, { day: '', count: 0 });
  return o.day === today() ? o.count : 0;
}
export function countOpen() {
  safeSet(OPENS_KEY, { day: today(), count: opensToday() + 1 });
}

/** Hari dalam minggu ini (Senin–Minggu) yang punya entri jurnal atau bukaan ayat */
export function weekActivity(entries: JurnalEntry[]): { label: string; active: boolean; isToday: boolean }[] {
  const now = new Date();
  const dow = (now.getDay() + 6) % 7; // Senin = 0
  const monday = new Date(now);
  monday.setHours(0, 0, 0, 0);
  monday.setDate(now.getDate() - dow);
  const days = new Set(entries.map((e) => new Date(e.date).toLocaleDateString('en-CA')));
  if (opensToday() > 0) days.add(today());
  const labels = ['S', 'S', 'R', 'K', 'J', 'S', 'M'];
  return labels.map((label, i) => {
    const d = new Date(monday);
    d.setDate(monday.getDate() + i);
    const key = d.toLocaleDateString('en-CA');
    return { label, active: days.has(key), isToday: key === today() };
  });
}
