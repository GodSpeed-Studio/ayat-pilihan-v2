'use client';

import { useState } from 'react';
import { track } from '../../lib/track';

const SAWERIA = 'https://saweria.co/ayatpilihan';
const TRAKTEER = 'https://trakteer.id/ayatpilihan';

// Isi di Vercel → Settings → Environment Variables agar bar biaya muncul.
const TERKUMPUL = Number(process.env.NEXT_PUBLIC_DONASI_TERKUMPUL ?? 0);
const TARGET = Number(process.env.NEXT_PUBLIC_DONASI_TARGET ?? 0);

const rupiah = (n: number) => 'Rp' + n.toLocaleString('id-ID');
const NOMINAL = [10000, 25000, 50000];

export default function DonasiCard({ title = 'Bantu ayat ini sampai ke hati yang lain', skippable = true }: { title?: string; skippable?: boolean }) {
  const [pick, setPick] = useState<number | null>(25000);
  const [skipped, setSkipped] = useState(false);
  const pct = TARGET > 0 ? Math.min(100, Math.round((TERKUMPUL / TARGET) * 100)) : 0;

  if (skipped) {
    return (
      <div className="flex items-center justify-between gap-3 border-t border-dashed border-[#CFC4B0] pt-4 text-sm text-[var(--muted)]">
        <span className="font-hand text-[21px] text-[var(--sage)]">nggak apa-apa, doakan kami ya</span>
        <button type="button" onClick={() => setSkipped(false)} className="p-1.5 text-[13px] underline">dukung kapan-kapan</button>
      </div>
    );
  }

  return (
    <section className="card-ink relative px-[18px] pb-[18px] pt-5" aria-labelledby="donasi-judul">
      <span className="font-hand absolute -top-4 right-3.5 rotate-[-2deg] bg-[var(--paper)] px-1.5 text-[22px] text-[var(--sage)]">jadi amal jariyah</span>
      <h2 id="donasi-judul" className="font-serif text-[23px] font-medium leading-[1.2] tracking-[-0.3px]">{title}</h2>
      <p className="mt-2 text-sm leading-normal text-[var(--muted)]">Ayat Pilihan gratis dan tanpa iklan. Dukunganmu dipakai untuk server, domain, dan konten.</p>

      {TARGET > 0 && (
        <div className="mt-3.5">
          <div className="flex justify-between text-[13px]">
            <span className="font-bold">Biaya bulan ini</span>
            <span className="text-[var(--muted)]">{rupiah(TERKUMPUL)} / {rupiah(TARGET)}</span>
          </div>
          <div className="mt-1.5 h-2.5 overflow-hidden rounded-md border-[1.5px] border-[var(--ink)] bg-[var(--paper)]" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100}>
            <div className="h-full bg-[var(--sage)]" style={{ width: `${pct}%` }} />
          </div>
        </div>
      )}

      <div className="mt-4 grid grid-cols-3 gap-2" role="group" aria-label="Pilih nominal">
        {NOMINAL.map((n) => (
          <button
            key={n}
            type="button"
            aria-pressed={pick === n}
            onClick={() => { setPick(n); track('pilih_nominal_donasi', { nominal: n }); }}
            className={`h-11 rounded-lg border-[var(--ink)] text-sm font-bold ${pick === n ? 'border-2 bg-[var(--marker)]' : 'border-[1.5px] bg-[var(--card)]'}`}
          >
            {n / 1000}rb
          </button>
        ))}
      </div>
      <a href={SAWERIA} target="_blank" rel="noopener noreferrer" onClick={() => track('klik_donasi', { platform: 'saweria', nominal: pick ?? 0 })} className="btn btn-ink mt-3.5 w-full !min-h-[52px] !text-[15px]">
        Dukung {pick ? rupiah(pick) : ''} lewat Saweria
      </a>
      <p className="mt-2.5 text-center text-xs text-[var(--muted)]">
        QRIS, e-wallet & transfer tersedia di Saweria. Atau lewat{' '}
        <a href={TRAKTEER} target="_blank" rel="noopener noreferrer" onClick={() => track('klik_donasi', { platform: 'trakteer' })} className="font-bold underline">Trakteer</a>.
      </p>
      {skippable && (
        <button type="button" onClick={() => { track('lewati_donasi'); setSkipped(true); }} className="btn btn-paper mt-3 w-full !min-h-11 !text-sm">
          Lewati, nggak sekarang
        </button>
      )}
    </section>
  );
}
