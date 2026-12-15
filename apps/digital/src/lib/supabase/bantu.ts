// Lapisan data konten situasi Bantu (migrasi 025). Pola sama dengan temani.ts:
// katalog tayang (bantu_situasi, baca saja) + draf di pipeline konten_draf (jenis 'bantu_situasi').
import { supabase } from './client';
import type { SupabaseClient } from '@supabase/supabase-js';
import type { KontenDraf } from './pipeline';
import { SEMUA_ID_KELOMPOK, rapikanKelompok, rentangDariKelompok, kelompokDariRentang } from '../kelompokUsia';

const sb = supabase as unknown as SupabaseClient;

export const JENIS_BANTU = 'bantu_situasi' as const;
export type KategoriBantu = 'perilaku_anak' | 'relasional' | 'caregiver' | 'meta';
export const LABEL_KATEGORI: Record<KategoriBantu, string> = {
  perilaku_anak: 'Perilaku anak', relasional: 'Relasional', caregiver: 'Caregiver', meta: 'Meta (tidak tampil di kartu)',
};

export interface ClarifyBantu {
  pertanyaan: string;
  opsi: string[];
  /** Opsi yang, bila dipilih orang tua, langsung membuka layar keselamatan (B5). */
  opsi_keselamatan: string[];
}

export interface VarianUsiaBantu {
  kelompok_usia: string[];
  validasi: string;
  langkah: string[];
  yang_diamati: string;
}

/** Payload satu situasi (isi draf = baris katalog). */
export interface IsiBantu {
  slug: string;
  label: string;
  ringkas: string;
  kategori: KategoriBantu;
  sensitif_keselamatan: boolean;
  urutan: number;
  /** Rentang usia anak (bulan, inklusif) tempat situasi ini ditampilkan. 0–71 = semua usia. */
  usia_min_bulan: number;
  usia_max_bulan: number;
  /** Kelompok usia (b03…u56), boleh tidak bersambung; menang atas rentang bila diisi. */
  kelompok_usia: string[];
  /** Phase 43b: validasi + langkah per kelompok usia (opsional). */
  varian_usia: VarianUsiaBantu[];
  clarify: ClarifyBantu[];
  validasi: string;
  langkah: string[];
  yang_diamati: string;
  kenapa_sederhana: string;
  kenapa_sumber: string;
}

export interface SituasiKatalog extends IsiBantu {
  id: string;
  status: 'tayang' | 'diarsipkan';
  versi: number;
  diterbitkan_pada: string;
}

export interface DrafBantu extends Omit<KontenDraf, 'isi'> {
  isi: IsiBantu;
}

export function isiBantuKosong(): IsiBantu {
  return {
    slug: '', label: '', ringkas: '', kategori: 'perilaku_anak', sensitif_keselamatan: false, urutan: 100,
    usia_min_bulan: 0, usia_max_bulan: 71, kelompok_usia: [...SEMUA_ID_KELOMPOK], varian_usia: [],
    clarify: [], validasi: '', langkah: ['', ''], yang_diamati: '', kenapa_sederhana: '', kenapa_sumber: '',
  };
}

const KATEGORI: KategoriBantu[] = ['perilaku_anak', 'relasional', 'caregiver', 'meta'];

/** Rentang usia yang aman: bilangan bulat 0–71, min ≤ max; kosong = semua usia. */
export function rentangUsia(min: unknown, max: unknown): { usia_min_bulan: number; usia_max_bulan: number } {
  const bulat = (v: unknown, d: number) => {
    const n = Number(v);
    return v === '' || v === null || v === undefined || !Number.isFinite(n) ? d : Math.min(71, Math.max(0, Math.round(n)));
  };
  const a = bulat(min, 0), b = bulat(max, 71);
  return a <= b ? { usia_min_bulan: a, usia_max_bulan: b } : { usia_min_bulan: b, usia_max_bulan: a };
}

/** Usia situasi: kelompok (bila ada) menang; konten lama diturunkan dari rentangnya. */
function usiaBantu(isi: Partial<IsiBantu>): { usia_min_bulan: number; usia_max_bulan: number; kelompok_usia: string[] } {
  const kel = rapikanKelompok(isi.kelompok_usia);
  if (kel.length) { const r = rentangDariKelompok(kel); return { usia_min_bulan: r.min, usia_max_bulan: r.max, kelompok_usia: kel }; }
  const r = rentangUsia(isi.usia_min_bulan, isi.usia_max_bulan);
  return { ...r, kelompok_usia: kelompokDariRentang(r.usia_min_bulan, r.usia_max_bulan) };
}

export function normalisasiBantu(isi: Partial<IsiBantu>): IsiBantu {
  const t = (s: unknown) => (typeof s === 'string' ? s.trim() : '');
  const daftar = (a: unknown) => (Array.isArray(a) ? a.map(t).filter(Boolean) : []);
  return {
    slug: t(isi.slug).toLowerCase(),
    label: t(isi.label),
    ringkas: t(isi.ringkas),
    kategori: KATEGORI.includes(isi.kategori as KategoriBantu) ? (isi.kategori as KategoriBantu) : 'perilaku_anak',
    sensitif_keselamatan: !!isi.sensitif_keselamatan,
    urutan: Number.isFinite(Number(isi.urutan)) ? Number(isi.urutan) : 100,
    ...usiaBantu(isi),
    varian_usia: (Array.isArray(isi.varian_usia) ? isi.varian_usia : [])
      .map(v => ({ kelompok_usia: rapikanKelompok(v?.kelompok_usia), validasi: t(v?.validasi), langkah: daftar(v?.langkah), yang_diamati: t(v?.yang_diamati) }))
      .filter(v => v.kelompok_usia.length || v.langkah.length || v.validasi),
    clarify: (Array.isArray(isi.clarify) ? isi.clarify : [])
      .map(c => {
        const opsi = daftar(c?.opsi);
        return { pertanyaan: t(c?.pertanyaan), opsi, opsi_keselamatan: daftar(c?.opsi_keselamatan).filter(o => opsi.includes(o)) };
      })
      .filter(c => c.pertanyaan || c.opsi.length),
    validasi: t(isi.validasi),
    langkah: daftar(isi.langkah),
    yang_diamati: t(isi.yang_diamati),
    kenapa_sederhana: t(isi.kenapa_sederhana),
    kenapa_sumber: t(isi.kenapa_sumber),
  };
}

