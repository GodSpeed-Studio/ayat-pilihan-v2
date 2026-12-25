'use client';

import type { Verse } from '../types';
import type { Mood } from '../../lib/quran';
import { DAILY_LIMIT } from '../../lib/jurnal';
import { TopBar } from './ui';

type Props = {
  verse: Verse;
  mood: Mood | null;
  opens: number;
  onBack: () => void;
  onKonteks: () => void;
  onTema: () => void;
  onJeda: () => void;
  onNanti: () => void;
};

export default function BelumView(p: Props) {
  const sisa = Math.max(0, DAILY_LIMIT - p.opens);
  const options = [
    { n: 1, title: 'Baca konteksnya dulu', desc: 'Ayat sebelum & sesudahnya, plus tafsir singkat.', on: p.onKonteks },
    { n: 2, title: p.mood ? `Ayat pilihan saat “${p.mood}”` : 'Ayat pilihan tentang hati yang tenang', desc: 'Kumpulan ayat yang sesuai dengan perasaanmu.', on: p.onTema },
    { n: 3, title: 'Jeda lagi, lalu buka satu ayat lagi', desc: sisa > 0 ? `Sisa ${sisa} kesempatan hari ini, biar tetap jadi momen, bukan sekadar diacak.` : 'Kesempatan hari ini sudah habis. Coba pilihan lain dulu, ya.', on: p.onJeda, disabled: sisa === 0 },
    { n: 4, title: 'Simpan, baca lagi nanti', desc: 'Masuk ke jurnalmu. Kadang maknanya terasa di waktu lain.', on: p.onNanti },
  ];

  return (
    <div className="flex min-h-[calc(100dvh-56px)] flex-col">
      <TopBar onBack={p.onBack} center={<span className="section-label">{p.verse.chapterName} {p.verse.verse_key}</span>} />

      <h1 className="font-serif mt-6 text-[32px] font-medium leading-[1.15] tracking-[-0.6px]">
        Belum terasa pas? <span className="mark italic">Nggak apa-apa.</span>
      </h1>
      <p className="mt-3 text-base leading-normal text-[#4F483E]">
        Kadang maknanya baru terasa setelah dibaca pelan, dilihat konteksnya, atau di hari yang lain. Ayat tetap pengingat dari Allah, dan langkahmu mendekat itu yang berharga.
      </p>

      <p className="section-label mt-6">Coba salah satu ini</p>
      <div className="mt-2.5 flex flex-col gap-3">
        {options.map((o) => (
          <button key={o.n} type="button" onClick={o.on} disabled={o.disabled}
            className="flex items-start gap-3.5 rounded-[10px] border-2 border-[var(--ink)] bg-[var(--card)] p-4 text-left shadow-[3px_3px_0_var(--ink)] transition-transform active:translate-x-0.5 active:translate-y-0.5 disabled:opacity-55">
            <span className="font-serif text-[22px] leading-none text-[var(--sage)]">{o.n}</span>
            <span>
              <span className="block text-base font-bold">{o.title}</span>
              <span className="mt-0.5 block text-sm leading-[1.45] text-[var(--muted)]">{o.desc}</span>
            </span>
          </button>
        ))}
      </div>

      <p className="font-hand mt-auto pt-8 text-center text-[21px] leading-[1.25] text-[var(--sage)]">
        untuk urusan hukum &amp; keputusan besar, tetap tanya ustadz atau orang yang kamu percaya ya
      </p>
    </div>
  );
}
