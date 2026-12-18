// =============================================================
// tangkapData — "Rekah menangkap…" (Phase 64).
// Rekah membaca kata kunci dari catatan pengguna sendiri, di dalam akun, tanpa AI:
//   Jurnal  — cerita harian + catatan yang terlihat, 14 hari terakhir, tema muncul ≥2 hari
//   Bantu   — panduan yang dibuka (Sedang terjadi + Saya ingin…), 7 hari terakhir, 1× cukup
//   Forum   — pertanyaan yang ditulis pengguna sendiri, 14 hari terakhir, 1× cukup
//   Irama   — kegiatan yang ditambahkan pengguna, 14 hari terakhir, tema muncul ≥3 hari
// Hasil per jenis tema:
//   keadaan     → kartu "Rekah menangkap…" (Ya, catat / Bukan), maks. satu tema per hari
//   panduan     → kartu panduan Bantu dengan alasan dari mana Rekah menangkapnya
//   minat       → diam-diam menambah minat main untuk memilih Ajak Main (jawaban Peta tidak diubah)
//   keselamatan → kartu dukungan + nomor bantuan; tidak dijadikan label, tidak disimpan sebagai keadaan
// Kamus kata bisa diganti admin lewat Aksi Kondisi › "Kamus kata kunci" (domain kamus_kata_kunci).
// Copy DRAF — menunggu tinjauan Psikolog Fitri Effendy.
// =============================================================
import { useCallback, useEffect, useMemo, useState } from 'react';
import type { BidangKehidupan, TagPenyesuaian } from './kehidupanData';
import { useKehidupanStore, usePetaStore, tagsDariPeta } from './kehidupanData';
import { useBantuKatalog, cocokUsiaBantu } from '../bantu/bantuKatalog';
import { useAksiKondisi } from './aksiKondisiStore';
import { useChildProfile } from '../beranda-usia/useChildProfile';
import { getJurnalHariRentang } from '../../lib/supabase/rekah';
import { bacaCacheTerlihat, PREFIX_TULIS } from './terlihatData';
import { bacaStoreHari } from './dayPlanData';
import { AWALAN_REKAH } from './kurasiPapan';
import { localISO } from './rencanaData';
import { adaSinyalBahaya } from '../bantu/bantuSeed';

export type JenisTema = 'keadaan' | 'panduan' | 'minat';
export type SumberTangkap = 'jurnal' | 'bantu' | 'forum' | 'irama';

export interface TemaTangkap {
  id: string;
  label: string;
  jenis: JenisTema;
  kata: string[];
  /** keadaan */
  tag?: TagPenyesuaian;
  bidang?: BidangKehidupan;
  tanya?: (nama: string) => string;
  judulKeadaan?: string;
  /** Panduan Bantu yang, bila dibuka, ikut menjadi bukti tema keadaan ini. */
  slugBantu?: string[];
  /** panduan */
  panduan?: string;
  /** minat — label opsi Peta a_main */
  minat?: string;
}

