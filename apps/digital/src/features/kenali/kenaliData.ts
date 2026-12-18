// =============================================================
// kenaliData — "Kenali Rekah" & tur pengguna baru (Phase 65).
//   • Rekah mencatat fitur yang pernah dibuka (`tandaiFitur`, `useTandaiFitur`).
//   • Satu fitur yang belum pernah dibuka disarankan per hari di Rekomendasi › Kenali Rekah,
//     mulai hari ke-3 sejak mulai memakai Rekah; Senin, lonceng merangkum maks. 3 fitur.
//   • × = nanti (7 hari), "Sudah tahu" = tidak disarankan lagi.
//   • Tur singkat 5 bagian untuk pengguna baru, dicatat terpisah untuk HP dan desktop.
// Semua kunci per anak (rekah_fitur_*, rekah_kenali_*, rekah_tur_*) ikut tersimpan di akun
// lewat simpananKelola.
// Copy DRAF — menunggu tinjauan Psikolog Fitri Effendy.
// =============================================================
import { useCallback, useEffect, useMemo, useState } from 'react';
import { KATALOG_FITUR } from './kenaliKatalog';
import type { FiturRekah, KonteksKenali } from './kenaliKatalog';
import { useIdAnakAktifOpsional } from '../../context/AnakContext';
import { localISO } from '../irama-hari/rencanaData';
import type { IdButuh } from '../rekah-onboarding/butuh';

const EVENT = 'rekah-kenali-ubah';
const kDicoba = (id: string) => `rekah_fitur_dicoba_${id}`;
const kStatus = (id: string) => `rekah_kenali_status_${id}`;
const kTur = (id: string) => `rekah_tur_${id}`;

function baca<T>(k: string, c: T): T {
  try { const r = localStorage.getItem(k); return r ? (JSON.parse(r) as T) : c; } catch { return c; }
}
function tulis(k: string, v: unknown) {
  try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* abaikan */ }
  try { window.dispatchEvent(new CustomEvent(EVENT, { detail: k })); } catch { /* abaikan */ }
}
const geser = (iso: string, n: number) => { const d = new Date(`${iso}T12:00:00`); d.setDate(d.getDate() + n); return localISO(d); };
const selisihHari = (a: string, b: string) => Math.round((new Date(`${b}T12:00:00`).getTime() - new Date(`${a}T12:00:00`).getTime()) / 86400000);

// ─── Pencatatan fitur yang dibuka ────────────────────────────────────────────
export function bacaDicoba(idAnak: string): Record<string, string> { return baca<Record<string, string>>(kDicoba(idAnak), {}); }
export function tandaiFitur(idAnak: string | null | undefined, idFitur: string): void {
  if (!idAnak) return;
  const d = bacaDicoba(idAnak);
  if (d[idFitur]) return;
  tulis(kDicoba(idAnak), { ...d, [idFitur]: localISO(new Date()) });
}
/** Tandai fitur sudah dibuka saat komponennya tampil (anak aktif dari AnakContext). */
export function useTandaiFitur(idFitur: string, aktif = true): void {
  const idAnak = useIdAnakAktifOpsional();
  useEffect(() => { if (aktif) tandaiFitur(idAnak, idFitur); }, [idAnak, idFitur, aktif]);
}

/** Bagian & tab yang dibuka lewat alamat → fitur yang dianggap sudah dibuka. */
export function fiturDariAlamat(pathname: string, search: string): string[] {
  const q = new URLSearchParams(search);
  const tab = q.get('tab') ?? '';
  const bagian = q.get('bagian') ?? '';
  if (pathname.endsWith('/bekal')) return [tab === 'wawasan-tumbuh' ? 'wawasan' : tab === 'kebiasaan-baik' ? 'kebiasaan' : 'ajak-main'];
  if (pathname.endsWith('/profil-anak')) return ['profil'];
  if (/\/tier2\/?$/.test(pathname)) return ['rencana-hari-ini'];
  if (pathname.endsWith('/kelola')) {
    if (tab === 'jurnal') return ['jurnal'];
    if (tab === 'keluarga') return ['peta'];
    if (tab === 'inbox' || tab === 'dikelola') return ['planner', 'untuk-dikelola'];
    return bagian ? [] : ['planner'];
  }
  return [];
}

// ─── Status saran: nanti / sudah tahu ────────────────────────────────────────
interface StatusKenali { nanti: Record<string, string>; tahu: string[]; tampil?: { tgl: string; id: string }; senin?: string }
const bacaStatus = (idAnak: string): StatusKenali => ({ nanti: {}, tahu: [], ...baca<Partial<StatusKenali>>(kStatus(idAnak), {}) });

