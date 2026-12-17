// Bantu — katalog situasi yang dilihat orang tua.
// Sumber: tabel bantu_situasi (dikelola di /rekah-admin/bantu, tayang setelah disetujui
// Psikolog Fitri). Bila tabel belum ada / belum ada yang tayang / belum login → seed
// bantuSeed.ts agar halaman Bantu tidak kosong.
import { useSyncExternalStore } from 'react';
import { BANTU_SITUASI as SEED, OPSI_MEMICU_B5 } from './bantuSeed';
import type { BantuSituasi, BantuRespons } from './bantuSeed';
import { muatKatalogBantu } from '../../lib/supabase/bantu';
import type { SituasiKatalog } from '../../lib/supabase/bantu';
import { cocokKelompokUsia, kelompokDariUsia } from '../../lib/kelompokUsia';
import { VARIAN_USIA_BANTU } from './bantuVarianUsia';

let katalog: BantuSituasi[] = SEED;
let sedangMemuat: Promise<void> | null = null;
let sudahDimuat = false;
const pendengar = new Set<() => void>();

export function dariKatalogBantu(s: SituasiKatalog): BantuSituasi {
  return {
    slug: s.slug,
    label: s.label,
    ringkas: s.ringkas || undefined,
    kategori: s.kategori,
    sensitifKeselamatan: s.sensitif_keselamatan,
    usiaMinBulan: s.usia_min_bulan,
    usiaMaxBulan: s.usia_max_bulan,
    kelompokUsia: s.kelompok_usia,
    status: 'disetujui',
    varianUsia: s.varian_usia.length ? s.varian_usia.map(v => ({ kelompok: v.kelompok_usia, validasi: v.validasi || undefined, langkah: v.langkah, yangDiamati: v.yang_diamati || undefined })) : undefined,
    clarify: s.clarify.map(c => ({ pertanyaan: c.pertanyaan, opsi: c.opsi, opsiKeselamatan: c.opsi_keselamatan })),
    respons: {
      validasi: s.validasi,
      langkah: s.langkah,
      yangDiamati: s.yang_diamati || undefined,
      kenapaSederhana: s.kenapa_sederhana || undefined,
      kenapaSumber: s.kenapa_sumber || null,
    },
  };
}

export function muatUlangKatalogBantu(): Promise<void> {
  if (sedangMemuat) return sedangMemuat;
  sedangMemuat = muatKatalogBantu()
    .then(rows => {
      katalog = rows && rows.length > 0 ? rows.map(dariKatalogBantu) : SEED;
      pendengar.forEach(fn => fn());
    })
    .finally(() => { sedangMemuat = null; });
  return sedangMemuat;
}

function berlangganan(fn: () => void) {
  pendengar.add(fn);
  if (!sudahDimuat) { sudahDimuat = true; void muatUlangKatalogBantu(); }
  return () => { pendengar.delete(fn); };
}

/** Situasi yang cocok dengan usia anak (usia tidak diketahui → semua situasi). */
export function cocokUsiaBantu(s: BantuSituasi, usiaBulan: number | null): boolean {
  return cocokKelompokUsia(usiaBulan, s.kelompokUsia, s.usiaMinBulan ?? 0, s.usiaMaxBulan ?? 71);
}

export function useBantuKatalog(): BantuSituasi[] {
  return useSyncExternalStore(berlangganan, () => katalog, () => katalog);
}

/** Opsi clarify yang membuka layar keselamatan: daftar global (kode) + tanda per situasi (admin). */
export function opsiMemicuB5(situasi: BantuSituasi | null, opsi: string): boolean {
  if (OPSI_MEMICU_B5.includes(opsi)) return true;
  return !!situasi?.clarify.some(c => c.opsiKeselamatan?.includes(opsi));
}

/** Respons sesuai usia anak: versi kelompok usianya bila ada, selain itu respons dasar. */
export function responsUntukUsia(s: BantuSituasi, usiaBulan: number | null): BantuRespons {
  if (usiaBulan === null || !s.varianUsia?.length) return s.respons;
  const id = kelompokDariUsia(Math.min(Math.max(0, usiaBulan), 71)).id;
  const v = s.varianUsia.find(x => x.kelompok.includes(id));
  if (!v) return s.respons;
  return { ...s.respons, validasi: v.validasi || s.respons.validasi, langkah: v.langkah, nilaiLangkah: v.nilaiLangkah, yangDiamati: v.yangDiamati || s.respons.yangDiamati };
}

/**
 * Phase 46 — situasi yang tampil di bagian "Saya ingin…" (keinginan, bukan masalah).
 * Berdasarkan slug agar ikut berlaku untuk baris yang tayang dari tabel bantu_situasi.
 */
export const SLUG_SAYA_INGIN: readonly string[] = ['lebih_dekat', 'membangun_kepercayaan', 'lebih_mandiri', 'bermain_sendiri'];
export const termasukSayaIngin = (s: { slug: string }): boolean => SLUG_SAYA_INGIN.includes(s.slug);

/**
 * Phase 47 — nilai sebuah langkah. Respons dari server belum membawa nilaiLangkah, jadi
 * dicari dari seed berdasarkan teks langkah yang sama.
 */
export function nilaiLangkahDari(slug: string, r: BantuRespons, i: number): string | null {
  const langsung = r.nilaiLangkah?.[i];
  if (langsung !== undefined) return langsung;
  const teks = r.langkah[i];
  for (const v of VARIAN_USIA_BANTU[slug] ?? []) {
    const j = v.langkah.indexOf(teks);
    if (j >= 0) return v.nilaiLangkah?.[j] ?? null;
  }
  return null;
}