export const KAMUS_TANGKAP: TemaTangkap[] = [
  { id: 'tidur', label: 'Tidur', jenis: 'keadaan', tag: 'tidur', bidang: 'anak', judulKeadaan: 'Tidur malam lagi terganggu',
    tanya: n => `Sepertinya tidur ${n} sedang sulit belakangan ini`, slugBantu: ['sulit_tidur'],
    kata: ['bangun malam', 'kebangun', 'terbangun', 'begadang', 'susah tidur', 'sulit tidur', 'tidak mau tidur', 'gak mau tidur', 'ga mau tidur', 'rewel malam', 'nangis malam'] },
  { id: 'tidak_enak_badan', label: 'Tidak enak badan', jenis: 'keadaan', tag: 'kurang_nyaman', bidang: 'anak', judulKeadaan: 'Sedang tidak enak badan',
    tanya: n => `Sepertinya badan ${n} sedang tidak enak`, slugBantu: ['tidak_enak_badan', 'tumbuh_gigi'],
    kata: ['demam', 'meriang', 'pilek', 'batuk', 'meler', 'muntah', 'diare', 'lagi sakit', 'sedang sakit', 'badannya panas', 'tumbuh gigi', 'gusi', 'ngiler', 'habis imunisasi', 'habis vaksin'] },
  { id: 'transisi', label: 'Emosi dan transisi', jenis: 'keadaan', tag: 'transisi', bidang: 'anak', judulKeadaan: 'Sering sulit berpindah kegiatan',
    tanya: n => `Sepertinya ${n} sedang sering sulit berpindah kegiatan`, slugBantu: ['susah_berpindah', 'tantrum', 'sulit_berhenti', 'menolak_ganti_baju'],
    kata: ['tantrum', 'ngamuk', 'mengamuk', 'nangis kejer', 'menangis kejer', 'susah berhenti', 'gak mau berhenti', 'tidak mau berhenti', 'gak mau mandi', 'tidak mau mandi', 'susah mandi', 'meronta', 'teriak-teriak'] },
  { id: 'energi', label: 'Energi orang tua', jenis: 'keadaan', tag: 'energi_caregiver', bidang: 'caregiver', judulKeadaan: 'Energiku sedang terbatas',
    tanya: () => 'Sepertinya kamu sedang kelelahan', slugBantu: ['merasa_terkuras', 'saya_mudah_marah', 'bayi_menangis_terus'],
    kata: ['capek', 'cape', 'capai', 'lelah', 'kelelahan', 'kewalahan', 'burnout', 'stres', 'stress', 'pusing', 'tidak sabar', 'gak sabar', 'kesal', 'jarang tidur', 'begadang terus'] },
  { id: 'kerja', label: 'Waktu bersama', jenis: 'keadaan', tag: 'kembali_kerja', bidang: 'caregiver', judulKeadaan: 'Waktu bersama berubah karena pekerjaan',
    tanya: () => 'Sepertinya waktu bersama sedang berubah karena pekerjaan', slugBantu: [],
    kata: ['masuk kerja', 'kembali kerja', 'balik kerja', 'mulai kerja', 'cuti habis', 'cuti selesai', 'dinas luar', 'lembur'] },
  { id: 'ritme', label: 'Perubahan di rumah', jenis: 'keadaan', tag: 'perubahan_ritme', bidang: 'rumah', judulKeadaan: 'Ada perubahan ritme di rumah',
    tanya: () => 'Sepertinya ada perubahan di rumah belakangan ini', slugBantu: ['perubahan_di_rumah'],
    kata: ['pindah rumah', 'pindahan', 'mudik', 'liburan', 'ada tamu', 'pengasuh berhenti', 'ganti pengasuh', 'art berhenti', 'renovasi', 'nenek pulang'] },
  { id: 'makan', label: 'Makan', jenis: 'panduan', panduan: 'tidak_mau_makan',
    kata: ['gtm', 'tidak mau makan', 'gak mau makan', 'ga mau makan', 'susah makan', 'pilih-pilih makan', 'lepeh', 'melepeh', 'diemut'] },
  { id: 'memukul', label: 'Perilaku', jenis: 'panduan', panduan: 'memukul',
    kata: ['memukul', 'mukul', 'menggigit', 'gigit orang', 'mendorong', 'menendang', 'nendang', 'menjambak', 'jambak'] },
  { id: 'saudara', label: 'Saudara', jenis: 'panduan', panduan: 'konflik_saudara',
    kata: ['rebutan', 'berebut', 'berantem sama kakak', 'berantem sama adik', 'bertengkar dengan kakak', 'bertengkar dengan adik', 'cemburu sama adik'] },
  { id: 'ditinggal', label: 'Berpisah', jenis: 'panduan', panduan: 'tidak_mau_ditinggal',
    kata: ['tidak mau ditinggal', 'gak mau ditinggal', 'ga mau ditinggal', 'nempel terus', 'lengket terus', 'nangis kalau ditinggal', 'cemas berpisah'] },
  { id: 'empeng', label: 'Empeng', jenis: 'panduan', panduan: 'berhenti_empeng', kata: ['empeng', 'kempeng'] },
  { id: 'minat_musik', label: 'Minat musik', jenis: 'minat', minat: 'Musik & suara', kata: ['nyanyi', 'bernyanyi', 'musik', 'lagu', 'gendang'] },
  { id: 'minat_buku', label: 'Minat buku', jenis: 'minat', minat: 'Buku & gambar', kata: ['buku', 'membaca', 'menggambar', 'mewarnai', 'krayon'] },
  { id: 'minat_air', label: 'Minat air', jenis: 'minat', minat: 'Air', kata: ['main air', 'berenang', 'kolam renang', 'ciprat'] },
  { id: 'minat_gerak', label: 'Minat gerak', jenis: 'minat', minat: 'Gerak fisik', kata: ['lari-lari', 'memanjat', 'manjat', 'lompat', 'main bola', 'sepeda', 'ayunan'] },
  { id: 'minat_susun', label: 'Minat menyusun', jenis: 'minat', minat: 'Menyusun', kata: ['balok', 'lego', 'menyusun', 'puzzle', 'menara'] },
  { id: 'minat_pura', label: 'Minat pura-pura', jenis: 'minat', minat: 'Pura-pura', kata: ['pura-pura', 'masak-masakan', 'boneka', 'main peran'] },
];

