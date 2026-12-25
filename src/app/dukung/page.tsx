import Link from 'next/link';
import DonasiCard from '../components/DonasiCard';
import { TopBar } from '../components/ui';

export const metadata = { title: 'Dukung Ayat Pilihan' };

export default function DukungPage() {
  return (
    <div className="flex flex-col">
      <TopBar back="/" center={<span className="section-label">Dukung kami</span>} />

      <p className="font-hand mt-5 text-[26px] text-[var(--sage)]">alhamdulillah, kamu sampai sini…</p>
      <h1 className="font-serif mt-0.5 text-[34px] font-medium leading-[1.12] tracking-[-0.6px]">
        Jadi bagian dari <span className="mark italic">perjalanan ini</span>
      </h1>
      <p className="mt-3 text-base leading-[1.6] text-[#4F483E]">
        Kami berharap Ayat Pilihan memberi sedikit ketenangan atau inspirasi untukmu. Proyek ini dibangun untuk berbagi dan akan selalu gratis.
      </p>
      <p className="mt-3 text-base leading-[1.6] text-[#4F483E]">
        Donasi dipakai sepenuhnya untuk biaya server, domain, dan pengembangan fitur baru.
      </p>

      <div className="mt-10">
        <DonasiCard title="Bantu Ayat Pilihan tetap gratis" skippable={false} />
      </div>

      <p className="font-serif mt-8 text-[17px] leading-[1.55]">
        Berapa pun dukunganmu, tidak ada yang terlalu kecil. Semoga Allah membalas kebaikanmu dengan pahala dan keberkahan yang berlipat ganda. Aamiin.
      </p>

      <Link href="/" className="btn btn-paper mt-8">Kembali ke beranda</Link>
    </div>
  );
}
