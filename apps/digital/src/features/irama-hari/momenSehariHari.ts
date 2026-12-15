// =============================================================
// Momen sehari-hari — saran kegiatan untuk tombol "+ Tambah" di papan Kelola.
// Sumber: apendiks The Montessori Child (Davies & Uzodike), dipetakan ke
// Irama Keseharian › Momen sehari-hari (Claude Doc "Apendiks The Montessori Child
// 3-6 tahun untuk Rekah"). Saat ini hanya untuk usia 3–6 tahun; usia lain menyusul.
// Tidak perlu sesi khusus: cukup ditempelkan pada kegiatan
// yang memang terjadi. Copy DRAFT — menunggu tinjauan Psikolog Fitri.
// =============================================================
import type { Waktu } from './dayPlanData';
import type { NilaiAkar } from '../akar-keluarga/content';

/** Satu hal yang bisa dilakukan; masuk ke papan sebagai Kebiasaan Baik ("Menanam: nilai"). */
export interface IdeMomen { t: string; nilai: NilaiAkar }

export type IkonMomen = 'belanja' | 'jalan' | 'cuci' | 'masak' | 'siram' | 'tangga' | 'pagi' | 'daftar' | 'pulang' | 'malam';

export interface MomenSehariHari {
  id: string;
  /** Nama kegiatan yang masuk ke papan. */
  nama: string;
  /** Satu baris penjelas di kartu pilihan. */
  ringkas: string;
  ikon: IkonMomen;
  /** Waktu yang paling cocok; momen tetap bisa ditambahkan ke waktu lain. */
  waktu: Waktu[];
  /** Rentang usia anak (bulan, inklusif). Isi saat ini hanya untuk 3–6 tahun. */
  usiaMinBulan: number;
  usiaMaxBulan: number;
  /** "Yang bisa dilakukan" — masuk ke papan sebagai Kebiasaan Baik dengan nilai Akar Keluarga.
   *  Pemetaan nilai DRAFT, menunggu persetujuan Raisha & tinjauan Psikolog Fitri. */
  ide: IdeMomen[];
}

