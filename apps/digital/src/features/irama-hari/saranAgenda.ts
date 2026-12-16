// =============================================================
// Saran agenda — Irama Keseharian › Rencana dan agenda.
// Sumber: apendiks kegiatan The Montessori Child (Davies & Uzodike), dipetakan di Claude Doc
// "Apendiks The Montessori Child 3-6 tahun untuk Rekah". Saat ini hanya untuk usia 3–6 tahun;
// usia lain menyusul. Memilih saran mengisi formulir Tambah agenda (tanggal tetap dipilih
// caregiver). Copy DRAFT — menunggu tinjauan Psikolog Fitri.
// =============================================================
import type { JenisPeristiwa, SlotHari } from './kehidupanData';

export interface SaranAgenda {
  id: string;
  /** Nama agenda yang masuk ke formulir. */
  judul: string;
  /** Satu baris penjelas di kartu saran. */
  ringkas: string;
  jenis: JenisPeristiwa;
  slot: SlotHari;
  usiaMinBulan: number;
  usiaMaxBulan: number;
}

export const SARAN_AGENDA: SaranAgenda[] = [
  { id: 'taman', judul: 'Main di taman atau lapangan', ringkas: 'Idealnya sering, minimal sekali sepekan', jenis: 'keluarga', slot: 'pagi', usiaMinBulan: 36, usiaMaxBulan: 71 },
  { id: 'perpustakaan', judul: 'Ke perpustakaan atau toko buku', ringkas: 'Memilih buku bersama', jenis: 'keluarga', slot: 'siang', usiaMinBulan: 36, usiaMaxBulan: 71 },
  { id: 'hewan', judul: 'Ke akuarium atau tempat melihat hewan', ringkas: 'Mengamati hewan dari dekat', jenis: 'keluarga', slot: 'pagi', usiaMinBulan: 36, usiaMaxBulan: 71 },
  { id: 'galeri', judul: 'Ke pasar kriya, galeri, atau konser keluarga', ringkas: 'Mengenal karya dan musik', jenis: 'keluarga', slot: 'siang', usiaMinBulan: 36, usiaMaxBulan: 71 },
  { id: 'alam', judul: 'Jalan-jalan di alam', ringkas: 'Mendengarkan bunyi, berburu harta karun, mengamati burung', jenis: 'keluarga', slot: 'pagi', usiaMinBulan: 36, usiaMaxBulan: 71 },
  { id: 'menanam', judul: 'Menanam bersama', ringkas: 'Biji atau stek dari sisa dapur, lalu diamati tiap pekan', jenis: 'ritme', slot: 'pagi', usiaMinBulan: 36, usiaMaxBulan: 71 },
  // Phase 45: rapat keluarga (The Montessori Child — "Meletakkan fondasi yang kuat").
  { id: 'rapat_keluarga', judul: 'Rapat keluarga', ringkas: 'Singkat dan santai: bahas kesepakatan dan rencana pekan depan, lalu tutup dengan hal yang menyenangkan', jenis: 'keluarga', slot: 'malam', usiaMinBulan: 36, usiaMaxBulan: 71 },
  // Phase 47b: ritual keluarga (The Montessori Child — "Memupuk kedekatan").
  { id: 'tamasya', judul: 'Tamasya keluarga', ringkas: 'Sekali sepekan ke tempat yang disukai bersama, bergantian memilih tujuannya', jenis: 'keluarga', slot: 'pagi', usiaMinBulan: 36, usiaMaxBulan: 71 },
  { id: 'daftar_favorit', judul: 'Menyusun daftar kegiatan favorit keluarga', ringkas: 'Tulis atau gambar bersama, lalu pilih satu untuk dilakukan pekan ini', jenis: 'keluarga', slot: 'malam', usiaMinBulan: 36, usiaMaxBulan: 71 },
  { id: 'keluarga_besar', judul: 'Telepon atau video call dengan keluarga besar', ringkas: 'Anak bercerita kepada kakek, nenek, atau saudara', jenis: 'keluarga', slot: 'malam', usiaMinBulan: 36, usiaMaxBulan: 71 },
];

/** Saran yang sesuai usia anak; usia belum diketahui → tidak ada saran. */
export function saranAgendaUntuk(usiaBulan: number | null): SaranAgenda[] {
  if (usiaBulan === null) return [];
  return SARAN_AGENDA.filter(s => usiaBulan >= s.usiaMinBulan && usiaBulan <= s.usiaMaxBulan);
}