/** Admin (Aksi Kondisi · kamus_kata_kunci): judul = daftar kata dipisah koma, menggantikan kata bawaan tema `kunci`. */
export function terapkanKamusAdmin(rows: readonly { kunci: string; judul: string }[]): TemaTangkap[] {
  if (!rows.length) return KAMUS_TANGKAP;
  return KAMUS_TANGKAP.map(t => {
    const r = rows.find(x => x.kunci === t.id);
    const kata = r ? r.judul.split(',').map(s => s.trim().toLowerCase()).filter(Boolean) : [];
    return kata.length ? { ...t, kata } : t;
  });
}

// ─── Penyimpanan (perangkat, per anak) ───────────────────────────────────────
export interface SetelanTangkap { aktif: boolean; jurnal: boolean; bantu: boolean; forum: boolean; irama: boolean }
export const SETELAN_AWAL: SetelanTangkap = { aktif: true, jurnal: true, bantu: true, forum: true, irama: false };
const EVENT = 'rekah-tangkap-ubah';
const k = {
  set: (id: string) => `rekah_tangkap_set_${id}`,
  bantu: (id: string) => `rekah_tangkap_bantu_${id}`,
  forum: (id: string) => `rekah_tangkap_forum_${id}`,
  bukan: (id: string) => `rekah_tangkap_bukan_${id}`,
  hari: (id: string) => `rekah_tangkap_hari_${id}`,
  aman: (id: string) => `rekah_tangkap_aman_${id}`,
};
function baca<T>(kunci: string, cadangan: T): T {
  try { const r = localStorage.getItem(kunci); return r ? (JSON.parse(r) as T) : cadangan; } catch { return cadangan; }
}
function tulis(kunci: string, v: unknown): void {
  try { localStorage.setItem(kunci, JSON.stringify(v)); } catch { /* abaikan */ }
  try { window.dispatchEvent(new CustomEvent(EVENT, { detail: kunci })); } catch { /* abaikan */ }
}
const geser = (iso: string, n: number) => { const d = new Date(`${iso}T12:00:00`); d.setDate(d.getDate() + n); return localISO(d); };

export function bacaSetelanTangkap(idAnak: string): SetelanTangkap {
  return { ...SETELAN_AWAL, ...baca<Partial<SetelanTangkap>>(k.set(idAnak), {}) };
}
export function tulisSetelanTangkap(idAnak: string, s: SetelanTangkap): void {
  // Sumber yang dimatikan: catatan bacaannya di perangkat ikut dihapus.
  if (!s.aktif || !s.bantu) tulis(k.bantu(idAnak), []);
  if (!s.aktif || !s.forum) tulis(k.forum(idAnak), []);
  tulis(k.set(idAnak), s);
}

