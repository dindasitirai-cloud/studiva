// REVIEW: copy menunggu approval Psikolog Fitri Effendy.
// Onboarding (Phase 38) — "Yang paling ingin dibantu sekarang": tujuh manfaat Rekah, boleh lebih
// dari satu. Jawaban disimpan per anak di perangkat (ikut tersimpan di akun lewat simpananKelola)
// dan dipakai Beranda untuk mengenalkan fitur yang sesuai.

export type IdButuh = 'main' | 'wawasan' | 'kebiasaan' | 'planner' | 'jurnal' | 'ibu' | 'bimbingan';

export interface OpsiButuh {
  id: IdButuh;
  /** Manfaat, seperti yang ditanyakan di onboarding. */
  label: string;
  sub: string;
  /** Nama fitur dan letaknya, untuk perkenalan di Beranda. */
  fitur: string;
  kalimat: string;
  to: string;
  warna: string;
}

const T2 = '/dashboard/tier2';

export const OPSI_BUTUH: OpsiButuh[] = [
  { id: 'main', label: 'Bermain bersama', sub: 'Ide main singkat sesuai usianya', fitur: 'Ajak Main, ada di Bekal', kalimat: 'Kegiatan kecil yang bisa dilakukan bersama, tersaring usia.', to: `${T2}/bekal?tab=ajak-main`, warna: '#F06BA8' },
  { id: 'wawasan', label: 'Wawasan tumbuh kembang anak', sub: 'Bacaan pendek tentang tahap si kecil', fitur: 'Wawasan Tumbuh, ada di Bekal', kalimat: 'Rak buku pendek untuk memahami tahap perkembangannya.', to: `${T2}/bekal?tab=wawasan-tumbuh`, warna: '#8B6FD6' },
  { id: 'kebiasaan', label: 'Menumbuhkan kebiasaan baik', sub: 'Kebiasaan kecil dari nilai keluargamu', fitur: 'Kebiasaan Baik, ada di Bekal', kalimat: 'Nilai yang kamu tanam muncul sebagai kebiasaan di Rencana hari ini.', to: `${T2}/bekal?tab=kebiasaan-baik`, warna: '#5F84E6' },
  { id: 'planner', label: 'Planner harian dan mingguan', sub: 'Rencana pagi, siang, dan malam', fitur: 'Rencana hari ini di Beranda, lengkapnya di Kelola', kalimat: 'Pagi, siang, malam, dan hal yang masih perlu diatur.', to: `${T2}/kelola`, warna: '#E0A63A' },
  { id: 'jurnal', label: 'Tracker dan jurnaling', sub: 'Catatan dan foto tumbuhnya', fitur: 'Jurnal', kalimat: 'Satu kalimat atau foto per hari, lalu dirangkum tiap minggu.', to: `${T2}/kelola?tab=jurnal`, warna: '#3FA76B' },
  { id: 'ibu', label: 'Perhatian untuk ibu baru melahirkan', sub: 'Ruang untuk dirimu sendiri', fitur: 'Ruang Teduh', kalimat: 'Tempat berhenti sejenak dan merawat dirimu sendiri.', to: `${T2}/ruang-teduh`, warna: '#C6407F' },
  { id: 'bimbingan', label: 'Bimbingan praktis', sub: 'Langkah saat hari terasa sulit', fitur: 'Bantu', kalimat: 'Pilih topik, dapat langkah yang bisa dicoba hari ini.', to: `${T2}/bantu`, warna: '#8B6FD6' },
];

const ID_SAH = new Set<string>(OPSI_BUTUH.map(o => o.id));
const kunciButuh = (idAnak: string) => `rekah_butuh_${idAnak}`;
const kunciKenalan = (idAnak: string) => `rekah_kenalan_${idAnak}`;

export function bacaButuh(idAnak: string): IdButuh[] {
  try {
    const r = localStorage.getItem(kunciButuh(idAnak));
    const a = r ? (JSON.parse(r) as unknown) : [];
    return Array.isArray(a) ? (a.filter(x => typeof x === 'string' && ID_SAH.has(x)) as IdButuh[]) : [];
  } catch { return []; }
}

export function tulisButuh(idAnak: string, ids: readonly IdButuh[]): void {
  try { localStorage.setItem(kunciButuh(idAnak), JSON.stringify(ids)); } catch { /* penyimpanan lokal tidak tersedia */ }
}

export function kenalanSudahDilihat(idAnak: string): boolean {
  try { return localStorage.getItem(kunciKenalan(idAnak)) !== null; } catch { return true; }
}

export function tandaiKenalanDilihat(idAnak: string): void {
  try { localStorage.setItem(kunciKenalan(idAnak), new Date().toISOString()); } catch { /* abaikan */ }
}
