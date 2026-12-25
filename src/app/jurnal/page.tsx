'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { getEntries, removeEntry, weekActivity, type JurnalEntry } from '../../lib/jurnal';
import { TopBar } from '../components/ui';

const KIND: Record<JurnalEntry['kind'], string> = { renungan: 'renungan', cerita: 'ceritaku', nanti: 'baca lagi nanti' };

function when(iso: string) {
  const d = new Date(iso);
  const t = new Date();
  const days = Math.round((new Date(t.toDateString()).getTime() - new Date(d.toDateString()).getTime()) / 86400000);
  if (days === 0) return 'Hari ini';
  if (days === 1) return 'Kemarin';
  return d.toLocaleDateString('id-ID', days < 7 ? { weekday: 'long' } : { day: 'numeric', month: 'short' });
}

export default function JurnalPage() {
  const [entries, setEntries] = useState<JurnalEntry[] | null>(null);
  useEffect(() => setEntries(getEntries()), []);

  const week = entries ? weekActivity(entries) : [];
  const activeDays = week.filter((d) => d.active).length;

  return (
    <div className="flex min-h-[calc(100dvh-56px)] flex-col">
      <TopBar back="/" center={<span className="section-label">Tersimpan di HP-mu</span>} />

      <h1 className="font-serif mt-5 text-4xl font-medium tracking-[-0.6px]">Jurnal ayatku</h1>
      {entries && (
        <p className="font-hand mt-1.5 text-[22px] leading-tight text-[var(--sage)]">
          {activeDays > 0 ? `${activeDays} dari 7 hari minggu ini kamu sempat jeda` : 'belum ada jeda minggu ini, yuk mulai'}
        </p>
      )}

      <div className="mt-4 grid grid-cols-7 gap-1.5 text-center" aria-label="Aktivitas minggu ini">
        {week.map((d, i) => (
          <div key={i}>
            <span className="text-xs text-[var(--muted)]">{d.label}</span>
            <div
              className="mx-auto mt-1.5 h-[30px] w-[30px] rounded-full"
              style={
                d.isToday && d.active
                  ? { background: 'var(--marker)', border: '2px solid var(--ink)' }
                  : d.active
                    ? { background: 'var(--sage)' }
                    : { border: `1.5px dashed ${d.isToday ? 'var(--ink)' : '#B9AD97'}` }
              }
            />
          </div>
        ))}
      </div>

      <div className="mt-8 flex flex-col gap-4">
        {entries && entries.length === 0 && (
          <div className="card-note px-5 py-6 text-center">
            <p className="font-serif text-lg">Jurnalmu masih kosong.</p>
            <p className="mt-1.5 text-sm leading-normal text-[var(--muted)]">Simpan renungan setelah membaca ayat, nanti muncul di sini. Tidak perlu daftar atau login.</p>
          </div>
        )}
        {entries?.map((e, i) => (
          <article key={e.id} className="card-note px-[18px] py-4" style={{ transform: i % 3 === 1 ? 'rotate(-0.6deg)' : undefined }}>
            <div className="flex justify-between gap-3 text-[13px]">
              <span className="font-bold text-[var(--sage)]">{e.chapterName} {e.verseKey}</span>
              <span className="text-right text-[var(--muted)]">{when(e.date)}{e.mood ? ` · ${e.mood}` : ''}</span>
            </div>
            <p className="font-serif mt-2 line-clamp-4 text-base leading-[1.45]">“{e.translation}”</p>
            {e.note && <p className="font-hand mt-2.5 text-[21px] leading-[1.2] text-[#4F483E]">{e.note}</p>}
            <div className="mt-2 flex items-center justify-between">
              <span className="text-xs text-[var(--muted)]">{KIND[e.kind]}</span>
              <button type="button" onClick={() => { removeEntry(e.id); setEntries(getEntries()); }} className="p-1.5 text-xs text-[var(--muted)] underline">hapus</button>
            </div>
          </article>
        ))}
      </div>

      <div className="mt-auto pt-8"><Link href="/" className="btn btn-ink w-full">Jeda lagi hari ini</Link></div>
    </div>
  );
}
