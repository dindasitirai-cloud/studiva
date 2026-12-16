// Beranda — "Ajakan minggu ini" (Phase 46). Satu ajakan kedekatan per minggu, sesuai usia anak
// dan (bila ada) nilai fokus keluarga. Membuka panduan Bantu "Lebih dekat dengan anak".
// Sumber: Davies & Uzodike (2024), The Montessori Child — "Memupuk kedekatan". Copy DRAF untuk Fitri.
import React, { useMemo, useState } from 'react';
import { Check } from 'lucide-react';
import type { NilaiAkar } from '../akar-keluarga/content';
import { kelompokDariUsia } from '../../lib/kelompokUsia';
import { tambahPanduanKePapan } from '../irama-hari/dayPlanData';
import type { Waktu } from '../irama-hari/dayPlanData';

interface Ajakan { id: string; judul: string; detail: string; kelompok: string[]; slot: Waktu; nilai: NilaiAkar[]; /** Phase 48: 'amati' → tombol kedua membuka Amati 5 menit di Jurnal. */ jenis?: 'amati' }

const BAYI = ['b03', 'b36', 'b69', 'b912'];
const BATITA = ['t1218', 't1824', 'u23'];
const PRASEKOLAH = ['u34', 'u45', 'u56'];

/** {nama} diganti nama panggilan anak. */
export const AJAKAN: Ajakan[] = [
  { id: 'aj-lagu', judul: 'Lagu yang sama setiap menjelang tidur', detail: 'Rutinitas kecil ini menenangkan dan mendekatkan.', kelompok: BAYI, slot: 'malam', nilai: ['Kasih Sayang'] },
  { id: 'aj-mandi', judul: 'Ajak {nama} bicara saat mandi', detail: 'Ceritakan apa yang kamu lakukan, lalu tunggu ia membalas dengan celoteh.', kelompok: BAYI, slot: 'pagi', nilai: ['Kasih Sayang', 'Cinta Ilmu'] },
  { id: 'aj-amati-bayi', judul: 'Amati {nama} 5 menit', detail: 'Perhatikan apa yang paling lama ia tatap atau pegang, tanpa menilai.', kelompok: BAYI, slot: 'siang', nilai: ['Cinta Ilmu'], jenis: 'amati' },
  { id: 'aj-tatap', judul: 'Gawai disimpan saat menyusui', detail: 'Pakai waktu ini untuk saling menatap.', kelompok: BAYI, slot: 'siang', nilai: ['Kasih Sayang'] },
  { id: 'aj-ikuti', judul: 'Ikuti permainan {nama} 10 menit', detail: 'Duduk di lantai dan biarkan ia yang memimpin.', kelompok: BATITA, slot: 'siang', nilai: ['Kasih Sayang', 'Sabar'] },
  { id: 'aj-menari', judul: 'Menari bersama', detail: 'Nyalakan lagu kesukaannya dan menari beberapa menit.', kelompok: BATITA, slot: 'siang', nilai: ['Kasih Sayang'] },
  { id: 'aj-makan', judul: 'Makan bersama tanpa gawai', detail: 'Ngobrol ringan tentang rasa dan warna makanannya.', kelompok: BATITA, slot: 'malam', nilai: ['Kasih Sayang', 'Syukur'] },
  { id: 'aj-amati-batita', judul: 'Amati {nama} 5 menit', detail: 'Saat ia bermain sendiri, catat apa yang ia ulangi berkali-kali.', kelompok: BATITA, slot: 'siang', nilai: ['Cinta Ilmu', 'Sabar'], jenis: 'amati' },
  { id: 'aj-masak', judul: 'Ajak {nama} ikut memasak', detail: 'Beri tugas kecil: mencuci sayur atau mengaduk.', kelompok: BATITA, slot: 'siang', nilai: ['Tanggung Jawab', 'Kemandirian'] },
  { id: 'aj-berduaan', judul: '10 menit berduaan dengan {nama}', detail: 'Ia yang memilih kegiatannya. Dengarkan ceritanya sampai selesai.', kelompok: PRASEKOLAH, slot: 'siang', nilai: ['Kasih Sayang', 'Sabar'] },
  { id: 'aj-perjalanan', judul: 'Ngobrol di perjalanan', detail: 'Tanyakan hal paling lucu yang ia lihat hari ini.', kelompok: PRASEKOLAH, slot: 'pagi', nilai: ['Kasih Sayang'] },
  { id: 'aj-ritual', judul: 'Ritual kecil di akhir pekan', detail: 'Misalnya sarapan istimewa setiap Minggu pagi.', kelompok: PRASEKOLAH, slot: 'pagi', nilai: ['Kasih Sayang', 'Syukur'] },
  { id: 'aj-kelakar', judul: 'Berkelakar bersama', detail: 'Buat tebak-tebakan atau cerita lucu menjelang tidur.', kelompok: PRASEKOLAH, slot: 'malam', nilai: ['Kasih Sayang'] },
  { id: 'aj-amati-pra', judul: 'Amati {nama} 5 menit', detail: 'Lihat kegiatan apa yang membuatnya tekun, dan apa yang membuatnya berhenti.', kelompok: PRASEKOLAH, slot: 'siang', nilai: ['Cinta Ilmu', 'Sabar'], jenis: 'amati' },
  { id: 'aj-minat', judul: 'Tanyakan kesukaan {nama}', detail: 'Minta ia menjelaskan mainan atau gambar favoritnya.', kelompok: PRASEKOLAH, slot: 'siang', nilai: ['Cinta Ilmu', 'Kasih Sayang'] },
];

