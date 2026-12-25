// Kartu Story 9:16 (360×640, diekspor 3× = 1080×1920)
import React, { forwardRef } from 'react';
import type { Verse } from './types';

interface QuoteCardProps {
  verse: Verse | null;
  note?: string;
}

const arabicSize = (len: number) => (len > 420 ? 15 : len > 260 ? 18 : len > 140 ? 21 : 24);
const transSize = (len: number) => (len > 520 ? 14 : len > 320 ? 16 : len > 180 ? 19 : 23);

const QuoteCard = forwardRef<HTMLDivElement, QuoteCardProps>(({ verse, note }, ref) => {
  if (!verse) return <div ref={ref} />;
  const date = new Date().toLocaleDateString('id-ID', { day: '2-digit', month: '2-digit' }).replace('/', '.');

  return (
    <div
      ref={ref}
      style={{
        width: 360, height: 640, boxSizing: 'border-box', padding: '40px 28px 32px',
        display: 'flex', flexDirection: 'column', color: '#1F1B16', fontFamily: "'Figtree Variable', sans-serif",
        backgroundColor: '#F4EFE6',
        backgroundImage: 'radial-gradient(rgba(80,60,30,0.07) 1px, transparent 1px)', backgroundSize: '5px 5px',
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
        <span style={{ fontFamily: "'Caveat Variable', cursive", fontSize: 24, color: '#2D6A4F' }}>ayat buatku hari ini</span>
        <span style={{ fontSize: 12, fontWeight: 700, color: '#5E574C' }}>{date}</span>
      </div>
      <div style={{ marginTop: 10, height: 2, background: '#1F1B16' }} />

      <p lang="ar" dir="rtl" style={{ margin: '20px 0 0', fontFamily: "'Amiri', serif", fontSize: arabicSize(verse.text_uthmani.length), lineHeight: 1.9, textAlign: 'right', display: '-webkit-box', WebkitLineClamp: 6, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
        {verse.text_uthmani}
      </p>
      <p style={{ margin: '12px 0 0', fontFamily: "'Fraunces Variable', serif", fontSize: transSize(verse.translation.length), lineHeight: 1.32, letterSpacing: -0.2, display: '-webkit-box', WebkitLineClamp: note ? 7 : 9, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
        “{verse.translation}”
      </p>
      <p style={{ margin: '10px 0 0', fontSize: 13, fontWeight: 700, color: '#2D6A4F' }}>QS. {verse.chapterName} {verse.verse_key}</p>

      {note && (
        <div style={{ marginTop: 18, padding: '10px 14px', background: '#FFFDF8', border: '1px solid #E2D9C8', borderRadius: 4, transform: 'rotate(-1.5deg)', boxShadow: '2px 3px 0 #E2D9C8' }}>
          <span style={{ fontSize: 11, fontWeight: 700, letterSpacing: 0.4, color: '#5E574C' }}>CATATANKU</span>
          <p style={{ margin: '2px 0 0', fontFamily: "'Caveat Variable', cursive", fontSize: 21, lineHeight: 1.15 }}>{note.slice(0, 90)}</p>
        </div>
      )}

      <div style={{ marginTop: 'auto', paddingTop: 16, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <span style={{ fontSize: 13, lineHeight: 1.35, color: '#5E574C' }}>kamu dapat ayat apa?<br />coba juga</span>
        <span style={{ padding: '9px 12px', border: '2px solid #1F1B16', borderRadius: 8, background: '#FFFDF8', boxShadow: '3px 3px 0 #1F1B16', fontSize: 14, fontWeight: 700 }}>ayatpilihan.com</span>
      </div>
    </div>
  );
});

QuoteCard.displayName = 'QuoteCard';
export default QuoteCard;
