// Kartu Story 9:16 (360×640, diekspor 3× = 1080×1920).
// Ukuran huruf Arab & terjemahan otomatis mengecil sampai muat di kotaknya.
import React, { forwardRef, useCallback, useLayoutEffect, useRef } from 'react';
import type { Verse } from './types';

interface QuoteCardProps {
  verse: Verse | null;
  note?: string;
}

const AR_MAX = 26, AR_MIN = 13;
const TR_MAX = 24, TR_MIN = 12;

/**
 * Kecilkan font `text` sampai muat di `box` (selangkah 0.5px).
 * Kalau di ukuran minimum masih kepanjangan (ayat sangat panjang),
 * potong rapi dengan "…" sesuai jumlah baris yang muat.
 */
function fit(text: HTMLElement | null, box: HTMLElement | null, max: number, min: number, lineHeight: number) {
  if (!text || !box) return;
  const st = text.style as CSSStyleDeclaration & { webkitLineClamp: string; webkitBoxOrient: string };
  st.display = 'block';
  st.webkitLineClamp = '';
  let size = max;
  st.fontSize = `${size}px`;
  while (size > min && text.scrollHeight > box.clientHeight + 1) {
    size -= 0.5;
    st.fontSize = `${size}px`;
  }
  if (text.scrollHeight > box.clientHeight + 1) {
    st.display = '-webkit-box';
    st.webkitBoxOrient = 'vertical';
    st.webkitLineClamp = String(Math.max(1, Math.floor(box.clientHeight / (size * lineHeight))));
    st.overflow = 'hidden';
  }
}

const QuoteCard = forwardRef<HTMLDivElement, QuoteCardProps>(({ verse, note }, ref) => {
  const arBox = useRef<HTMLDivElement>(null);
  const arText = useRef<HTMLParagraphElement>(null);
  const trBox = useRef<HTMLDivElement>(null);
  const trText = useRef<HTMLParagraphElement>(null);

  const fitAll = useCallback(() => {
    fit(arText.current, arBox.current, AR_MAX, AR_MIN, 1.85);
    fit(trText.current, trBox.current, TR_MAX, TR_MIN, 1.3);
  }, []);

  useLayoutEffect(() => {
    if (!verse) return;
    fitAll();
    // ulangi setelah font selesai dimuat (ukuran huruf bisa berubah)
    document.fonts?.ready.then(fitAll);
  }, [verse, note, fitAll]);

  if (!verse) return <div ref={ref} />;
  const date = new Date().toLocaleDateString('id-ID', { day: '2-digit', month: '2-digit' }).replace('/', '.');

  return (
    <div
      ref={ref}
      data-fit={verse.verse_key}
      style={{
        width: 360, height: 640, boxSizing: 'border-box', padding: '40px 28px 30px',
        display: 'flex', flexDirection: 'column', color: '#1F1B16', fontFamily: "'Figtree Variable', sans-serif",
        backgroundColor: '#F4EFE6',
        backgroundImage: 'radial-gradient(rgba(80,60,30,0.07) 1px, transparent 1px)', backgroundSize: '5px 5px',
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', flexShrink: 0 }}>
        <span style={{ fontFamily: "'Caveat Variable', cursive", fontSize: 24, color: '#2D6A4F' }}>ayat buatku hari ini</span>
        <span style={{ fontSize: 12, fontWeight: 700, color: '#5E574C' }}>{date}</span>
      </div>
      <div style={{ marginTop: 10, height: 2, background: '#1F1B16', flexShrink: 0 }} />

      {/* Arab: maksimal ~28% tinggi area isi */}
      <div ref={arBox} style={{ marginTop: 18, flex: '0 1 auto', maxHeight: note ? 130 : 160, overflow: 'hidden' }}>
        <p ref={arText} lang="ar" dir="rtl" style={{ margin: 0, fontFamily: "'Amiri', serif", lineHeight: 1.85, textAlign: 'right' }}>
          {verse.text_uthmani}
        </p>
      </div>

      {/* Terjemahan: mengisi sisa ruang, font menyesuaikan */}
      <div ref={trBox} style={{ marginTop: 12, flex: '1 1 0', minHeight: 0, overflow: 'hidden' }}>
        <p ref={trText} style={{ margin: 0, fontFamily: "'Fraunces Variable', serif", lineHeight: 1.3, letterSpacing: -0.2 }}>
          “{verse.translation}”
        </p>
      </div>

      <p style={{ margin: '10px 0 0', fontSize: 13, fontWeight: 700, color: '#2D6A4F', flexShrink: 0 }}>QS. {verse.chapterName} {verse.verse_key}</p>

      {note && (
        <div style={{ marginTop: 16, padding: '10px 14px', background: '#FFFDF8', border: '1px solid #E2D9C8', borderRadius: 4, transform: 'rotate(-1.5deg)', boxShadow: '2px 3px 0 #E2D9C8', flexShrink: 0 }}>
          <span style={{ fontSize: 11, fontWeight: 700, letterSpacing: 0.4, color: '#5E574C' }}>CATATANKU</span>
          <p style={{ margin: '2px 0 0', fontFamily: "'Caveat Variable', cursive", fontSize: 20, lineHeight: 1.15, display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>{note}</p>
        </div>
      )}

      <div style={{ marginTop: 16, display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexShrink: 0 }}>
        <span style={{ fontSize: 13, lineHeight: 1.35, color: '#5E574C' }}>kamu dapat ayat apa?<br />coba juga</span>
        <span style={{ padding: '9px 12px', border: '2px solid #1F1B16', borderRadius: 8, background: '#FFFDF8', boxShadow: '3px 3px 0 #1F1B16', fontSize: 14, fontWeight: 700 }}>ayatpilihan.com</span>
      </div>
    </div>
  );
});

QuoteCard.displayName = 'QuoteCard';
export default QuoteCard;
