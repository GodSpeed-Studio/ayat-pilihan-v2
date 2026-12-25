// Lokasi File: src/app/kontak/page.tsx

import Link from 'next/link';

export default function KontakPage() {
  // Link Google Form Anda
  const googleFormLink = "https://docs.google.com/forms/d/e/1FAIpQLSfR8Hn17hmkuS1FO8MGDan33exuQz1aGCOPcMtOs4csip8JHg/viewform";

  return (
    <main className="flex flex-col pt-4">
      <div className="card-note w-full p-6 text-center">

        <h1 className="font-serif text-[32px] font-medium leading-tight tracking-[-0.5px] mb-4">
          Hubungi Kami
        </h1>

        <div className="prose max-w-none text-[#3d372f] prose-headings:font-serif prose-headings:font-medium prose-strong:text-[#1F1B16] mx-auto">
          <p>
            Punya saran, masukan, laporan bug, atau ingin berbagi "Kisah Pengguna"? Kami akan sangat senang mendengarnya. Masukan dari Anda sangat berharga untuk pengembangan "Ayat Pilihan" ke depannya.
          </p>
          <p>
            Silakan isi formulir di bawah ini untuk menghubungi kami.
          </p>
        </div>

        <div className="mt-8">
          <a 
            href={googleFormLink} 
            target="_blank" 
            rel="noopener noreferrer" 
            className="btn btn-ink"
          >
            Buka Formulir Kontak
          </a>
        </div>

        <div className="text-center mt-10">
          <Link href="/" className="btn btn-paper">
            Kembali ke Halaman Utama
          </Link>
        </div>

      </div>
    </main>
  );
}