export function isiDariSituasi(s: SituasiKatalog): IsiBantu {
  return normalisasiBantu(s); // hanya mengambil kolom isi, metadata katalog terbuang
}

export async function muatKatalogBantu(opsi: { sertakanArsip?: boolean } = {}): Promise<SituasiKatalog[] | null> {
  try {
    let q = sb.from('bantu_situasi').select('*');
    if (!opsi.sertakanArsip) q = q.eq('status', 'tayang');
    const { data, error } = await q.order('urutan', { ascending: true }).order('label', { ascending: true });
    if (error) { console.warn('[bantu] katalog belum tersedia:', error.message); return null; }
    return (data ?? []).map((r: any) => ({
      ...normalisasiBantu(r),
      id: r.id, status: r.status, versi: r.versi, diterbitkan_pada: r.diterbitkan_pada,
    }));
  } catch (e) {
    console.warn('[bantu] gagal memuat katalog:', e);
    return null;
  }
}

export async function muatDrafBantu(): Promise<DrafBantu[]> {
  const { data, error } = await sb.from('konten_draf').select('*').eq('jenis', JENIS_BANTU).order('diperbarui_pada', { ascending: false });
  if (error) throw error;
  return (data ?? []).map((d: any) => ({ ...d, isi: normalisasiBantu(d.isi ?? {}) })) as DrafBantu[];
}

export async function muatSatuDrafBantu(id: string): Promise<DrafBantu | null> {
  const { data, error } = await sb.from('konten_draf').select('*').eq('id', id).maybeSingle();
  if (error) throw error;
  return data ? ({ ...(data as any), isi: normalisasiBantu((data as any).isi ?? {}) } as DrafBantu) : null;
}

async function uidWajib(): Promise<string> {
  const { data: { user } } = await sb.auth.getUser();
  if (!user) throw new Error('Sesi tidak ditemukan. Masuk lagi sebagai admin.');
  return user.id;
}

export async function buatDrafBantu(isi: IsiBantu, opsi: { idSumber?: string | null; catatan?: string; ajukan?: boolean } = {}): Promise<DrafBantu> {
  const uid = await uidWajib();
  const bersih = normalisasiBantu(isi);
  const { data, error } = await sb.from('konten_draf').insert({
    jenis: JENIS_BANTU, judul: bersih.label, isi: bersih, id_konten_sumber: opsi.idSumber ?? null,
    catatan_penulis: opsi.catatan?.trim() || null, id_penulis: uid, status: opsi.ajukan ? 'diajukan' : 'draf',
  }).select('*').single();
  if (error) throw error;
  if (opsi.ajukan) await sb.from('riwayat_tinjauan').insert({ id_draf: (data as any).id, id_pelaku: uid, tindakan: 'diajukan' });
  return { ...(data as any), isi: bersih } as DrafBantu;
}

export async function perbaruiDrafBantu(id: string, isi: IsiBantu, opsi: { catatan?: string; ajukan?: boolean } = {}): Promise<void> {
  const uid = await uidWajib();
  const bersih = normalisasiBantu(isi);
  const { error } = await sb.from('konten_draf').update({
    judul: bersih.label, isi: bersih, catatan_penulis: opsi.catatan?.trim() || null, status: opsi.ajukan ? 'diajukan' : 'draf',
  }).eq('id', id).eq('id_penulis', uid);
  if (error) throw error;
  if (opsi.ajukan) await sb.from('riwayat_tinjauan').insert({ id_draf: id, id_pelaku: uid, tindakan: 'diajukan' });
}

export async function ajukanDrafBantu(id: string): Promise<void> {
  const uid = await uidWajib();
  const { error } = await sb.from('konten_draf').update({ status: 'diajukan' }).eq('id', id).eq('id_penulis', uid);
  if (error) throw error;
  await sb.from('riwayat_tinjauan').insert({ id_draf: id, id_pelaku: uid, tindakan: 'diajukan' });
}

export async function hapusDrafBantu(id: string): Promise<void> {
  const { error, count } = await sb.from('konten_draf').delete({ count: 'exact' }).eq('id', id);
  if (error) throw error;
  if (count === 0) throw new Error('Draf tidak bisa dihapus. Hanya draf milik sendiri yang belum diajukan atau yang ditolak.');
}

export async function terapkanBantu(idDraf: string): Promise<void> {
  const { error } = await sb.rpc('terapkan_bantu', { p_id_draf: idDraf });
  if (error) throw new Error(error.message);
}

export async function aturStatusBantu(slug: string, status: 'tayang' | 'diarsipkan'): Promise<void> {
  const { error } = await sb.rpc('atur_status_bantu', { p_slug: slug, p_status: status });
  if (error) throw new Error(error.message);
}
