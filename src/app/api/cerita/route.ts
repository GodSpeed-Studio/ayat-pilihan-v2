import { NextResponse } from 'next/server';

/**
 * Menerima cerita pengguna lalu meneruskannya ke webhook (mis. Google Apps Script
 * yang menulis ke Google Sheet). Atur CERITA_WEBHOOK_URL di Vercel.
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
    waktu: new Date().toISOString(),
    cerita,
    bagian: str(body.bagian, 300),
    ayat: str(body.verseKey, 10),
    perasaan: str(body.mood, 30),
    anonim: body.anonim !== false,
    bolehDibagikanIG: body.bolehIG === true,
  };

  try {
    const res = await fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) });
    if (!res.ok) throw new Error(String(res.status));
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ ok: false }, { status: 502 });
  }
}