/** Dipanggil Bantu saat sebuah panduan dibuka. */
export function catatBukaBantu(idAnak: string, slug: string): void {
  const st = bacaSetelanTangkap(idAnak);
  if (!st.aktif || !st.bantu) return; // sumber dimatikan: tidak dicatat sama sekali
  const hariIni = localISO(new Date());
  const lama = baca<{ slug: string; tgl: string }[]>(k.bantu(idAnak), []).filter(x => x.tgl >= geser(hariIni, -30) && !(x.slug === slug && x.tgl === hariIni));
  tulis(k.bantu(idAnak), [{ slug, tgl: hariIni }, ...lama].slice(0, 40));
}
/** Dipanggil Forum saat pengguna mengirim pertanyaan sendiri (disimpan di perangkat ini saja). */
export function catatTanyaForum(idAnak: string, teks: string): void {
  const st = bacaSetelanTangkap(idAnak);
  if (!st.aktif || !st.forum) return;
  const hariIni = localISO(new Date());
  const lama = baca<{ tgl: string; teks: string }[]>(k.forum(idAnak), []).filter(x => x.tgl >= geser(hariIni, -30));
  tulis(k.forum(idAnak), [{ tgl: hariIni, teks: teks.slice(0, 600) }, ...lama].slice(0, 20));
}

export function bacaBukan(idAnak: string): Record<string, string> { return baca<Record<string, string>>(k.bukan(idAnak), {}); }
export function tanyaLagi(idAnak: string, tema: string): void {
  const b = bacaBukan(idAnak); delete b[tema]; tulis(k.bukan(idAnak), b);
}

// ─── Pencocokan ──────────────────────────────────────────────────────────────
function cocok(teks: string, kata: string): boolean {
  const t = ` ${teks.toLowerCase().replace(/[^a-z0-9\-\s]/g, ' ').replace(/\s+/g, ' ')} `;
  return t.includes(` ${kata} `);
}
function kataPertama(teks: string, tema: TemaTangkap): string | null {
  const w = tema.kata.find(x => cocok(teks, x));
  if (!w) return null;
  // Singkatan ditulis seperti aslinya (mis. "GTM"); kata biasa dalam huruf kecil.
  const i = teks.toLowerCase().indexOf(w);
  const asli = i >= 0 ? teks.slice(i, i + w.length) : w;
  return asli === asli.toUpperCase() && /[A-Z]/.test(asli) ? asli : w;
}

export interface TeksHari { tgl: string; teks: string }
export interface MasukanTangkap {
  hariIni: string;
  jurnal: TeksHari[];
  irama: TeksHari[];
  forum: TeksHari[];
  bantu: { slug: string; tgl: string }[];
  setelan: SetelanTangkap;
  kamus: TemaTangkap[];
  labelBantu: (slug: string) => string | null;
}

export interface Bukti { sumber: SumberTangkap; chip: string; kalimat: string }
export interface Tangkapan { tema: TemaTangkap; bukti: Bukti[] }
export interface HasilTangkap {
  keadaan: Tangkapan[];
  panduan: Tangkapan[];
  minat: string[];
  /** Tanggal Jurnal terbaru yang memuat kata keselamatan (7 hari terakhir). */
  aman: string | null;
}

function gabungKalimat(xs: string[]): string {
  if (xs.length <= 1) return xs[0] ?? '';
  return `${xs.slice(0, -1).join(', ')} dan ${xs[xs.length - 1]}`;
}
export function kalimatBukti(b: readonly Bukti[]): string {
  const s = gabungKalimat(b.map(x => x.kalimat));
  return s ? `Kamu ${s}.` : '';
}

