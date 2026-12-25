import Link from 'next/link';
import type { ReactNode } from 'react';

type IconProps = { size?: number; className?: string };
const stroke = { fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const };

export const IconBack = ({ size = 22 }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 24 24" {...stroke} aria-hidden="true"><path d="M15 18l-6-6 6-6" /></svg>
);
export const IconNext = ({ size = 18 }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 24 24" {...stroke} strokeWidth={2.2} aria-hidden="true"><path d="M9 18l6-6-6-6" /></svg>
);
export const IconPrev = ({ size = 18 }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 24 24" {...stroke} strokeWidth={2.2} aria-hidden="true"><path d="M15 18l-6-6 6-6" /></svg>
);
export const IconBookmark = ({ size = 18 }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 24 24" {...stroke} strokeWidth={1.8} aria-hidden="true"><path d="M6 3h12v18l-6-4-6 4z" /></svg>
);
export const IconPlay = ({ size = 14 }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M6 4v16l14-8z" /></svg>
);
export const IconStop = ({ size = 14 }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="5" y="5" width="14" height="14" rx="2" /></svg>
);
export const IconShare = ({ size = 18 }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 24 24" {...stroke} aria-hidden="true"><path d="M4 12v7a1 1 0 001 1h14a1 1 0 001-1v-7" /><path d="M16 6l-4-4-4 4" /><path d="M12 2v13" /></svg>
);
export const IconHeart = ({ size = 14 }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 21s-7-4.5-9.5-9C.8 8.6 2.6 4.5 6.5 4.5c2.2 0 3.6 1.2 5.5 3.3 1.9-2.1 3.3-3.3 5.5-3.3 3.9 0 5.7 4.1 4 7.5C19 16.5 12 21 12 21z" /></svg>
);
export const IconCheck = () => (
  <svg width="18" height="18" viewBox="0 0 20 20" aria-hidden="true" style={{ flexShrink: 0 }}>
    <rect x="1" y="1" width="18" height="18" rx="3" fill="none" stroke="#1F1B16" strokeWidth="1.5" />
    <path d="M4 10.5l4 4L17 3" fill="none" stroke="#2D6A4F" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);
export const IconBox = () => (
  <span aria-hidden="true" style={{ width: 18, height: 18, border: '1.5px solid #1F1B16', borderRadius: 3, flexShrink: 0, display: 'inline-block' }} />
);

/** Header halaman: tombol kembali (opsional), judul tengah, aksi kanan */
export function TopBar({ back, onBack, center, right }: { back?: string; onBack?: () => void; center?: ReactNode; right?: ReactNode }) {
  const backBtn = back ? (
    <Link href={back} aria-label="Kembali" className="flex h-11 w-11 items-center justify-center"><IconBack /></Link>
  ) : onBack ? (
    <button type="button" onClick={onBack} aria-label="Kembali" className="flex h-11 w-11 items-center justify-center"><IconBack /></button>
  ) : (
    <span className="w-11" />
  );
  return (
    <header className="flex h-12 items-center justify-between">
      {backBtn}
      <div className="text-center">{center}</div>
      <div className="flex min-w-11 justify-end">{right}</div>
    </header>
  );
}

export function Wordmark() {
  return <Link href="/" className="font-serif text-[21px] font-semibold tracking-[-0.3px] no-underline">Ayat Pilihan</Link>;
}