export const MOMEN_SEHARI_HARI: MomenSehariHari[] = [
  {
    id: 'belanja', nama: 'Belanja', ringkas: 'Ke pasar, warung, atau supermarket', ikon: 'belanja', waktu: ['pagi', 'siang'], usiaMinBulan: 36, usiaMaxBulan: 71,
    ide: [
      { t: 'Anak mendorong troli atau membawa keranjang kecil', nilai: 'Tanggung Jawab' },
      { t: 'Mengambil sejumlah barang yang disebut, mis. "ambil 3 apel"', nilai: 'Cinta Ilmu' },
      { t: 'Membayar sambil berhitung uang (anak yang lebih besar)', nilai: 'Kemandirian' },
      { t: 'Menyapa kasir dan mengucapkan terima kasih', nilai: 'Hormat pada Sesama' },
    ],
  },
  {
    id: 'daftar_belanja', nama: 'Menulis daftar belanja', ringkas: 'Sebelum berangkat belanja', ikon: 'daftar', waktu: ['pagi', 'siang', 'malam'], usiaMinBulan: 36, usiaMaxBulan: 71,
    ide: [
      { t: 'Anak mendikte barang yang perlu dibeli', nilai: 'Tanggung Jawab' },
      { t: 'Anak ikut menulis atau menggambar barangnya', nilai: 'Cinta Ilmu' },
      { t: 'Menghitung jumlah barang di daftar bersama', nilai: 'Cinta Ilmu' },
    ],
  },
  {
    id: 'perjalanan', nama: 'Di jalan atau di kendaraan', ringkas: 'Saat berjalan kaki atau naik kendaraan', ikon: 'jalan', waktu: ['pagi', 'siang'], usiaMinBulan: 36, usiaMaxBulan: 71,
    ide: [
      { t: 'Menghitung mobil atau motor yang lewat', nilai: 'Cinta Ilmu' },
      { t: 'Mencari benda dengan warna tertentu', nilai: 'Cinta Ilmu' },
      { t: 'Membaca angka di plang dan nomor rumah', nilai: 'Cinta Ilmu' },
    ],
  },
  {
    id: 'mencuci', nama: 'Mencuci dan menjemur baju', ringkas: 'Hari mencuci pakaian', ikon: 'cuci', waktu: ['pagi', 'siang'], usiaMinBulan: 36, usiaMaxBulan: 71,
    ide: [
      { t: 'Memilah pakaian menurut warna atau jenis kain', nilai: 'Tanggung Jawab' },
      { t: 'Memasangkan kaus kaki', nilai: 'Kemandirian' },
      { t: 'Menjepit jemuran dengan jepitan', nilai: 'Tanggung Jawab' },
      { t: 'Melipat serbet atau baju kecil', nilai: 'Kemandirian' },
    ],
  },
  {
    id: 'memasak', nama: 'Memasak bersama', ringkas: 'Menyiapkan makanan keluarga', ikon: 'masak', waktu: ['pagi', 'siang', 'malam'], usiaMinBulan: 36, usiaMaxBulan: 71,
    ide: [
      { t: 'Membilas sayur dan buah', nilai: 'Kemandirian' },
      { t: 'Menakar bahan dengan sendok atau cangkir takar', nilai: 'Sabar' },
      { t: 'Mencicipi dan menamai rasa: manis, asin, asam', nilai: 'Syukur' },
      { t: 'Menyebut nama bahan dan cara memasaknya', nilai: 'Cinta Ilmu' },
    ],
  },
  {
    id: 'menyiram', nama: 'Menyiram tanaman', ringkas: 'Merawat tanaman di rumah', ikon: 'siram', waktu: ['pagi', 'siang'], usiaMinBulan: 36, usiaMaxBulan: 71,
    ide: [
      { t: 'Memperkirakan berapa air untuk tiap pot', nilai: 'Cinta Ilmu' },
      { t: 'Mengelap daun dengan lap lembap', nilai: 'Kasih Sayang' },
      { t: 'Memotong daun yang kering', nilai: 'Tanggung Jawab' },
    ],
  },
  {
    id: 'tangga', nama: 'Naik turun tangga', ringkas: 'Di rumah, di gedung, atau di taman', ikon: 'tangga', waktu: ['pagi', 'siang', 'malam'], usiaMinBulan: 36, usiaMaxBulan: 71,
    ide: [
      { t: 'Menghitung anak tangga sambil naik', nilai: 'Cinta Ilmu' },
      { t: 'Menghitung mundur saat turun', nilai: 'Cinta Ilmu' },
    ],
  },
  {
    id: 'awal_hari', nama: 'Memulai hari', ringkas: 'Setelah bangun dan sarapan', ikon: 'pagi', waktu: ['pagi'], usiaMinBulan: 36, usiaMaxBulan: 71,
    ide: [
      { t: 'Mencoret tanggal hari ini di kalender', nilai: 'Tanggung Jawab' },
      { t: 'Melihat cuaca dan menyebutnya bersama', nilai: 'Syukur' },
      { t: 'Mengobrol tentang rencana hari ini', nilai: 'Kasih Sayang' },
    ],
  },
  {
    id: 'pulang', nama: 'Tiba di rumah', ringkas: 'Pulang dari luar rumah', ikon: 'pulang', waktu: ['siang', 'malam'], usiaMinBulan: 36, usiaMaxBulan: 71,
    ide: [
      { t: 'Membersihkan tanah dari sepatu, lalu menyimpannya', nilai: 'Tanggung Jawab' },
      { t: 'Menggantung jaket atau tas di tempatnya', nilai: 'Kemandirian' },
      { t: 'Mencuci tangan dengan langkah lengkap', nilai: 'Kemandirian' },
    ],
  },
  {
    id: 'bersiap_besok', nama: 'Bersiap untuk besok', ringkas: 'Malam sebelum tidur', ikon: 'malam', waktu: ['malam'], usiaMinBulan: 36, usiaMaxBulan: 71,
    ide: [
      { t: 'Menyiapkan baju untuk besok', nilai: 'Kemandirian' },
      { t: 'Menyiapkan botol minum dan bekal', nilai: 'Tanggung Jawab' },
      { t: 'Mengecek daftar bawaan bergambar', nilai: 'Tanggung Jawab' },
    ],
  },
];

/** Momen yang sesuai usia anak; usia belum diketahui → tidak ada saran (isi sendiri tetap bisa). */
export function momenSesuaiUsia(usiaBulan: number | null): MomenSehariHari[] {
  if (usiaBulan === null) return [];
  return MOMEN_SEHARI_HARI.filter(m => usiaBulan >= m.usiaMinBulan && usiaBulan <= m.usiaMaxBulan);
}

/** Momen yang cocok dengan waktu ini didahulukan; sisanya tetap ditawarkan. Hanya yang sesuai usia. */
export function momenUntukWaktu(waktu: Waktu, usiaBulan: number | null): { cocok: MomenSehariHari[]; lain: MomenSehariHari[] } {
  const usia = momenSesuaiUsia(usiaBulan);
  return {
    cocok: usia.filter(m => m.waktu.includes(waktu)),
    lain: usia.filter(m => !m.waktu.includes(waktu)),
  };
}
