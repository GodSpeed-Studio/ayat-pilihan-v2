'use client';

import { useState } from 'react';
import Link from 'next/link';
import toast from 'react-hot-toast';
import type { Verse } from '../types';
import type { Mood } from '../../lib/quran';
import { addEntry } from '../../lib/jurnal';
import DonasiCard from './DonasiCard';
import { TopBar } from './ui';
import { track } from '../../lib/track';

export default function KenaView({ verse, mood, prefill, onBack }: { verse: Verse; mood: Mood | null; prefill: string; onBack: () => void }) {
  const [cerita, setCerita] = useState(prefill);
  const [bagian, setBagian] = useState('');
  const [anonim, setAnonim] = useState(true);
  const [bolehIG, setBolehIG] = useState(false);
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);

  const simpanLokal = () =>
    addEntry({ verseKey: verse.verse_key, chapterName: verse.chapterName, translation: verse.translation, mood: mood ?? undefined, note: bagian.trim() || cerita.trim().slice(0, 140), kind: 'cerita' });

  const kirim = async () => {
    if (!cerita.trim()) return;
    setSending(true);
    try {
      const res = await fetch('/api/cerita', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ cerita: cerita.trim(), bagian: bagian.trim(), anonim, bolehIG, verseKey: verse.verse_key, mood }),
      });
      simpanLokal();
      if (!res.ok) throw new Error(String(res.status));
      track('kirim_cerita', { ayat: verse.verse_key, anonim, boleh_ig: bolehIG });
      setSent(true);
      toast.success('Terima kasih, ceritamu sudah terkirim.');
    } catch {
      toast.error('Belum bisa terkirim. Ceritamu sudah aman di jurnalmu.');
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="flex flex-col">
      <TopBar onBack={onBack} center={<span className="section-label">{verse.chapterName} {verse.verse_key}</span>} />

      {sent ? (
        <div className="mt-6">
          <p className="font-hand text-[26px] text-[var(--sage)]">jazakallahu khairan</p>
          <h1 className="font-serif mt-0.5 text-[32px] font-medium leading-[1.15] tracking-[-0.6px]">Ceritamu sudah sampai.</h1>
          <p className="mt-2.5 text-[15px] leading-normal text-[var(--muted)]">Semoga Allah mudahkan urusanmu. Ceritamu juga tersimpan di jurnalmu.</p>
          <Link href="/jurnal" className="btn btn-paper mt-5 w-full">Lihat jurnalku</Link>
        </div>
      ) : (
        <>
          <p className="font-hand mt-5 text-[26px] text-[var(--sage)]">alhamdulillah…</p>
          <h1 className="font-serif mt-0.5 text-[32px] font-medium leading-[1.15] tracking-[-0.6px]">
            Boleh cerita, apa yang lagi kamu <span className="mark italic">hadapi?</span>
          </h1>
          <p className="mt-2.5 text-[15px] leading-normal text-[var(--muted)]">Nggak perlu panjang. Ceritamu bisa jadi alasan orang lain bertahan.</p>

          <div className="card-note mt-5 px-4 pb-3 pt-4">
            <label htmlFor="masalah" className="section-label">Yang lagi aku rasain</label>
            <textarea id="masalah" value={cerita} onChange={(e) => setCerita(e.target.value)} rows={4} maxLength={2000}
              placeholder="Aku lagi bingung mau resign atau bertahan…"
              className="ruled mt-1.5 h-32 w-full resize-none border-0 bg-transparent px-0.5 outline-none" />
            <label htmlFor="nyentuh" className="section-label mt-3.5 block">Bagian ayat yang paling nyentuh</label>
            <textarea id="nyentuh" value={bagian} onChange={(e) => setBagian(e.target.value)} rows={2} maxLength={300}
              placeholder="tulis atau salin potongan ayatnya"
              className="ruled mt-1.5 h-16 w-full resize-none border-0 bg-transparent px-0.5 outline-none" />
          </div>

          <div className="mt-4 flex flex-col">
            <label className="flex items-start gap-3 py-2.5 text-[15px] leading-[1.4]">
              <input type="checkbox" checked={anonim} onChange={(e) => setAnonim(e.target.checked)} className="mt-px h-5 w-5 shrink-0 accent-[var(--sage)]" />
              <span>Tampilkan tanpa nama <span className="text-[var(--muted)]">(anonim)</span></span>
            </label>
            <label className="flex items-start gap-3 py-2.5 text-[15px] leading-[1.4]">
              <input type="checkbox" checked={bolehIG} onChange={(e) => setBolehIG(e.target.checked)} className="mt-px h-5 w-5 shrink-0 accent-[var(--sage)]" />
              <span>Boleh dibagikan di Instagram @ayatpilihan.id</span>
            </label>
          </div>
          <p className="mt-1 text-[13px] leading-[1.45] text-[var(--muted)]">Nama, nomor, dan detail pribadi kami hapus dulu sebelum apa pun dibagikan.</p>

          <button type="button" onClick={kirim} disabled={!cerita.trim() || sending} className="btn btn-ink mt-4">
            {sending ? 'Mengirim…' : 'Kirim ceritaku'}
          </button>
          <button type="button" onClick={() => { simpanLokal(); toast.success('Tersimpan di jurnalmu.'); }} disabled={!cerita.trim()} className="mt-2 self-center p-2 text-sm text-[var(--muted)] underline">
            simpan di jurnalku aja
          </button>
        </>
      )}

      <div className="mt-9">
        <DonasiCard />
      </div>
      <button type="button" onClick={onBack} className="mt-6 self-center p-2 text-sm text-[var(--muted)] underline">kembali ke ayat</button>
    </div>
  );
}