export function analisisTangkap(m: MasukanTangkap): HasilTangkap {
  const kosong: HasilTangkap = { keadaan: [], panduan: [], minat: [], aman: null };
  if (!m.setelan.aktif) return kosong;
  const d14 = geser(m.hariIni, -13);
  const d7 = geser(m.hariIni, -6);
  const jurnal = m.setelan.jurnal ? m.jurnal.filter(x => x.tgl >= d14) : [];
  const irama = m.setelan.irama ? m.irama.filter(x => x.tgl >= d14) : [];
  const forum = m.setelan.forum ? m.forum.filter(x => x.tgl >= d14) : [];
  const bantu = m.setelan.bantu ? m.bantu.filter(x => x.tgl >= d7) : [];

  const hasil: HasilTangkap = { keadaan: [], panduan: [], minat: [], aman: null };
  const amanJ = jurnal.filter(x => x.tgl >= d7 && adaSinyalBahaya(x.teks)).map(x => x.tgl).sort();
  hasil.aman = amanJ.length ? amanJ[amanJ.length - 1] : null;

  for (const tema of m.kamus) {
    const bukti: Bukti[] = [];
    const hariJ = new Map<string, string>();
    for (const x of jurnal) { const w = kataPertama(x.teks, tema); if (w && !hariJ.has(x.tgl)) hariJ.set(x.tgl, w); }
    const hariI = new Map<string, string>();
    for (const x of irama) { const w = kataPertama(x.teks, tema); if (w && !hariI.has(x.tgl)) hariI.set(x.tgl, w); }
    const kataF = forum.map(x => kataPertama(x.teks, tema)).find(Boolean) ?? null;
    const slugB = tema.jenis === 'keadaan' ? bantu.find(x => tema.slugBantu?.includes(x.slug))?.slug ?? null : null;

    if (tema.jenis === 'minat') {
      if (hariJ.size >= 2 || hariI.size >= 3) hasil.minat.push(tema.minat!);
      continue;
    }
    if (hariJ.size >= 2) {
      const w = [...hariJ.values()][0];
      bukti.push({ sumber: 'jurnal', chip: `Jurnal · ${hariJ.size}×`, kalimat: `menulis "${w}" di Jurnal ${hariJ.size} kali dalam dua minggu ini` });
    }
    if (slugB) {
      const lbl = m.labelBantu(slugB) ?? 'terkait';
      bukti.push({ sumber: 'bantu', chip: `Bantu · ${lbl}`, kalimat: `membuka panduan ${lbl} di Bantu` });
    }
    if (kataF) bukti.push({ sumber: 'forum', chip: 'Forum', kalimat: `bertanya soal "${kataF}" di Forum` });
    if (hariI.size >= 3) {
      const w = [...hariI.values()][0];
      bukti.push({ sumber: 'irama', chip: `Irama · ${hariI.size} hari`, kalimat: `menambahkan "${w}" di Irama Keseharian ${hariI.size} hari` });
    }
    if (!bukti.length) continue;
    (tema.jenis === 'keadaan' ? hasil.keadaan : hasil.panduan).push({ tema, bukti });
  }
  // Bukti terkuat lebih dulu: banyak sumber, lalu urutan kamus.
  hasil.keadaan.sort((a, b) => b.bukti.length - a.bukti.length);
  hasil.panduan.sort((a, b) => b.bukti.length - a.bukti.length);
  return hasil;
}

// ─── Pemuat teks (Jurnal dari server, sisanya dari perangkat) ────────────────
const cacheJurnal = new Map<string, { tgl: string; waktu: number; data: TeksHari[] }>();
const SEGAR_MS = 10 * 60 * 1000; // Jurnal yang baru ditulis ikut terbaca paling lambat 10 menit kemudian
const inflight = new Map<string, Promise<TeksHari[]>>();
function muatJurnal(idAnak: string, hariIni: string): Promise<TeksHari[]> {
  const c = cacheJurnal.get(idAnak);
  if (c && c.tgl === hariIni && Date.now() - c.waktu < SEGAR_MS) return Promise.resolve(c.data);
  const ada = inflight.get(idAnak);
  if (ada) return ada;
  const tgl = Array.from({ length: 14 }, (_, i) => geser(hariIni, -i));
  const p = getJurnalHariRentang(idAnak, tgl)
    .then(r => Object.entries(r).map(([t, j]) => ({ tgl: t, teks: j.cerita ?? '' })).filter(x => x.teks.trim()))
    .catch(() => [] as TeksHari[])
    .then(data => { cacheJurnal.set(idAnak, { tgl: hariIni, waktu: Date.now(), data }); inflight.delete(idAnak); return data; });
  inflight.set(idAnak, p);
  return p;
}
/** Setelah pengguna menyimpan Jurnal, panggil ini agar pembacaan berikutnya memuat ulang. */
export function segarkanJurnalTangkap(idAnak: string): void { cacheJurnal.delete(idAnak); }