// ─── Tur pengguna baru ───────────────────────────────────────────────────────
export type Tampilan = 'hp' | 'desktop';
export interface StatusTur { baru?: string; hp?: boolean; desktop?: boolean }
export function bacaTur(idAnak: string): StatusTur { return baca<StatusTur>(kTur(idAnak), {}); }
/** Dipanggil wizard akun baru: tur ditunggu, dan "hari ke-n" dihitung dari sini. */
export function mulaiTurBaru(idAnak: string): void { tulis(kTur(idAnak), { baru: localISO(new Date()) }); }
export function selesaiTur(idAnak: string, t: Tampilan): void { tulis(kTur(idAnak), { ...bacaTur(idAnak), [t]: true }); }
/** "Lihat tur lagi" di Profil anak. */
export function ulangTur(idAnak: string): void {
  const s = bacaTur(idAnak);
  tulis(kTur(idAnak), { baru: s.baru ?? localISO(new Date()), hp: false, desktop: false });
}
export function useStatusTur(idAnak: string | null): StatusTur {
  const [v, setV] = useState(0);
  useEffect(() => {
    const h = (e: Event) => { if (idAnak && String((e as CustomEvent).detail).endsWith(idAnak)) setV(x => x + 1); };
    window.addEventListener(EVENT, h);
    return () => window.removeEventListener(EVENT, h);
  }, [idAnak]);
  return useMemo(() => (idAnak ? bacaTur(idAnak) : {}), [idAnak, v]); // eslint-disable-line react-hooks/exhaustive-deps
}

/** Hari ke berapa memakai Rekah (1 = hari wizard). Akun lama tanpa catatan dianggap sudah lama. */
export function hariKePakai(idAnak: string, hariIni = localISO(new Date())): number {
  const baru = bacaTur(idAnak).baru;
  return baru ? selisihHari(baru, hariIni) + 1 : 999;
}

// ─── Pemilihan ───────────────────────────────────────────────────────────────
export interface MasukanKenali {
  katalog: FiturRekah[];
  dicoba: Record<string, string>;
  status: StatusKenali;
  butuh: IdButuh[];
  konteks: KonteksKenali;
  hariKe: number;
  hariIni: string;
}

/** Fitur yang boleh disarankan, berurutan: pilihan butuh → keadaan/usia (utama) → urutan katalog. */
export function urutanKenali(m: MasukanKenali): FiturRekah[] {
  const tersedia = m.katalog.filter(f =>
    !m.dicoba[f.id] && !m.status.tahu.includes(f.id) && !(m.status.nanti[f.id] && m.status.nanti[f.id] > m.hariIni) &&
    (f.minHari ?? 0) <= m.hariKe && (!f.syarat || f.syarat(m.konteks)));
  const skor = (f: FiturRekah) => (f.butuh?.some(b => m.butuh.includes(b)) ? 2 : 0) + (f.utama?.(m.konteks) ? 1 : 0);
  return tersedia.map((f, i) => ({ f, i, s: skor(f) })).sort((a, b) => b.s - a.s || a.i - b.i).map(x => x.f);
}

export function alasanKenali(f: FiturRekah, m: Pick<MasukanKenali, 'butuh' | 'konteks'>, labelButuh: (b: IdButuh) => string): string {
  const b = f.butuh?.find(x => m.butuh.includes(x));
  if (b) return `Karena kamu memilih "${labelButuh(b)}", dan fitur ini belum pernah kamu buka.`;
  if (f.utama?.(m.konteks)) return 'Cocok dengan keadaan dan usia anak saat ini, dan belum pernah kamu buka.';
  return 'Fitur ini belum pernah kamu buka.';
}

export const HARI_MULAI_KENALI = 3;

export interface KenaliRekah {
  /** Saran hari ini (maks. satu), null bila belum waktunya / semua sudah dibuka. */
  hariIni: FiturRekah | null;
  /** Untuk lonceng Senin: maks. 3. */
  mingguan: FiturRekah[];
  alasan: (f: FiturRekah) => string;
  nanti: (id: string) => void;
  tahu: (id: string) => void;
  hariKe: number;
  /** Lonceng: Senin dan belum ditutup minggu ini. */
  seninTampil: boolean;
  tutupSenin: () => void;
}

