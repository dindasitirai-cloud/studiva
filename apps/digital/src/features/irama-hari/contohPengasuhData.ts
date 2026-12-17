// Kelola › Caregiver — "Menjadi contoh untuk anak" (Phase 44). DRAF, menunggu tinjauan Psikolog Fitri.
// Kebiasaan orang dewasa yang dicontoh anak; ditulis ulang dari Davies & Uzodike (2024),
// The Montessori Child. Berlaku untuk semua usia. Bisa dijadikan "Cara kita mengasuh"
// atau dimasukkan ke planner sebagai pengingat untuk pengasuh.
import type { NilaiAkar } from '../akar-keluarga/content';

export interface ContohPengasuh {
  id: string;
  judul: string;
  /** Yang dipelajari anak dari contoh ini (tampil sebagai "Anak belajar: …"). */
  dilihatAnak: string;
  nilai: NilaiAkar[];
  /** Kebiasaan Baik anak yang terkait (id katalog) + usia minimal (bulan) agar tautan tampil. */
  kebiasaanAnak?: { id: string; judul: string; usiaMinBulan: number };
}

export const SUMBER_CONTOH = 'Davies & Uzodike (2024), The Montessori Child';

export const MENJADI_CONTOH: ContohPengasuh[] = [
  { id: 'ct-rapi', judul: 'Rapikan barang setelah dipakai', dilihatAnak: 'tiap barang punya tempat', nilai: ['Tanggung Jawab'] },
  { id: 'ct-tetangga', judul: 'Berbuat baik untuk tetangga atau orang yang lebih tua', dilihatAnak: 'peduli lewat tindakan kecil', nilai: ['Empati', 'Berbagi'] },
  { id: 'ct-tubuh', judul: 'Rawat tubuh: bergerak, makan, minum', dilihatAnak: 'tubuh layak dijaga', nilai: ['Tanggung Jawab'] },
  { id: 'ct-istirahat', judul: 'Istirahat saat lelah', dilihatAnak: 'istirahat itu wajar', nilai: ['Kasih Sayang'] },
  { id: 'ct-menyenggol', judul: 'Minta maaf saat menyenggol orang', dilihatAnak: 'memperhatikan orang sekitar', nilai: ['Hormat pada Sesama', 'Kejujuran'] },
  { id: 'ct-beda-pendapat', judul: 'Selesaikan beda pendapat dengan tenang di depan anak', dilihatAnak: 'beda pendapat bisa selesai baik-baik', nilai: ['Sabar', 'Hormat pada Sesama'] },
  { id: 'ct-keliru', judul: 'Akui saat keliru, lalu cari tahu bersama', dilihatAnak: 'salah itu bagian dari belajar', nilai: ['Kejujuran', 'Cinta Ilmu'] },
  { id: 'ct-bicara', judul: 'Bicara pelan, dengarkan sampai selesai', dilihatAnak: 'didengarkan dan mendengarkan', nilai: ['Sabar', 'Hormat pada Sesama'] },
  { id: 'ct-gawai', judul: 'Simpan gawai saat bersama anak', dilihatAnak: 'ia berharga', nilai: ['Kasih Sayang'] },
  { id: 'ct-orang-lain', judul: 'Bicarakan orang lain dengan baik', dilihatAnak: 'menjaga perasaan orang', nilai: ['Empati'] },
  { id: 'ct-terima-kasih', judul: 'Berterima kasih dan terima masukan', dilihatAnak: 'menghargai kebaikan orang', nilai: ['Syukur'] },
  {
    id: 'ct-minta-maaf', judul: 'Minta maaf saat salah', dilihatAnak: 'minta maaf itu memulihkan', nilai: ['Kejujuran'],
    kebiasaanAnak: { id: 'sit-3', judul: 'Minta maaf saat berbuat salah', usiaMinBulan: 24 },
  },
  { id: 'ct-belajar', judul: 'Tunjukkan senang belajar', dilihatAnak: 'belajar itu menyenangkan', nilai: ['Cinta Ilmu'] },
  // Phase 59 — The Montessori Baby bab 8.
  { id: 'ct-jujur-lembut', judul: 'Katakan yang jujur dengan cara yang lembut', dilihatAnak: 'kejujuran bisa disampaikan dengan baik', nilai: ['Kejujuran'] },
  { id: 'ct-rawat-diri', judul: 'Rawat dirimu, lalu ceritakan: "Ibu istirahat sebentar supaya segar lagi."', dilihatAnak: 'merawat diri itu wajar', nilai: ['Kasih Sayang'] },
  // Phase 60 — The Montessori Baby bab 9.
  { id: 'ct-dengar-pengasuh', judul: 'Dengarkan cara pengasuh lain sebelum mengoreksi', dilihatAnak: 'setiap orang punya cara, dan perbedaan bisa dihargai', nilai: ['Hormat pada Sesama'] },
];
