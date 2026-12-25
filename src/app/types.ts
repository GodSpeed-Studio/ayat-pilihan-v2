// File: src/app/types.ts

export type Verse = {
  /** nomor ayat global 1–6236 */
  number: number;
  verse_key: string;
  text_uthmani: string;
  translation: string;
  audioUrl: string | null;
  chapterName: string;
};