function teksTerlihat(idAnak: string): TeksHari[] {
  const out: TeksHari[] = [];
  try {
    for (const [tgl, ids] of Object.entries(bacaCacheTerlihat(idAnak))) {
      for (const id of ids) if (id.startsWith(PREFIX_TULIS)) out.push({ tgl, teks: id.slice(PREFIX_TULIS.length) });
    }
  } catch { /* abaikan */ }
  return out;
}
function teksIrama(idAnak: string, hariIni: string): TeksHari[] {
  const out: TeksHari[] = [];
  for (let i = 0; i < 14; i++) {
    const tgl = geser(hariIni, -i);
    try {
      const s = bacaStoreHari(idAnak, tgl);
      // Hanya yang ditulis pengguna sendiri: bukan saran Rekah dan bukan dari panduan/rekomendasi berlabel.
      for (const it of Object.values(s.extra).flat()) if (!it.id.startsWith(AWALAN_REKAH) && !it.labelSumber) out.push({ tgl, teks: it.t });
      for (const kg of Object.values(s.addedKeg).flat()) {
        const dariRekah = (kg.wk && !/^\d/.test(kg.wk)) || (kg.lb && kg.lb !== 'Momen sehari-hari');
        if (!dariRekah) out.push({ tgl, teks: kg.nm });
      }
    } catch { /* abaikan */ }
  }
  return out;
}

// ─── Hook ────────────────────────────────────────────────────────────────────
interface HariTangkap { tgl: string; tema: string | null; jawab?: 'ya' | 'bukan' }

export interface TangkapRekah {
  setelan: SetelanTangkap;
  /** Satu tema keadaan untuk ditanyakan hari ini (null bila tidak ada / sudah dijawab). */
  tanya: Tangkapan | null;
  /** Jawaban hari ini — dipakai untuk menampilkan konfirmasi setelah "Ya, catat". */
  jawabanHariIni: { tema: TemaTangkap; jawab: 'ya' | 'bukan' } | null;
  panduan: Tangkapan[];
  minat: string[];
  aman: string | null;
  jawabYa: () => TemaTangkap | null;
  jawabBukan: () => void;
  tutupAman: () => void;
}