export function useKenaliRekah(idAnak: string, opsi: { katalog: FiturRekah[]; butuh: IdButuh[]; konteks: KonteksKenali; labelButuh: (b: IdButuh) => string }): KenaliRekah {
  const hariIni = localISO(new Date());
  const [v, setV] = useState(0);
  useEffect(() => {
    const h = (e: Event) => { if (String((e as CustomEvent).detail).endsWith(idAnak)) setV(x => x + 1); };
    window.addEventListener(EVENT, h);
    return () => window.removeEventListener(EVENT, h);
  }, [idAnak]);
  const status = useMemo(() => bacaStatus(idAnak), [idAnak, v]); // eslint-disable-line react-hooks/exhaustive-deps
  const dicoba = useMemo(() => bacaDicoba(idAnak), [idAnak, v]); // eslint-disable-line react-hooks/exhaustive-deps
  const hariKe = hariKePakai(idAnak, hariIni);
  const { katalog, butuh, konteks } = opsi;
  const urut = useMemo(() => urutanKenali({ katalog, dicoba, status, butuh, konteks, hariKe, hariIni }),
    [katalog, dicoba, status, butuh, konteks, hariKe, hariIni]);
  // Satu fitur per hari: yang terpilih pertama kali hari ini tetap sama sampai besok (kecuali dibuka/ditutup).
  const tetap = status.tampil?.tgl === hariIni ? urut.find(f => f.id === status.tampil!.id) : undefined;
  const pilihan = hariKe >= HARI_MULAI_KENALI ? (tetap ?? (status.tampil?.tgl === hariIni ? null : urut[0] ?? null)) : null;
  useEffect(() => {
    if (pilihan && status.tampil?.tgl !== hariIni) tulis(kStatus(idAnak), { ...bacaStatus(idAnak), tampil: { tgl: hariIni, id: pilihan.id } });
  }, [pilihan, status.tampil, idAnak, hariIni]);
  const nanti = useCallback((id: string) => { const s = bacaStatus(idAnak); tulis(kStatus(idAnak), { ...s, nanti: { ...s.nanti, [id]: geser(hariIni, 7) } }); }, [idAnak, hariIni]);
  const tahu = useCallback((id: string) => { const s = bacaStatus(idAnak); tulis(kStatus(idAnak), { ...s, tahu: [...new Set([...s.tahu, id])] }); }, [idAnak]);
  const alasan = useCallback((f: FiturRekah) => alasanKenali(f, { butuh, konteks }, opsi.labelButuh), [butuh, konteks, opsi.labelButuh]);
  const senin = new Date(`${hariIni}T12:00:00`).getDay() === 1;
  const seninTampil = senin && hariKe >= HARI_MULAI_KENALI && urut.length > 0 && status.senin !== hariIni;
  const tutupSenin = useCallback(() => tulis(kStatus(idAnak), { ...bacaStatus(idAnak), senin: hariIni }), [idAnak, hariIni]);
  return { hariIni: pilihan, mingguan: hariKe >= HARI_MULAI_KENALI ? urut.slice(0, 3) : [], alasan, nanti, tahu, hariKe, seninTampil, tutupSenin };
}

/** Katalog + teks admin (Aksi Kondisi · kenali_fitur: judul = penjelasan singkat, detail = langkah per baris). */
export function terapkanKenaliAdmin(rows: readonly { kunci: string; judul: string; detail?: string | null }[]): FiturRekah[] {
  if (!rows.length) return KATALOG_FITUR;
  return KATALOG_FITUR.map(f => {
    const r = rows.find(x => x.kunci === f.id);
    if (!r) return f;
    const langkah = (r.detail ?? '').split('\n').map(s => s.trim()).filter(Boolean);
    return { ...f, ringkas: r.judul.trim() || f.ringkas, langkah: langkah.length ? langkah : f.langkah };
  });
}

export const COPY_KENALI = {
  halaman: { judul: 'Kenali Rekah', sub: 'Satu fitur yang belum kamu coba, dipilih untukmu.' },
  kicker: (grup: string) => `Belum dicoba · ${grup}`,
  langkahChip: (n: number) => `${n} langkah`,
  lihatCaranya: 'Lihat caranya',
  cobaSekarang: 'Coba sekarang',
  sudahTahu: 'Sudah tahu, jangan sarankan lagi',
  nanti: 'Nanti',
  catatan: 'Satu fitur per hari. Fitur yang sudah pernah kamu buka tidak disarankan.',
  tutorial: {
    kicker: (j: string) => `Cara memakai · ${j}`,
    langkahKe: (i: number, n: number) => `Langkah ${i} dari ${n}`,
    lewati: 'Lewati',
    kembali: 'Kembali',
    berikutnya: 'Berikutnya',
    coba: 'Coba sekarang',
  },
  sorot: { kicker: 'Mulai di sini', isi: (j: string) => `Ini ${j}. Ikuti langkahnya dari sini.`, mengerti: 'Mengerti' },
  lonceng: {
    judul: 'Ada yang belum kamu coba',
    waktu: 'Senin · sekali seminggu',
    isi: (n: number) => (n > 1 ? `${n} fitur ini mungkin membantu:` : 'Fitur ini mungkin membantu:'),
  },
  tur: {
    sambutJudul: 'Selamat datang di Rekah',
    sambutIsi: 'Kenalan sebentar dengan 5 bagian utama Rekah. Hanya sekitar satu menit.',
    mulai: 'Mulai tur',
    nanti: 'Nanti saja',
    kicker: (i: number) => `Tur singkat · ${i} dari 5`,
    mulaiDari: 'Mulai dari:',
    lewati: 'Lewati tur',
    berikutnya: 'Berikutnya',
    selesai: 'Selesai',
    akhirJudul: 'Siap memulai',
    akhirIsi: 'Mulai dari Beranda. Mulai hari ke-3, Rekah juga akan mengenalkan fitur lain satu per satu.',
    akhirCatatan: 'Tur ini bisa dilihat lagi di Profil Anak › Lihat tur lagi.',
    keBeranda: 'Ke Beranda',
    lihatLagi: 'Lihat tur lagi',
  },
};
