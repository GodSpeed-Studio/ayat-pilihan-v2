import type { Metadata } from "next";
import "@fontsource-variable/fraunces/opsz.css";
import "@fontsource-variable/fraunces/opsz-italic.css";
import "@fontsource-variable/figtree";
import "@fontsource-variable/caveat";
import "@fontsource/amiri/arabic-400.css";
import "@fontsource/amiri/arabic-700.css";
import "./globals.css";
import { Toaster } from 'react-hot-toast';
import Analytics from "./Analytics";

export const metadata: Metadata = {
  title: "Ayat Pilihan",
  description: "Tanyakan pada hatimu, berdoa, lalu buka satu ayat Al-Qur'an untuk direnungkan.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body className="min-h-screen">
        <Toaster
          position="top-center"
          toastOptions={{
            style: { background: '#FFFDF8', color: '#1F1B16', border: '2px solid #1F1B16', borderRadius: 10, fontWeight: 600 },
          }}
        />
        <div className="mx-auto w-full max-w-[480px] px-6 pb-10 pt-4">
          {children}
        </div>
        <Analytics />
      </body>
    </html>
  );
}