export function useTangkapRekah(idAnak: string, opsi: {
  kamus: TemaTangkap[]; aktifTag: readonly TagPenyesuaian[]; labelBantu: (slug: string) => string | null;
  bolehPanduan?: (slug: string) => boolean;
}): TangkapRekah {
  const hariIni = localISO(new Date());
  const [versi, setVersi] = useState(0);
  const [jurnal, setJurnal] = useState<TeksHari[]>(() => cacheJurnal.get(idAnak)?.data ?? []);
  useEffect(() => {
    let batal = false;
    muatJurnal(idAnak, hariIni).then(d => { if (!batal) setJurnal(d); });
    const h = (e: Event) => { const d = String((e as CustomEvent).detail ?? ''); if (d.endsWith(`_${idAnak}`) || d.includes(idAnak)) setVersi(v => v + 1); };
    window.addEventListener(EVENT, h);
    window.addEventListener('rekah-hari-ubah', h);
    return () => { batal = true; window.removeEventListener(EVENT, h); window.removeEventListener('rekah-hari-ubah', h); };
  }, [idAnak, hariIni]);

  const setelan = useMemo(() => bacaSetelanTangkap(idAnak), [idAnak, versi]); // eslint-disable-line react-hooks/exhaustive-deps
  const kunciAktif = opsi.aktifTag.join(',');
  const hasil = useMemo(() => analisisTangkap({
    hariIni, setelan, kamus: opsi.kamus, labelBantu: opsi.labelBantu,
    jurnal: [...jurnal, ...teksTerlihat(idAnak)],
    irama: teksIrama(idAnak, hariIni),
    forum: baca<TeksHari[]>(k.forum(idAnak), []),
    bantu: baca<{ slug: string; tgl: string }[]>(k.bantu(idAnak), []),
  }), [idAnak, hariIni, jurnal, setelan, opsi.kamus, versi]); // eslint-disable-line react-hooks/exhaustive-deps

  const bukan = useMemo(() => bacaBukan(idAnak), [idAnak, versi]); // eslint-disable-line react-hooks/exhaustive-deps
  const kandidat = useMemo(() => {
    const aktif = new Set(kunciAktif.split(',').filter(Boolean));
    return hasil.keadaan.filter(t => !(bukan[t.tema.id] && bukan[t.tema.id] >= hariIni) && !aktif.has(t.tema.tag!));
  }, [hasil, bukan, kunciAktif, hariIni]);

  const hari = useMemo(() => baca<HariTangkap | null>(k.hari(idAnak), null), [idAnak, versi]); // eslint-disable-line react-hooks/exhaustive-deps
  const hariAktif = hari && hari.tgl === hariIni ? hari : null;
  const tanya = hariAktif
    ? (hariAktif.jawab ? null : kandidat.find(t => t.tema.id === hariAktif.tema) ?? null)
    : kandidat[0] ?? null;
  useEffect(() => {
    if (!hariAktif && tanya) tulis(k.hari(idAnak), { tgl: hariIni, tema: tanya.tema.id } as HariTangkap);
  }, [hariAktif, tanya, idAnak, hariIni]);

  const jawabHari = hariAktif?.jawab ?? null;
  const temaHari = hariAktif?.tema ?? null;
  const jawabanHariIni = useMemo(() => {
    if (!jawabHari || !temaHari) return null;
    const t = opsi.kamus.find(x => x.id === temaHari);
    return t ? { tema: t, jawab: jawabHari } : null;
  }, [jawabHari, temaHari, opsi.kamus]);

  const jawabYa = useCallback((): TemaTangkap | null => {
    if (!tanya) return null;
    tulis(k.hari(idAnak), { tgl: hariIni, tema: tanya.tema.id, jawab: 'ya' } as HariTangkap);
    return tanya.tema;
  }, [tanya, idAnak, hariIni]);
  const jawabBukan = useCallback(() => {
    if (!tanya) return;
    tulis(k.bukan(idAnak), { ...bacaBukan(idAnak), [tanya.tema.id]: geser(hariIni, 14) });
    tulis(k.hari(idAnak), { tgl: hariIni, tema: tanya.tema.id, jawab: 'bukan' } as HariTangkap);
  }, [tanya, idAnak, hariIni]);
  const amanTutup = baca<string>(k.aman(idAnak), '');
  const aman = hasil.aman && hasil.aman > amanTutup ? hasil.aman : null;
  const tutupAman = useCallback(() => { if (hasil.aman) tulis(k.aman(idAnak), hasil.aman); }, [hasil.aman, idAnak]);

  const boleh = opsi.bolehPanduan;
  const panduan = useMemo(() => {
    const dibukaBaru = new Set(baca<{ slug: string; tgl: string }[]>(k.bantu(idAnak), []).filter(x => x.tgl >= geser(hariIni, -6)).map(x => x.slug));
    return hasil.panduan.filter(t => (boleh ? boleh(t.tema.panduan!) : true) && !dibukaBaru.has(t.tema.panduan!)).slice(0, 1);
  }, [hasil, boleh, idAnak, hariIni]);

  return { setelan, tanya, jawabanHariIni, panduan, minat: hasil.minat, aman, jawabYa, jawabBukan, tutupAman };
}

/** Tangkapan lengkap untuk satu anak: membaca keadaan aktif, katalog Bantu, kamus admin, lalu
 *  "Ya, catat" langsung menambah keadaan ke Kehidupan Keluarga. Dipakai Rekomendasi & lonceng. */
