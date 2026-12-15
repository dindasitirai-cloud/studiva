// =============================================================
// Kelompok usia — satu sumber untuk 10 kelompok usia Rekah (0–6 tahun).
// Konten bisa memilih BEBERAPA kelompok, termasuk yang tidak bersambung
// (mis. 0–3 bln dan 2–3 thn). Id kelompok = id sub-tahap Bekal / AGE_RANGES
// (b03 … u56); ageKey = kunci kartu Wawasan Tumbuh (0-3m … 5-6y).
// Konten lama yang hanya punya rentang "dari–sampai" tetap bekerja: bila daftar
// kelompok kosong, rentang bulan yang dipakai.
// =============================================================

export interface KelompokUsia {
  id: string;
  label: string;
  /** Rentang bulan, inklusif. */
  min: number;
  max: number;
  /** Kunci kartu Wawasan Tumbuh untuk kelompok ini. */
  ageKey: string;
}

export const KELOMPOK_USIA: readonly KelompokUsia[] = [
  { id: 'b03',   label: '0–3 bln',   min: 0,  max: 2,  ageKey: '0-3m' },
  { id: 'b36',   label: '3–6 bln',   min: 3,  max: 5,  ageKey: '3-6m' },
  { id: 'b69',   label: '6–9 bln',   min: 6,  max: 8,  ageKey: '6-9m' },
  { id: 'b912',  label: '9–12 bln',  min: 9,  max: 11, ageKey: '9-12m' },
  { id: 't1218', label: '12–18 bln', min: 12, max: 17, ageKey: '12-18m' },
  { id: 't1824', label: '18–24 bln', min: 18, max: 23, ageKey: '18-24m' },
  { id: 'u23',   label: '2–3 thn',   min: 24, max: 35, ageKey: '2-3y' },
  { id: 'u34',   label: '3–4 thn',   min: 36, max: 47, ageKey: '3-4y' },
  { id: 'u45',   label: '4–5 thn',   min: 48, max: 59, ageKey: '4-5y' },
  { id: 'u56',   label: '5–6 thn',   min: 60, max: 71, ageKey: '5-6y' },
];

export const SEMUA_ID_KELOMPOK: readonly string[] = KELOMPOK_USIA.map(k => k.id);
const PER_ID = new Map(KELOMPOK_USIA.map(k => [k.id, k]));
const PER_AGE_KEY = new Map(KELOMPOK_USIA.map(k => [k.ageKey, k]));

/** Rapikan daftar: hanya id yang dikenal, tanpa duplikat, urut dari yang termuda. */
export function rapikanKelompok(ids: readonly string[] | null | undefined): string[] {
  const ada = new Set((ids ?? []).filter(id => PER_ID.has(id)));
  return SEMUA_ID_KELOMPOK.filter(id => ada.has(id));
}

/** Kelompok tempat usia ini berada (usia > 71 bulan → kelompok terakhir). */
export function kelompokDariUsia(usiaBulan: number): KelompokUsia {
  const u = Math.max(0, usiaBulan);
  return KELOMPOK_USIA.find(k => u >= k.min && u <= k.max) ?? KELOMPOK_USIA[KELOMPOK_USIA.length - 1];
}

/** Semua kelompok yang beririsan dengan rentang bulan (inklusif). */
export function kelompokDariRentang(min: number, max: number): string[] {
  return KELOMPOK_USIA.filter(k => k.min <= max && k.max >= min).map(k => k.id);
}

/** Rentang bulan pembungkus untuk daftar kelompok (dipakai kolom lama usia_min/max). */
export function rentangDariKelompok(ids: readonly string[]): { min: number; max: number } {
  const ks = rapikanKelompok(ids).map(id => PER_ID.get(id)!);
  if (ks.length === 0) return { min: 0, max: 71 };
  return { min: ks[0].min, max: ks[ks.length - 1].max };
}

/**
 * Apakah konten berlaku untuk usia ini. Daftar kelompok (bila diisi) menang atas rentang.
 * usiaBulan null (usia belum diketahui) → dianggap cocok, sama dengan perilaku lama.
 */
