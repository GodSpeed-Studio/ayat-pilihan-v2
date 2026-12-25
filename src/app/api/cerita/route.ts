import { NextResponse } from 'next/server';

/**
 * Menerima cerita pengguna lalu meneruskannya ke webhook (mis. Google Apps Script
 * yang menulis ke Google Sheet). Atur CERITA_WEBHOOK_URL dan CERITA_WEBHOOK_SECRET di Vercel.
 */
export async function POST(req: Request) {
  const url = process.env.CERITA_WEBHOOK_URL;
  if (!url) return NextResponse.json({ ok: false, error: 'belum dikonfigurasi' }, { status: 503 });

  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 });
  }

  const str = (v: unknown, max: number) => (typeof v === 'string' ? v.trim().slice(0, max) : '');
  const cerita = str(body.cerita, 2000);
  if (!cerita) return NextResponse.json({ ok: false }, { status: 400 });

  const payload = {
    secret: process.env.CERITA_WEBHOOK_SECRET ?? '',
    waktu: new Date().toISOString(),
    cerita,
    bagian: str(body.bagian, 300),
    ayat: `QS ${str(body.verseKey, 10)}`, // awalan "QS" agar Google Sheets tidak membacanya sebagai jam
    perasaan: str(body.mood, 30),
    anonim: body.anonim !== false,
    bolehDibagikanIG: body.bolehIG === true,
  };

  try {
    const res = await fetch(url, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(payload), redirect: 'follow' });
    const text = await res.text();
    if (!res.ok || !text.includes('ok')) throw new Error(String(res.status));
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ ok: false }, { status: 502 });
  }
}
