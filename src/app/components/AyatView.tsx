'use client';

import { useEffect, useRef, useState } from 'react';
import toast from 'react-hot-toast';
import type { Verse } from '../types';
import { fetchEdition, fetchWords, THEME_VERSES, TOTAL_AYAT, type Mood, type VerseText, type Word } from '../../lib/quran';
import { addEntry, DAILY_LIMIT } from '../../lib/jurnal';
import { IconBookmark, IconNext, IconPlay, IconPrev, IconShare, IconStop, TopBar } from './ui';
import { track } from '../../lib/track';

type Props = {
  verse: Verse;
  mood: Mood | null;
  navigating: boolean;
  opens: number;
  focus: 'konteks' | 'tema' | null;
  onBack: () => void;
  onGo: (ref: number | string) => void;
  onAnother: () => void;
  onShare: () => void;
  onKena: () => void;
  onBelum: () => void;
};

const tanggal = () => new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'short' });

export default function AyatView(p: Props) {
  const { verse } = p;
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const konteksRef = useRef<HTMLElement | null>(null);
  const temaRef = useRef<HTMLElement | null>(null);
  const [playing, setPlaying] = useState(false);
  const [audioLoading, setAudioLoading] = useState(false);
  const [words, setWords] = useState<Word[] | null>(null);
  const [open, setOpen] = useState<'prev' | 'next' | 'tafsir' | null>(null);
  const [konteks, setKonteks] = useState<Partial<Record<'prev' | 'next' | 'tafsir', VerseText | 'error'>>>({});
  const [themes, setThemes] = useState<VerseText[]>([]);
  const [note, setNote] = useState('');

  // reset saat ayat berganti
  useEffect(() => {
    setWords(null);
    setOpen(null);
    setKonteks({});
    setNote('');
    setPlaying(false);
    setAudioLoading(false);
    let alive = true;
    fetchWords(verse.verse_key).then((w) => alive && setWords(w)).catch(() => alive && setWords([]));
    return () => { alive = false; };
  }, [verse.verse_key]);

  // ayat terkait perasaan
  useEffect(() => {
    let alive = true;
    const refs = THEME_VERSES[p.mood ?? 'umum'].filter((k) => k !== verse.verse_key).slice(0, 3);
    Promise.all(refs.map((r) => fetchEdition(r, 'id.indonesian').catch(() => null))).then((list) => {
      if (alive) setThemes(list.filter((x): x is VerseText => !!x));
    });
    return () => { alive = false; };
  }, [p.mood, verse.verse_key]);

  // dari layar "belum cocok" → langsung ke konteks / ayat tema
  useEffect(() => {
    if (p.focus === 'konteks') toggle('prev');
    if (!p.focus) return;
    const t = setTimeout(() => (p.focus === 'konteks' ? konteksRef : temaRef).current?.scrollIntoView({ block: 'start' }), 150);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [p.focus]);

  useEffect(() => {
    const a = audioRef.current;
    if (!a) return;
    const on = () => { setPlaying(true); setAudioLoading(false); };
    const off = () => setPlaying(false);
    const wait = () => setAudioLoading(true);
    a.addEventListener('playing', on); a.addEventListener('pause', off); a.addEventListener('ended', off); a.addEventListener('waiting', wait);
    return () => { a.removeEventListener('playing', on); a.removeEventListener('pause', off); a.removeEventListener('ended', off); a.removeEventListener('waiting', wait); };
  }, [verse.verse_key]);

  const playPause = () => {
    if (playing) audioRef.current?.pause();
    else { track('putar_murottal', { ayat: verse.verse_key }); setAudioLoading(true); audioRef.current?.play().catch(() => { setAudioLoading(false); toast.error('Audio gagal diputar.'); }); }
  };

  function toggle(which: 'prev' | 'next' | 'tafsir') {
    if (open !== which) track('buka_konteks', { jenis: which, ayat: verse.verse_key });
    setOpen((o) => (o === which ? null : which));
    if (konteks[which]) return;
    const ref = which === 'prev' ? verse.number - 1 : which === 'next' ? verse.number + 1 : verse.number;
    if (ref < 1 || ref > TOTAL_AYAT) return;
    fetchEdition(ref, which === 'tafsir' ? 'id.jalalayn' : 'id.indonesian')
      .then((t) => setKonteks((k) => ({ ...k, [which]: t })))
      .catch(() => setKonteks((k) => ({ ...k, [which]: 'error' })));
  }

  const save = (kind: 'renungan' | 'nanti', text?: string) => {
    addEntry({ verseKey: verse.verse_key, chapterName: verse.chapterName, translation: verse.translation, mood: p.mood ?? undefined, note: text, kind });
    track('simpan_jurnal', { jenis: kind, ayat: verse.verse_key });
    toast.success(kind === 'nanti' ? 'Disimpan. Buka lagi di jurnalmu.' : 'Tersimpan di jurnalmu.');
  };

  const sisa = Math.max(0, DAILY_LIMIT - p.opens);
  const konteksRows: { id: 'prev' | 'next' | 'tafsir'; label: string; hidden?: boolean }[] = [
    { id: 'prev', label: 'Baca ayat sebelumnya', hidden: verse.number <= 1 },
    { id: 'next', label: 'Baca ayat sesudahnya', hidden: verse.number >= TOTAL_AYAT },
    { id: 'tafsir', label: 'Tafsir singkat (Jalalain)' },
  ];

  return (
    <div className="flex flex-col">
      <TopBar
        onBack={p.onBack}
        center={<span className="font-hand text-[21px] text-[var(--sage)]">untukmu, {tanggal()}</span>}
        right={
          <button type="button" aria-label="Tandai, baca lagi nanti" onClick={() => save('nanti')} className="flex h-11 w-11 items-center justify-center">
            <IconBookmark size={20} />
          </button>
        }
      />

      <div className="mt-6 flex items-baseline gap-2.5">
        <h1 className="font-serif text-[30px] font-medium italic tracking-[-0.4px]">{verse.chapterName}</h1>
        <span className="text-sm font-bold text-[var(--muted)]">{verse.verse_key.replace(':', ' : ')}</span>
      </div>
      <div className="mt-2.5 h-0.5 bg-[var(--ink)]" />

      <p lang="ar" dir="rtl" className="font-quran mt-6 text-right text-[30px] leading-[2]">{verse.text_uthmani}</p>
      <p className="font-serif mt-4 text-[19px] leading-[1.55]">“{verse.translation}”</p>

      {verse.audioUrl && <audio ref={audioRef} src={verse.audioUrl} preload="none" />}
      <div className="mt-6 flex gap-3">
        <button type="button" aria-label="Ayat sebelumnya" onClick={() => p.onGo(verse.number - 1)} disabled={p.navigating || verse.number <= 1} className="btn btn-paper !w-[52px] !px-0"><IconPrev /></button>
        <button type="button" onClick={playPause} disabled={!verse.audioUrl || audioLoading} className="btn btn-paper flex-1">
          {playing ? <IconStop /> : <IconPlay />}
          {audioLoading ? 'memuat…' : playing ? 'hentikan' : 'dengarkan murottal'}
        </button>
        <button type="button" aria-label="Ayat berikutnya" onClick={() => p.onGo(verse.number + 1)} disabled={p.navigating || verse.number >= TOTAL_AYAT} className="btn btn-paper !w-[52px] !px-0"><IconNext /></button>
      </div>

      {/* Kena di hati */}
      <section className="card-ink mt-8 px-[18px] pb-4 pt-[18px]">
        <p className="font-hand text-[22px] text-[var(--sage)]">sebelum lanjut baca…</p>
        <h2 className="font-serif mt-0.5 text-2xl font-medium leading-[1.2] tracking-[-0.3px]">Ayat ini rasanya buat kamu?</h2>
        <div className="mt-3.5 grid grid-cols-2 gap-3">
          <button type="button" onClick={p.onKena} className="btn btn-marker">Ini buat aku</button>
          <button type="button" onClick={p.onBelum} className="btn btn-paper">Belum cocok</button>
        </div>
        <p className="mt-3 text-[13px] leading-[1.45] text-[var(--muted)]">Ceritamu (boleh anonim) bisa jadi penguat buat orang lain yang lagi ngalamin hal sama.</p>
      </section>

      {/* Per kata */}
      {words && words.length > 0 && (
        <section className="mt-9">
          <h2 className="section-label">Baca pelan-pelan · per kata</h2>
          <div className="mt-2 flex flex-col">
            {words.map((w, i) => (
              <div key={i} className="row-dashed flex items-center justify-between gap-4 py-2.5">
                <span className="text-base">{w.meaning}</span>
                <span lang="ar" dir="rtl" className="font-quran shrink-0 text-2xl">{w.arabic}</span>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Konteks */}
      <section ref={konteksRef} className="mt-8 scroll-mt-4">
        <h2 className="section-label">Biar nggak salah paham</h2>
        <div className="mt-2 flex flex-col">
          {konteksRows.filter((r) => !r.hidden).map((r) => {
            const val = konteks[r.id];
            return (
              <div key={r.id} className="border-b border-[var(--line)]">
                <button type="button" aria-expanded={open === r.id} onClick={() => toggle(r.id)} className="flex h-[52px] w-full items-center justify-between text-left text-base font-medium">
                  {r.label}<span aria-hidden="true" className="text-xl">{open === r.id ? '−' : '+'}</span>
                </button>
                {open === r.id && (
                  <div className="pb-4 text-[15px] leading-relaxed text-[#4F483E]">
                    {!val && 'Memuat…'}
                    {val === 'error' && 'Gagal memuat. Coba lagi nanti.'}
                    {val && val !== 'error' && (
                      <>
                        {r.id !== 'tafsir' && <span className="text-[13px] font-bold text-[var(--sage)]">{val.chapterName} {val.key} · </span>}
                        {val.text}
                        {r.id === 'tafsir' && <span className="mt-2 block text-xs text-[var(--muted)]">Sumber: Tafsir Jalalain (terjemah Indonesia). Untuk pemahaman mendalam, belajar ke guru yang kompeten.</span>}
                      </>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Renungan */}
      <section className="card-note mt-9 px-[18px] pb-[18px] pt-5">
        <label htmlFor="renungan" className="font-hand block text-[25px] leading-[1.2] text-[var(--sage)]">
          Satu hal kecil yang mau kamu lakukan hari ini setelah baca ayat ini?
        </label>
        <textarea id="renungan" value={note} onChange={(e) => setNote(e.target.value)} rows={3} maxLength={500}
          placeholder="misalnya: dzikir 5 menit sebelum tidur"
          className="ruled mt-2.5 h-24 w-full resize-none border-0 bg-transparent px-0.5 outline-none" />
        <div className="mt-3 flex items-center justify-between gap-3">
          <span className="text-[13px] text-[var(--muted)]">tersimpan di HP-mu saja</span>
          <button type="button" disabled={!note.trim()} onClick={() => { save('renungan', note.trim()); setNote(''); }} className="btn btn-marker !min-h-11 !text-sm">Simpan ke jurnal</button>
        </div>
      </section>

      {/* Ayat terkait */}
      {themes.length > 0 && (
        <section ref={temaRef} className="mt-9 scroll-mt-4">
          <h2 className="section-label">{p.mood ? `Ayat lain saat ${p.mood}` : 'Ayat lain tentang hati yang tenang'}</h2>
          <div className="mt-3 flex flex-col gap-3">
            {themes.map((t) => (
              <button key={t.key} type="button" onClick={() => p.onGo(t.key)} className="card-note block px-4 py-3.5 text-left">
                <span className="text-[13px] font-bold text-[var(--sage)]">{t.chapterName} {t.key}</span>
                <span className="font-serif mt-1 line-clamp-3 block text-base leading-[1.45]">“{t.text}”</span>
              </button>
            ))}
          </div>
        </section>
      )}

      <section className="mt-9 flex flex-col gap-3.5">
        <button type="button" onClick={p.onShare} className="btn btn-ink"><IconShare />Bagikan ke Story</button>
        {sisa > 0 ? (
          <button type="button" onClick={p.onAnother} className="btn btn-paper !min-h-[52px]">Buka ayat lain <span className="font-normal text-[var(--muted)]">· sisa {sisa} hari ini</span></button>
        ) : (
          <div className="card-note px-4 py-3 text-center text-sm leading-normal">
            Sudah {DAILY_LIMIT} ayat hari ini. Coba renungkan yang ini dulu, ya.
            <button type="button" onClick={p.onAnother} className="mt-1 block w-full py-1.5 text-[13px] text-[var(--muted)] underline">tetap buka ayat lain</button>
          </div>
        )}
      </section>

      <a href="/dukung" className="mt-8 flex items-center justify-between border-t border-dashed border-[#CFC4B0] pb-1 pt-4 text-sm text-[var(--muted)] no-underline">
        <span>Ayat Pilihan gratis berkat yang dukung</span>
        <span className="border-b-2 border-[var(--marker)] font-bold text-[var(--ink)]">ikut dukung</span>
      </a>
    </div>
  );
}