export function cocokKelompokUsia(usiaBulan: number | null, kelompok: readonly string[] | null | undefined, min?: number | null, max?: number | null): boolean {
  if (usiaBulan === null) return true;
  const u = Math.min(Math.max(0, usiaBulan), 71);
  const ids = rapikanKelompok(kelompok);
  if (ids.length > 0) return ids.includes(kelompokDariUsia(u).id);
  return u >= (min ?? 0) && u <= (max ?? 71);
}

/** Label ramah: kelompok yang bersambung digabung ("2–4 thn"), sisanya dipisah koma. */
export function labelKelompokUsia(ids: readonly string[] | null | undefined): string {
  const rapi = rapikanKelompok(ids);
  if (rapi.length === 0) return 'Belum dipilih';
  if (rapi.length === SEMUA_ID_KELOMPOK.length) return 'Semua usia';
  const runs: KelompokUsia[][] = [];
  rapi.forEach(id => {
    const k = PER_ID.get(id)!;
    const last = runs[runs.length - 1];
    const prev = last?.[last.length - 1];
    if (prev && SEMUA_ID_KELOMPOK.indexOf(prev.id) + 1 === SEMUA_ID_KELOMPOK.indexOf(id)) last.push(k);
    else runs.push([k]);
  });
  return runs.map(r => (r.length === 1 ? r[0].label : gabungLabel(r[0], r[r.length - 1]))).join(', ');
}

function gabungLabel(a: KelompokUsia, b: KelompokUsia): string {
  const akhir = b.max + 1;
  if (a.min >= 24) return `${a.min / 12}–${akhir / 12} thn`;      // "2–5 thn"
  if (akhir <= 24) return `${a.min}–${akhir} bln`;                  // "0–18 bln"
  return `${a.min} bln–${akhir / 12} thn`;                          // "6 bln–3 thn"
}

/** Label untuk rentang bulan lama (usia_min/max) memakai kelompok yang beririsan. */
export function labelRentangUsia(min: number, max: number): string {
  if (min <= 0 && max >= 71) return 'Semua usia';
  const tepat = KELOMPOK_USIA.filter(k => k.min >= min && k.max <= max);
  const cocokPas = tepat.length > 0 && tepat[0].min === min && tepat[tepat.length - 1].max === max;
  if (cocokPas) return labelKelompokUsia(tepat.map(k => k.id));
  const fmt = (b: number) => (b < 24 ? `${b} bln` : `${Math.floor(b / 12)} thn${b % 12 ? ` ${b % 12} bln` : ''}`);
  return `${fmt(min)}–${fmt(max + 1)}`;
}

/** Baca kolom impor: id (u34) atau label (3–4 thn) dipisah ";" atau ","; "semua" = semua usia. */
export function kelompokDariTeks(teks: string | null | undefined): { ids: string[]; takDikenal: string[] } {
  const bagian = (teks ?? '').split(/[;,]/).map(s => s.trim()).filter(Boolean);
  if (bagian.some(b => b.toLowerCase() === 'semua' || b.toLowerCase() === 'semua usia')) return { ids: [...SEMUA_ID_KELOMPOK], takDikenal: [] };
  const norm = (s: string) => s.toLowerCase().replace(/[–—]/g, '-').replace(/\s+/g, ' ').replace('bulan', 'bln').replace('tahun', 'thn');
  const ids: string[] = []; const takDikenal: string[] = [];
  bagian.forEach(b => {
    const k = PER_ID.get(b.toLowerCase()) ?? PER_AGE_KEY.get(b.toLowerCase()) ?? KELOMPOK_USIA.find(x => norm(x.label) === norm(b));
    if (k) ids.push(k.id); else takDikenal.push(b);
  });
  return { ids: rapikanKelompok(ids), takDikenal };
}

// ─── Penghubung kunci lama ───────────────────────────────────────────────────

/** id kelompok (b03…u56) → kunci kartu Wawasan (0-3m…5-6y). */
export function ageKeyDariId(id: string): string | undefined { return PER_ID.get(id)?.ageKey; }
/** kunci kartu Wawasan → id kelompok. */
export function idDariAgeKey(ageKey: string): string | undefined { return PER_AGE_KEY.get(ageKey)?.id; }
/** Label untuk id kelompok ATAU kunci Wawasan (dipakai halaman tinjauan). */
export function labelKodeUsia(kode: string | null | undefined): string {
  if (!kode) return '—';
  return (PER_ID.get(kode) ?? PER_AGE_KEY.get(kode))?.label ?? kode;
}
