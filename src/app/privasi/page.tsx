// Lokasi File: src/app/privasi/page.tsx

import Link from 'next/link';

export default function PrivasiPage() {
  return (
    <main className="flex flex-col pt-4">
      <div className="card-note w-full p-6 text-left">
        
        <h1 className="font-serif text-[32px] font-medium leading-tight tracking-[-0.5px] text-center mb-6">
          Kebijakan Privasi
        </h1>

        <div className="prose max-w-none text-[#3d372f] prose-headings:font-serif prose-headings:font-medium prose-strong:text-[#1F1B16]">
          <p>
            Terakhir diperbarui: 25 Desember 2026
          </p>
          <p>
            Kami di "Ayat Pilihan" menghargai privasi Anda. Kebijakan Privasi ini menjelaskan bagaimana kami menangani informasi Anda saat Anda menggunakan layanan kami.
          </p>

          <h2 className="font-bold mt-8 mb-4 text-2xl">Informasi yang Kami Kumpulkan</h2>
          <p>
            "Ayat Pilihan" adalah aplikasi yang sangat sederhana. Kami <strong>tidak</strong> meminta informasi identitas pribadi apa pun dari Anda, seperti nama, alamat email, atau nomor telepon.
          </p>
          <ul className="list-disc list-inside space-y-2">
            <li><strong>Data Analitik Anonim:</strong> Kami menggunakan Google Analytics untuk mengumpulkan data anonim tentang penggunaan website, seperti jumlah pengunjung, halaman yang dilihat, dan asal negara. Data ini tidak dapat digunakan untuk mengidentifikasi Anda secara pribadi dan hanya digunakan untuk meningkatkan layanan kami.</li>
            <li><strong>Penyimpanan Lokal (localStorage):</strong> Jurnal ayatmu, catatan renungan, dan jumlah ayat yang dibuka hari ini disimpan hanya di browser perangkatmu. Data ini tidak dikirim ke server kami dan hilang bila kamu menghapus data browser.</li>
            <li><strong>Tulisan di halaman awal:</strong> Apa yang kamu tulis di kolom &quot;Ceritain sedikit&quot; tidak disimpan dan tidak dikirim ke mana pun, kecuali kamu sendiri memilih mengirimnya sebagai cerita.</li>
            <li><strong>Cerita yang kamu kirim:</strong> Bila kamu menekan &quot;Kirim ceritaku&quot;, cerita itu, ayat terkait, dan pilihan izinmu (anonim / boleh dibagikan) dikirim ke kami. Cerita hanya kami bagikan di Instagram @ayatpilihan.id bila kamu mencentang izinnya, dan nama, nomor, serta detail pribadi kami hapus terlebih dahulu.</li>
          </ul>

          <h2 className="font-bold mt-8 mb-4 text-2xl">Penggunaan Data</h2>
          <p>
            Karena kami tidak mengumpulkan data pribadi, kami tidak menggunakan atau membagikan informasi pribadi Anda kepada pihak ketiga mana pun.
          </p>
          
          <h2 className="font-bold mt-8 mb-4 text-2xl">Menghubungi Kami</h2>
          <p>
            Jika Anda memiliki pertanyaan tentang Kebijakan Privasi ini, Anda dapat menghubungi kami melalui formulir kontak yang tersedia di halaman utama.
          </p>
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