const LABEL_SLOT: Record<Waktu, string> = { pagi: 'Pagi', siang: 'Siang', malam: 'Malam' };

/** Nomor minggu sejak 5 Jan 1970 (Senin), agar ajakan berganti tiap Senin. */
function nomorMinggu(d: Date): number {
  const hari = Math.floor((Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) - Date.UTC(1970, 0, 5)) / 86400000);
  return Math.floor(hari / 7);
}

export function ajakanMingguIni(usiaBulan: number | null, nilaiFokus: readonly NilaiAkar[], hari = new Date()): Ajakan | null {
  if (usiaBulan === null) return null;
  const id = kelompokDariUsia(Math.min(Math.max(0, usiaBulan), 71)).id;
  const cocok = AJAKAN.filter(a => a.kelompok.includes(id));
  if (cocok.length === 0) return null;
  const fokus = cocok.filter(a => a.nilai.some(n => nilaiFokus.includes(n)));
  const kolam = fokus.length ? fokus : cocok;
  return kolam[nomorMinggu(hari) % kolam.length];
}

export default function AjakanMingguIni({ idAnak, nama, usiaBulan, nilaiFokus, tanggal, onLihatPanduan, onAmati }: {
  idAnak: string; nama: string; usiaBulan: number | null; nilaiFokus: readonly NilaiAkar[]; tanggal: string; onLihatPanduan: () => void; onAmati?: () => void;
}) {
  const ajakan = useMemo(() => ajakanMingguIni(usiaBulan, nilaiFokus), [usiaBulan, nilaiFokus]);
  const [masuk, setMasuk] = useState(false);
  if (!ajakan) return null;
  const judul = ajakan.judul.replace('{nama}', nama);
  return (
    <section aria-labelledby="judul-ajakan-minggu" className="rounded-[24px] p-[18px]" style={{ background: 'linear-gradient(150deg,#FDE3EF,#FBEAF4 55%,#FFF1DC)', border: '2px solid #FBDDEC' }}>
      <p className="font-nunito text-[11px] font-extrabold uppercase" style={{ letterSpacing: '1.2px', color: '#9E3A6E' }}>Ajakan minggu ini · {ajakan.jenis === 'amati' ? 'Lebih memahami' : 'Lebih dekat'}</p>
      <h2 id="judul-ajakan-minggu" className="mt-1.5 font-fredoka text-[20px] font-semibold leading-tight" style={{ color: '#6E3B57' }}>{judul}</h2>
      <p className="mt-1.5 font-nunito text-[13.5px] font-semibold leading-snug" style={{ color: '#7A4A64' }}>{ajakan.detail}</p>
      <div className="mt-3 flex flex-wrap items-center gap-2">
        {masuk ? (
          <span role="status" className="inline-flex min-h-[44px] items-center gap-1.5 font-nunito text-[13.5px] font-extrabold" style={{ color: '#2F6B4A' }}>
            <Check className="h-4 w-4" aria-hidden /> Sudah masuk ke {LABEL_SLOT[ajakan.slot]} hari ini
          </span>
        ) : (
          <button type="button" onClick={() => { tambahPanduanKePapan(idAnak, tanggal, { slot: ajakan.slot, nm: judul, langkah: [ajakan.detail], label: 'Ajakan minggu ini' }); setMasuk(true); }}
            className="min-h-[44px] rounded-full px-[18px] font-nunito text-[13.5px] font-extrabold text-white" style={{ background: '#E0418F' }}>
            Masukkan ke {LABEL_SLOT[ajakan.slot]}
          </button>
        )}
        <button type="button" onClick={ajakan.jenis === 'amati' && onAmati ? onAmati : onLihatPanduan} className="min-h-[44px] rounded-full border-[1.5px] bg-white px-4 font-nunito text-[13.5px] font-extrabold" style={{ borderColor: '#E7A9C7', color: '#9E3A6E' }}>
          {ajakan.jenis === 'amati' && onAmati ? 'Mulai amati' : 'Lihat panduan'}
        </button>
      </div>
    </section>
  );
}
