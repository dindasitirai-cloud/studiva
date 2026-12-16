// Kelola › Rumah — "Kesepakatan di rumah" (Phase 45). DRAF, menunggu tinjauan Psikolog Fitri.
// Ditulis ulang dari Davies & Uzodike (2024), The Montessori Child — "Membuat kesepakatan untuk di rumah".
// Disimpan di Peta keluarga (kunci r_ → sama untuk semua anak): id pilihan, atau kesepakatan
// buatan sendiri dengan awalan "k:" ("k:<judul>::<artinya>").

export interface KesepakatanRumah {
  id: string;
  judul: string;
  /** Contoh perilaku yang jelas, tampil sebagai "Artinya: …". */
  artinya: string;
}

export const KUNCI_KESEPAKATAN = 'r_kesepakatan';
export const MAKS_KESEPAKATAN = 5;
/** Mulai usia ini anak diajak ikut menyusun kesepakatan. */
export const USIA_IKUT_MENYUSUN = 36;
export const SUMBER_KESEPAKATAN = 'Davies & Uzodike (2024), The Montessori Child';

export const PILIHAN_KESEPAKATAN: KesepakatanRumah[] = [
  { id: 'hormat', judul: 'Kita saling menghormati', artinya: 'bicara bergantian, nada lembut, tidak mengolok-olok' },
  { id: 'baik', judul: 'Kita bersikap baik satu sama lain', artinya: 'tidak menyakiti tubuh; beda pendapat diselesaikan dengan bicara' },
  { id: 'izin', judul: 'Kita minta izin sebelum menyentuh orang lain', artinya: 'tanya dulu "Boleh peluk?"; kata "stop" berarti berhenti' },
  { id: 'gelut', judul: 'Bergelut hanya kalau semua setuju', artinya: 'siapa pun bilang "stop", permainan berhenti' },
  { id: 'meja', judul: 'Kita makan di meja makan', artinya: 'makan sambil duduk bersama, tidak sambil berkeliling' },
  { id: 'jaga', judul: 'Kita menjaga diri, orang lain, dan rumah', artinya: 'barang dan buku dirawat, tidak dirusak' },
  { id: 'peran', judul: 'Semua ikut berperan di rumah', artinya: 'tiap orang punya tugas kecil sesuai usianya' },
];

const AWALAN_SENDIRI = 'k:';
const PEMISAH = '::';

export function kodeSendiri(judul: string, artinya: string): string {
  return `${AWALAN_SENDIRI}${judul.trim()}${PEMISAH}${artinya.trim()}`;
}

/** Ubah nilai tersimpan menjadi kesepakatan; nilai yang tidak dikenal dilewati. */
export function bacaKesepakatan(nilai: readonly string[] | undefined): KesepakatanRumah[] {
  const out: KesepakatanRumah[] = [];
  for (const v of nilai ?? []) {
    if (v.startsWith(AWALAN_SENDIRI)) {
      const [judul, artinya = ''] = v.slice(AWALAN_SENDIRI.length).split(PEMISAH);
      if (judul?.trim()) out.push({ id: v, judul: judul.trim(), artinya: artinya.trim() });
    } else {
      const p = PILIHAN_KESEPAKATAN.find(x => x.id === v);
      if (p) out.push(p);
    }
  }
  return out;
}
