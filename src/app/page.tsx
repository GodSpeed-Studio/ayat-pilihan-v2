'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import * as htmlToImage from 'html-to-image';
import toast from 'react-hot-toast';
import QuoteCard from './QuoteCard';
import type { Verse } from './types';
import { fetchVerse, MOODS, TOTAL_AYAT, type Mood } from '../lib/quran';
import { addEntry, countOpen, latestNoteFor, opensToday } from '../lib/jurnal';
import Jeda from './components/Jeda';
import AyatView from './components/AyatView';
import KenaView from './components/KenaView';
import BelumView from './components/BelumView';
import { IconBookmark, IconBox, IconCheck, IconHeart, Wordmark } from './components/ui';
import { track } from '../lib/track';

type Step = 'home' | 'jeda' | 'ayat' | 'kena' | 'belum';

const hariIni = () => new Date().toLocaleDateString('id-ID', { weekday: 'long', day: 'numeric', month: 'long' });

export default function HomePage() {
  const [step, setStep] = useState<Step>('home');
  const [mood, setMood] = useState<Mood | null>(null);
  const [curhat, setCurhat] = useState('');
  const [verse, setVerse] = useState<Verse | null>(null);
  const [loading, setLoading] = useState(false);
  const [navigating, setNavigating] = useState(false);
  const [opens, setOpens] = useState(0);
  const [focus, setFocus] = useState<'konteks' | 'tema' | null>(null);
  const [today, setToday] = useState('');
  const [shareNote, setShareNote] = useState<string | undefined>();
  const quoteCardRef = useRef<HTMLDivElement>(null);

  useEffect(() => { setOpens(opensToday()); setToday(hariIni()); }, []);

  // Buka di browser luar bila dibuka dari in-app browser Instagram/Facebook (Android)
  useEffect(() => {
    const isInApp = /Instagram|FBAV/i.test(navigator.userAgent);
    if (!isInApp || !/Android/i.test(navigator.userAgent)) return;
    const timer = setTimeout(() => {
      const url = window.location.host + window.location.pathname;
      window.location.href = `intent://${url}#Intent;scheme=https;package=com.android.chrome;end`;
    }, 500);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => { window.scrollTo({ top: 0 }); }, [step]);

  const go = async (ref: number | string, random = false) => {
    if (typeof ref === 'number' && (ref < 1 || ref > TOTAL_AYAT)) return;
    if (random) setLoading(true);
    else setNavigating(true);
    try {
      const v = await fetchVerse(ref);
      setVerse(v);
      setFocus(null);
      if (random) { countOpen(); setOpens(opensToday()); }
      track(random ? 'buka_ayat_acak' : 'buka_ayat', { ayat: v.verse_key, surah: v.chapterName, perasaan: mood ?? 'tidak dipilih' });
      setStep('ayat');
    } catch {
      toast.error('Gagal mengambil ayat. Cek koneksimu, lalu coba lagi.');
    } finally {
      setLoading(false);
      setNavigating(false);
    }
  };
  const openRandom = () => go(Math.floor(Math.random() * TOTAL_AYAT) + 1, true);

  const handleShare = useCallback(async () => {
    if (!quoteCardRef.current || !verse) return;
    track('bagikan_story', { ayat: verse.verse_key });
    const t = toast.loading('Menyiapkan gambar…');
    try {
      setShareNote(latestNoteFor(verse.verse_key));
      await new Promise((r) => setTimeout(r, 60)); // tunggu kartu ter-render ulang
      await document.fonts.ready;
      const dataUrl = await htmlToImage.toPng(quoteCardRef.current, { pixelRatio: 3, cacheBust: true });
      const name = `ayat-pilihan-${verse.verse_key.replace(':', '_')}.png`;
      const blob = await (await fetch(dataUrl)).blob();
      const file = new File([blob], name, { type: 'image/png' });
      if (navigator.canShare?.({ files: [file] })) {
        await navigator.share({ files: [file], title: `QS. ${verse.chapterName} ${verse.verse_key}`, text: 'Dibagikan dari ayatpilihan.com' });
        toast.success('Berhasil dibagikan!', { id: t });
      } else {
        const link = document.createElement('a');
        link.download = name;
        link.href = dataUrl;
        link.click();
        toast.success('Gambar tersimpan. Unggah ke Story-mu, ya!', { id: t });
      }
    } catch (err) {
      if (err instanceof Error && err.name === 'AbortError') toast.dismiss(t);
      else toast.error('Gagal membuat gambar.', { id: t });
    }
  }, [verse]);

  return (
    <>
      {/* kartu Story untuk diekspor, disembunyikan dari layar & pembaca layar */}
      <div aria-hidden="true" className="pointer-events-none fixed -left-[9999px] top-0">
        <QuoteCard ref={quoteCardRef} verse={verse} note={shareNote} />
      </div>

      {step === 'home' && (
        <div className="flex min-h-[calc(100dvh-56px)] flex-col">
          <header className="flex h-12 items-center justify-between">
            <Wordmark />
            <nav className="flex gap-1">
              <Link href="/jurnal" className="flex items-center gap-1.5 px-2 py-2.5 text-sm font-medium no-underline"><IconBookmark size={16} />jurnalku</Link>
              <Link href="/panduan" className="px-2 py-2.5 text-sm font-medium no-underline">panduan</Link>
            </nav>
          </header>

          <p className="font-hand mt-6 min-h-[27px] text-[22px] text-[var(--sage)]">{today}</p>
          <h1 className="font-serif mt-0.5 text-[38px] font-medium leading-[1.1] tracking-[-0.8px]">
            Hari ini, hatimu <span className="mark italic">lagi gimana?</span>
          </h1>
          <p className="mt-3 text-base leading-[1.55] text-[var(--muted)]">
            Nggak perlu rapi. Pilih yang paling dekat, tulis sedikit kalau mau, lalu kita jeda sebentar untuk berdoa.
          </p>

          <fieldset className="mt-6">
            <legend className="section-label">Yang paling dekat</legend>
            <div className="mt-2 grid grid-cols-2 gap-x-[18px]">
              {MOODS.map((m) => (
                <button key={m} type="button" aria-pressed={mood === m} onClick={() => { setMood(mood === m ? null : m); if (mood !== m) track('pilih_perasaan', { perasaan: m }); }}
                  className={`row-dashed flex h-[46px] items-center gap-2.5 text-left text-base ${mood === m ? 'font-bold' : ''}`}>
                  {mood === m ? <IconCheck /> : <IconBox />}{m}
                </button>
              ))}
            </div>
          </fieldset>

          <div className="relative mt-6">
            <label htmlFor="tulis" className="section-label">Ceritain sedikit</label>
            <span className="font-hand absolute -top-2 right-0 rotate-[-3deg] text-[19px] text-[var(--sage)]">nggak kami simpan, janji</span>
            <textarea id="tulis" value={curhat} onChange={(e) => setCurhat(e.target.value)} rows={4} maxLength={2000}
              placeholder="Ya Allah, aku lagi…"
              className="ruled mt-2 h-[132px] w-full resize-none border-0 border-l-2 border-[var(--margin-red)] bg-[var(--card)] pl-3.5 pr-1 pt-1 outline-none" />
          </div>

          <button type="button" onClick={() => { track('mulai_jeda', { perasaan: mood ?? 'tidak dipilih', tulis_curhat: curhat.trim().length > 0 }); setStep('jeda'); }} className="btn btn-ink mt-6 w-full">Lanjut, aku siap berdoa</button>
          <button type="button" onClick={openRandom} disabled={loading} className="mt-3.5 self-center p-2 text-sm font-medium text-[var(--muted)] underline">
            {loading ? 'membuka ayat…' : 'atau langsung buka ayat'}
          </button>

          <footer className="mt-auto flex items-end justify-between pt-6 text-[13px] text-[var(--muted)]">
            <span>Bukan ramalan. <Link href="/privasi" className="underline">privasi</Link></span>
            <span className="flex items-center gap-3">
              <Link href="/dukung" className="flex items-center gap-1.5 rounded-lg border-[1.5px] border-[var(--ink)] bg-[var(--marker)] px-2.5 py-2 font-bold text-[var(--ink)] no-underline">
                <IconHeart />dukung
              </Link>
              <Link href="/kontak" className="underline">kontak</Link>
            </span>
          </footer>
        </div>
      )}

      {step === 'jeda' && <Jeda onBack={() => setStep(verse ? 'ayat' : 'home')} onDone={openRandom} loading={loading} />}

      {step === 'ayat' && verse && (
        <AyatView
          verse={verse}
          mood={mood}
          navigating={navigating}
          opens={opens}
          focus={focus}
          onBack={() => setStep('home')}
          onGo={(r) => go(r)}
          onAnother={() => setStep('jeda')}
          onShare={handleShare}
          onKena={() => { track('kena_di_hati', { ayat: verse.verse_key, perasaan: mood ?? 'tidak dipilih' }); setFocus(null); setStep('kena'); }}
          onBelum={() => { track('belum_cocok', { ayat: verse.verse_key, perasaan: mood ?? 'tidak dipilih' }); setFocus(null); setStep('belum'); }}
        />
      )}

      {step === 'kena' && verse && <KenaView verse={verse} mood={mood} prefill={curhat} onBack={() => setStep('ayat')} />}

      {step === 'belum' && verse && (
        <BelumView
          verse={verse}
          mood={mood}
          opens={opens}
          onBack={() => setStep('ayat')}
          onKonteks={() => { track('belum_cocok_pilihan', { pilihan: 'konteks' }); setFocus('konteks'); setStep('ayat'); }}
          onTema={() => { track('belum_cocok_pilihan', { pilihan: 'ayat_tema' }); setFocus('tema'); setStep('ayat'); }}
          onJeda={() => { track('belum_cocok_pilihan', { pilihan: 'jeda_lagi' }); setStep('jeda'); }}
          onNanti={() => {
            track('belum_cocok_pilihan', { pilihan: 'simpan_nanti' });
            addEntry({ verseKey: verse.verse_key, chapterName: verse.chapterName, translation: verse.translation, mood: mood ?? undefined, kind: 'nanti' });
            toast.success('Disimpan di jurnalmu. Baca lagi nanti, ya.');
          }}
        />
      )}
    </>
  );
}
