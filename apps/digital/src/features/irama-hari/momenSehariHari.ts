// =============================================================
// Momen sehari-hari — saran kegiatan untuk tombol "+ Tambah" di papan Kelola.
// Sumber: apendiks The Montessori Child (Davies & Uzodike), dipetakan ke
// Irama Keseharian › Momen sehari-hari (Claude Doc "Apendiks The Montessori Child
// 3-6 tahun untuk Rekah"). Tidak perlu sesi khusus: cukup ditempelkan pada kegiatan
// yang memang terjadi. Copy DRAFT — menunggu tinjauan Psikolog Fitri.
// =============================================================
import type { Waktu } from './dayPlanData';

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
  /** "Yang bisa dilakukan" — menjadi to-do di bawah kegiatan. */
  ide: string[];
}

export const MOMEN_SEHARI_HARI: MomenSehariHari[] = [
  {
    id: 'belanja', nama: 'Belanja', ringkas: 'Ke pasar, warung, atau supermarket', ikon: 'belanja', waktu: ['pagi', 'siang'],
    ide: [
      'Anak mendorong troli atau membawa keranjang kecil',
      'Mengambil sejumlah barang yang disebut, mis. "ambil 3 apel"',
      'Membayar sambil berhitung uang (anak yang lebih besar)',
      'Menyapa kasir dan mengucapkan terima kasih',
    ],
  },
  {
    id: 'daftar_belanja', nama: 'Menulis daftar belanja', ringkas: 'Sebelum berangkat belanja', ikon: 'daftar', waktu: ['pagi', 'siang', 'malam'],
    ide: [
      'Anak mendikte barang yang perlu dibeli',
      'Anak ikut menulis atau menggambar barangnya',
      'Menghitung jumlah barang di daftar bersama',
    ],
  },
  {
    id: 'perjalanan', nama: 'Di jalan atau di kendaraan', ringkas: 'Saat berjalan kaki atau naik kendaraan', ikon: 'jalan', waktu: ['pagi', 'siang'],
    ide: [
      'Menghitung mobil atau motor yang lewat',
      'Mencari benda dengan warna tertentu',
      'Membaca angka di plang dan nomor rumah',
    ],
  },
  {
    id: 'mencuci', nama: 'Mencuci dan menjemur baju', ringkas: 'Hari mencuci pakaian', ikon: 'cuci', waktu: ['pagi', 'siang'],
    ide: [
      'Memilah pakaian menurut warna atau jenis kain',
      'Memasangkan kaus kaki',
      'Menjepit jemuran dengan jepitan',
      'Melipat serbet atau baju kecil',
    ],
  },
  {
    id: 'memasak', nama: 'Memasak bersama', ringkas: 'Menyiapkan makanan keluarga', ikon: 'masak', waktu: ['pagi', 'siang', 'malam'],
    ide: [
      'Membilas sayur dan buah',
      'Menakar bahan dengan sendok atau cangkir takar',
      'Mencicipi dan menamai rasa: manis, asin, asam',
      'Menyebut nama bahan dan cara memasaknya',
    ],
  },
  {
    id: 'menyiram', nama: 'Menyiram tanaman', ringkas: 'Merawat tanaman di rumah', ikon: 'siram', waktu: ['pagi', 'siang'],
    ide: [
      'Memperkirakan berapa air untuk tiap pot',
      'Mengelap daun dengan lap lembap',
      'Memotong daun yang kering',
    ],
  },
  {
    id: 'tangga', nama: 'Naik turun tangga', ringkas: 'Di rumah, di gedung, atau di taman', ikon: 'tangga', waktu: ['pagi', 'siang', 'malam'],
    ide: [
      'Menghitung anak tangga sambil naik',
      'Menghitung mundur saat turun',
    ],
  },
  {
    id: 'awal_hari', nama: 'Memulai hari', ringkas: 'Setelah bangun dan sarapan', ikon: 'pagi', waktu: ['pagi'],
    ide: [
      'Mencoret tanggal hari ini di kalender',
      'Melihat cuaca dan menyebutnya bersama',
      'Mengobrol tentang rencana hari ini',
    ],
  },
  {
    id: 'pulang', nama: 'Tiba di rumah', ringkas: 'Pulang dari luar rumah', ikon: 'pulang', waktu: ['siang', 'malam'],
    ide: [
      'Membersihkan tanah dari sepatu, lalu menyimpannya',
      'Menggantung jaket atau tas di tempatnya',
      'Mencuci tangan dengan langkah lengkap',
    ],
  },
  {
    id: 'bersiap_besok', nama: 'Bersiap untuk besok', ringkas: 'Malam sebelum tidur', ikon: 'malam', waktu: ['malam'],
    ide: [
      'Menyiapkan baju untuk besok',
      'Menyiapkan botol minum dan bekal',
      'Mengecek daftar bawaan bergambar',
    ],
  },
];

/** Momen yang cocok dengan waktu ini didahulukan; sisanya tetap ditawarkan. */
export function momenUntukWaktu(waktu: Waktu): { cocok: MomenSehariHari[]; lain: MomenSehariHari[] } {
  return {
    cocok: MOMEN_SEHARI_HARI.filter(m => m.waktu.includes(waktu)),
    lain: MOMEN_SEHARI_HARI.filter(m => !m.waktu.includes(waktu)),
  };
}
