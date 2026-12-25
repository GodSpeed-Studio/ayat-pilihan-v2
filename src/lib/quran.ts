import { surahList } from '../app/surahData';
import type { Verse } from '../app/types';

export const TOTAL_AYAT = 6236;
const ALQURAN_API = 'https://api.alquran.cloud/v1';
const QURAN_COM_API = 'https://api.quran.com/api/v4';

export const surahName = (n: number) => surahList.find((s) => s.number === n)?.name ?? 'Surah';

type AlquranAyah = {
  number: number;
  text: string;
  audio?: string;
  numberInSurah: number;
  surah: { number: number };
};

/** ref: nomor global (1–6236) atau "surah:ayat" */
export async function fetchVerse(ref: number | string): Promise<Verse> {
  const res = await fetch(`${ALQURAN_API}/ayah/${ref}/editions/quran-uthmani,id.indonesian,ar.alafasy`);
  const data = await res.json();
  if (data.code !== 200) throw new Error(String(data.status));
  const [ar, id, audio] = data.data as AlquranAyah[];
  return {
    number: ar.number,
    verse_key: `${ar.surah.number}:${ar.numberInSurah}`,
    text_uthmani: ar.text,
    translation: id.text,
    audioUrl: audio?.audio ?? null,
    chapterName: surahName(ar.surah.number),
  };
}

export type VerseText = { key: string; chapterName: string; text: string };

/** Ambil satu edisi teks (terjemah / tafsir) untuk satu ayat. */
export async function fetchEdition(ref: number | string, edition: 'id.indonesian' | 'id.jalalayn'): Promise<VerseText> {
  const res = await fetch(`${ALQURAN_API}/ayah/${ref}/${edition}`);
  const data = await res.json();
  if (data.code !== 200) throw new Error(String(data.status));
  const a = data.data as AlquranAyah;
  return { key: `${a.surah.number}:${a.numberInSurah}`, chapterName: surahName(a.surah.number), text: a.text };
}

export type Word = { arabic: string; meaning: string };

/** Terjemah per kata (Bahasa Indonesia) dari quran.com */
export async function fetchWords(verseKey: string): Promise<Word[]> {
  const res = await fetch(`${QURAN_COM_API}/verses/by_key/${verseKey}?words=true&language=id&word_fields=text_uthmani`);
  const data = await res.json();
  type W = { char_type_name: string; text_uthmani: string; translation?: { text?: string } };
  return ((data?.verse?.words ?? []) as W[])
    .filter((w) => w.char_type_name === 'word')
    .map((w) => ({ arabic: w.text_uthmani, meaning: w.translation?.text ?? '' }));
}

export const MOODS = ['cemas', 'bingung milih', 'capek', 'sedih', 'bersyukur', 'butuh semangat'] as const;
export type Mood = (typeof MOODS)[number];

/**
 * Ayat terkait tiap perasaan. Daftar awal ini perlu ditinjau
 * (Kang Fattah / ustadz) sebelum diperluas.
 */
export const THEME_VERSES: Record<Mood | 'umum', string[]> = {
  'cemas': ['13:28', '2:286', '65:3'],
  'bingung milih': ['2:216', '3:159', '65:2'],
  'capek': ['94:5', '94:6', '2:286'],
  'sedih': ['9:40', '12:86', '94:6'],
  'bersyukur': ['14:7', '2:152', '55:13'],
  'butuh semangat': ['3:139', '39:53', '12:87'],
  'umum': ['13:28', '94:6', '2:286'],
};