export function useTangkapLengkap(idAnak: string) {
  const store = useKehidupanStore(idAnak);
  const peta = usePetaStore(idAnak);
  const katalog = useBantuKatalog();
  const { usiaBulan } = useChildProfile();
  const rows = useAksiKondisi('kamus_kata_kunci');
  const kamus = useMemo(() => terapkanKamusAdmin(rows), [rows]);
  const aktifTag = useMemo(() => [...store.aktif.map(x => x.tag), ...tagsDariPeta(peta.jawaban)], [store.aktif, peta.jawaban]);
  const labelBantu = useCallback((slug: string) => katalog.find(x => x.slug === slug)?.label ?? null, [katalog]);
  const bolehPanduan = useCallback((slug: string) => { const s = katalog.find(x => x.slug === slug); return !!s && cocokUsiaBantu(s, usiaBulan ?? null); }, [katalog, usiaBulan]);
  const t = useTangkapRekah(idAnak, { kamus, aktifTag, labelBantu, bolehPanduan });
  const { jawabYa: jawab } = t;
  const jawabYa = useCallback(() => {
    const tema = jawab();
    if (tema?.tag && tema.bidang && tema.judulKeadaan) {
      store.tambah({ bidang: tema.bidang, judul: tema.judulKeadaan, sejak: 'baru', tag: tema.tag, catatan: COPY_TANGKAP.dicatatDari });
    }
    return tema;
  }, [jawab, store]);
  return { ...t, jawabYa };
}

export const COPY_TANGKAP = {
  kicker: 'Rekah menangkap…',
  benar: 'Benar begitu?',
  ya: 'Ya, catat',
  bukan: 'Bukan',
  catatanBukan: '"Bukan": Rekah tidak menanyakan ini lagi selama 2 minggu.',
  tercatat: (j: string) => `Tercatat: ${j}`,
  tercatatIsi: 'Saran Rekah ikut menyesuaikan. Tersimpan di Kehidupan Keluarga.',
  ubah: 'Ubah atau hapus',
  dicatatDari: 'Dicatat dari Rekah menangkap…',
  aman: {
    kicker: 'Untuk dirimu',
    judul: 'Sepertinya hari-harimu sedang sangat berat',
    isi: 'Terima kasih sudah menuliskannya. Kamu tidak perlu menanggungnya sendiri. Bicara dengan orang yang kamu percaya, atau hubungi layanan berikut.',
    konsulJudul: 'Konsultasi online dengan Psikolog Fitri Effendy',
    konsulSub: 'Video call · 1 jam per sesi',
    konsulTombol: 'Buat janji lewat WhatsApp',
    konsulPesan: 'Halo Psikolog Fitri Effendy, saya ingin berkonsultasi tentang keadaan saya sebagai orang tua.',
    konsulCatatan: 'Layanan berbayar terpisah · bukan layanan darurat · tidak menggantikan pemeriksaan atau diagnosis medis.',
    panduan: 'Buka panduan Saya kehilangan sabar',
    tutup: 'Tutup',
    catatan: 'Muncul karena ada kata yang menyinggung keselamatan di Jurnal. Tidak dijadikan label dan tidak disimpan sebagai keadaan.',
    lonceng: 'Rekah ingin menemanimu',
    loncengIsi: 'Ada yang kamu tulis di Jurnal yang membuat Rekah ingin memastikan kamu punya dukungan.',
    lihat: 'Lihat dukungan',
  },
  setelan: {
    judul: 'Saran dari Rekah',
    toggle: 'Biarkan Rekah membaca catatanku untuk saran',
    ket: 'Rekah mencari kata kunci, misalnya "bangun malam" atau "GTM", lalu bertanya dulu sebelum mencatat apa pun. Tulisanmu tidak dikirim ke luar akunmu dan tidak dibaca orang lain.',
    aktif: 'Aktif',
    sumber: {
      jurnal: ['Jurnal', 'Tulisan harian dan catatan yang terlihat, 14 hari terakhir.'],
      bantu: ['Bantu', 'Topik yang kamu buka, termasuk "Saya ingin…", 7 hari terakhir.'],
      forum: ['Forum', 'Pertanyaan yang kamu tulis sendiri, 14 hari terakhir.'],
      irama: ['Irama Keseharian', 'Kegiatan yang kamu tambahkan sendiri, 14 hari terakhir.'],
    } as Record<'jurnal' | 'bantu' | 'forum' | 'irama', [string, string]>,
    bukanJudul: 'Yang pernah kamu jawab "Bukan"',
    sampai: (tgl: string) => `sampai ${tgl}`,
    tanyaLagi: 'Tanya lagi',
    butuhJudul: 'Yang paling ingin dibantu',
    butuhKet: 'Rekah mendahulukan halaman rekomendasi yang sesuai pilihanmu.',
  },
};
