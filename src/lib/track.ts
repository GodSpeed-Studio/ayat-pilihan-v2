// Kirim event ke Google Analytics 4 (gtag dipasang di Analytics.tsx).
type Params = Record<string, string | number | boolean | undefined>;

export function track(event: string, params: Params = {}) {
  try {
    const w = window as unknown as { gtag?: (...args: unknown[]) => void };
    w.gtag?.('event', event, params);
  } catch {
    /* analytics tidak boleh mengganggu aplikasi */
  }
}
