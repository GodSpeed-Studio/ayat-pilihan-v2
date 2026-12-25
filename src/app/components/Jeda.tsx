'use client';

import { useEffect, useState } from 'react';
import { TopBar } from './ui';

const PHASES = [
  { key: 'tarik', label: 'tarik napas pelan-pelan…', scale: 1 },
  { key: 'tahan', label: 'tahan sebentar…', scale: 1 },
  { key: 'hembus', label: 'hembuskan perlahan…', scale: 0.72 },
] as const;
const ROUNDS = 3;
const SECONDS = 4;

export default function Jeda({ onDone, onBack, loading }: { onDone: () => void; onBack: () => void; loading: boolean }) {
  const [tick, setTick] = useState(0); // detik berjalan

  useEffect(() => {
    const total = ROUNDS * PHASES.length * SECONDS;
    if (tick >= total) return;
    const t = setTimeout(() => setTick((s) => s + 1), 1000);
    return () => clearTimeout(t);
  }, [tick]);

  const step = Math.floor(tick / SECONDS);
  const finished = step >= ROUNDS * PHASES.length;
  const phase = PHASES[finished ? 2 : step % PHASES.length];
  const round = finished ? ROUNDS : Math.floor(step / PHASES.length) + 1;
  const count = SECONDS - (tick % SECONDS);

  return (
    <div className="flex min-h-[calc(100dvh-56px)] flex-col items-center text-center">
      <div className="self-stretch">
        <TopBar
          onBack={onBack}
          center={<span className="section-label">Jeda sebentar</span>}
          right={<button type="button" onClick={onDone} className="px-1 py-2.5 text-sm text-[var(--muted)]">lewati</button>}
        />
      </div>

      <p className="font-hand mt-10 text-[26px] text-[var(--sage)]" aria-live="polite">
        {finished ? 'sekarang, sampaikan doamu…' : phase.label}
      </p>

      <div className="relative mt-5 flex h-[250px] w-[250px] items-center justify-center">
        <svg width="250" height="250" viewBox="0 0 250 250" aria-hidden="true" className="absolute inset-0">
          <path d="M125 8 C190 6 243 58 242 124 C241 190 188 243 124 242 C60 241 7 190 8 126 C9 62 62 10 125 8 Z" fill="none" stroke="#CFC4B0" strokeWidth="1.5" />
        </svg>
        <div
          className="breath-ring absolute h-[170px] w-[170px] rounded-full border-2 border-[var(--sage)] bg-[var(--sage-soft)]"
          style={{ transform: `scale(${finished ? 1 : phase.scale})` }}
          aria-hidden="true"
        />
        <div className="relative flex flex-col items-center">
          <span className="font-serif text-[64px] font-medium leading-none">{finished ? '✓' : count}</span>
          <span className="mt-1 text-sm text-[var(--muted)]">tarik · tahan · hembus</span>
        </div>
      </div>

      <h1 className="font-serif mt-8 text-2xl font-medium leading-[1.3] tracking-[-0.3px]">
        Pejamkan mata. Sampaikan ke Allah apa yang sedang kamu rasakan.
      </h1>
      <p className="mt-3 text-[15px] leading-normal text-[var(--muted)]">
        Pakai bahasamu sendiri. Nggak ada doa yang salah kalau datang dari hati.
      </p>

      <div className="mt-4 flex gap-2" aria-label={`Putaran napas ${round} dari ${ROUNDS}`}>
        {Array.from({ length: ROUNDS }).map((_, i) => (
          <span key={i} className="h-1.5 w-[26px] rounded-[3px]" style={{ background: i < round ? 'var(--sage)' : 'var(--line)' }} />
        ))}
      </div>

      <button type="button" onClick={onDone} disabled={loading} className="btn btn-ink mt-auto mb-1 w-full">
        {loading ? 'Membuka ayat…' : 'Aku sudah berdoa, buka ayatku'}
      </button>
    </div>
  );
}
