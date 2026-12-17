// =============================================================
// rekomendasiData — isi kartu "Rekomendasi dari Rekah" (Phase 62).
// Empat halaman, yang kosong tidak ditampilkan:
//   keadaan — panduan Bantu untuk keadaan yang dicatat + percobaan seminggu yang berjalan (maks. 2)
//   minggu  — Ajakan minggu ini (dulu kartu tersendiri di Beranda; Phase 63)
//   bekal   — satu Ajak Main + satu Wawasan Tumbuh yang belum ada di rencana hari ini ("Ganti" mengacak)
//   rumah   — satu butir penting Persiapan rumah yang belum dicentang, sesuai usia
//   diri    — "Isi tangkimu dulu" bila energi dicatat terbatas / cek diri hari ini banyak "Belum"
// Kebiasaan Baik tidak di sini: sudah tampil di Irama Keseharian.
// Copy DRAF — menunggu tinjauan Psikolog Fitri Effendy.
// =============================================================
import { useCallback, useMemo, useState } from 'react';
import { useKehidupanStore, usePetaStore, useParameterPenyesuaian, tagsDariPeta } from './kehidupanData';
import type { TagPenyesuaian } from './kehidupanData';
import { useChildProfile } from '../beranda-usia/useChildProfile';
import { useLearningStrategies } from '../../context/LearningStrategiesContext';
import { useKnowledgeLibrary } from '../../context/KnowledgeLibraryContext';
import { kurasiMainBersama, kurasiWawasan, domainMinat, domainDiamati, AWALAN_REKAH, jenisSaranRekah } from './kurasiPapan';
import { useIdPenyetir } from './terlihatData';
import { bacaStoreHari } from './dayPlanData';
import type { Waktu } from './dayPlanData';
import { useAkarStateSync } from '../akar-keluarga/state';
import type { NilaiAkar } from '../akar-keluarga/content';
import { ajakanMingguIni } from '../bantu/AjakanMingguIni';
import { alergenHindariDariPeta, bahasaRumahDariPeta } from './kontenMetadata';
import { localISO } from './rencanaData';
import { useBantuKatalog, cocokUsiaBantu } from '../bantu/bantuKatalog';
import { bacaCoba, LAMA_HARI } from '../bantu/cobaSeminggu';
import { itemPersiapanRuang, mulaiDariSini } from './persiapanRuangan';
import { useAksiKondisi } from './aksiKondisiStore';
import { IDE_TENANG } from './rawatDiriData';

export type KunciHalaman = 'keadaan' | 'minggu' | 'bekal' | 'rumah' | 'diri';
export type JenisKartu = 'bantu' | 'coba' | 'ajakan' | 'rumah' | 'diri' | 'main' | 'wawasan';

export interface KartuRekom {
  kunci: string;
  jenis: JenisKartu;
  kicker: string;
  judul: string;
  isi?: string;
  alasan: string;
  cta: { label: string; to: string };
  /** Percobaan seminggu: hari ke-n (1–7). */
  hariKe?: number;
  /** Ajakan minggu ini: tombol utama memasukkan ke planner hari ini. */
  planner?: { slot: Waktu; nm: string; detail: string };
  /** Ajak Main / Wawasan: bisa dijadwalkan & diganti. */
  jadwal?: { tipe: 'main' | 'buku'; idSaran: string };
}

export interface HalamanRekom { kunci: KunciHalaman; judul: string; sub: string; ringkas: string; kartu: KartuRekom[] }

export const COPY_REKOM = {
  label: 'Rekomendasi dari Rekah',
  judulSampul: (n: number, nama: string) => `${n} saran untuk ${nama} hari ini`,
  lihat: (n: number) => (n > 1 ? `Lihat ${n} halaman` : 'Lihat'),
  kosongJudul: 'Belum ada saran untuk hari ini',
  kosongIsi: 'Ceritakan apa yang sedang berubah di keluarga, supaya Rekah bisa memilih yang pas.',
  kosongCta: 'Isi Kehidupan Keluarga',
  semuaDitutup: 'Sudah semua untuk hari ini',
  semuaDitutupIsi: 'Rekomendasi baru muncul lagi besok.',
  dariN: (i: number, n: number) => `${i} dari ${n}`,
  berikutnya: (j: string) => `Berikutnya: ${j}`,
  selesai: 'Selesai',
  geser: 'Geser ke samping untuk halaman berikutnya',
  tutup: 'Tutup',
  tidakSekarang: 'Tidak sekarang',
  ganti: 'Ganti',
  jadwalkan: 'Jadwalkan',
  halaman: {
    keadaan: { judul: 'Untuk keadaanmu', sub: 'Dari yang kamu catat di Kehidupan Keluarga.' },
    minggu: { judul: 'Minggu ini', sub: 'Satu ajakan kecil, berganti tiap Senin.' },
    bekal: { judul: 'Dari Bekal', sub: 'Belum ada di rencana hari ini. Tidak cocok? Ketuk Ganti.' },
    rumah: { judul: 'Untuk rumahmu', sub: 'Butir penting yang belum dicentang.' },
    diri: { judul: 'Untuk dirimu', sub: 'Karena energimu sedang terbatas.' },
  } as Record<KunciHalaman, { judul: string; sub: string }>,
};

const BANTU = '/dashboard/tier2/bantu';
const BEKAL = '/dashboard/tier2/bekal';
const KELOLA = '/dashboard/tier2/kelola';

/** Keadaan keluarga → panduan Bantu (dicoba berurutan; dipakai yang cocok usia). */
const TAG_KE_BANTU: Partial<Record<TagPenyesuaian, string[]>> = {
  tidur: ['sulit_tidur'],
  kurang_nyaman: ['tumbuh_gigi'],
  energi_caregiver: ['merasa_terkuras'],
  kembali_kerja: ['tidak_mau_ditinggal', 'lebih_dekat'],
};

const kunciTutup = (idAnak: string, tgl: string) => `rekah_rekom_tutup_${idAnak}_${tgl}`;
const kunciCekDiri = (idAnak: string, tgl: string) => `rekah_cekdiri_${idAnak}_${tgl}`;
function bacaJson<T>(k: string, cadangan: T): T {
  try { const r = localStorage.getItem(k); return r ? (JSON.parse(r) as T) : cadangan; } catch { return cadangan; }
}
const hariDiantara = (a: string, b: string) => Math.round((new Date(`${b}T12:00:00`).getTime() - new Date(`${a}T12:00:00`).getTime()) / 86400000);
const tambahHari = (iso: string, n: number) => { const d = new Date(`${iso}T12:00:00`); d.setDate(d.getDate() + n); return localISO(d); };

export function useRekomendasiRekah(idAnak: string, aktifProp?: readonly { tag: TagPenyesuaian; judul?: string }[]) {
  const store = useKehidupanStore(idAnak);
  const peta = usePetaStore(idAnak);
  const param = useParameterPenyesuaian(idAnak);
  const { usiaBulan, profile } = useChildProfile();
  const { publishedActivities } = useLearningStrategies();
  const { publishedCards } = useKnowledgeLibrary();
  const katalogBantu = useBantuKatalog();
  const aksiPersiapan = useAksiKondisi('persiapan_rumah');
  const idPenyetir = useIdPenyetir(idAnak); // yang terlihat di Jurnal ≤21 hari — sama dengan planner
  const [akar] = useAkarStateSync(idAnak);
  const nilaiFokus = (akar.nilai as NilaiAkar[] | undefined) ?? [];
  const hariIni = localISO(new Date());
  const nama = (profile as { namaAnak?: string } | undefined)?.namaAnak || 'si kecil';

  const [tutup, setTutup] = useState<string[]>(() => bacaJson(kunciTutup(idAnak, hariIni), [] as string[]));
  const tutupKartu = useCallback((kunci: string) => {
    setTutup(prev => {
      const baru = [...prev, kunci];
      try { localStorage.setItem(kunciTutup(idAnak, hariIni), JSON.stringify(baru)); } catch { /* abaikan */ }
      return baru;
    });
  }, [idAnak, hariIni]);
  const [gantiMain, setGantiMain] = useState<string[]>([]);
  const [gantiWt, setGantiWt] = useState<string[]>([]);

  const sumberAktif = aktifProp ?? store.aktif;
  const kunciAktif = JSON.stringify(sumberAktif.map(k => [k.tag, k.judul]));
  const kunciPeta = JSON.stringify(peta.jawaban);
  const kunciParam = JSON.stringify(param);
  const kunciPenyetir = idPenyetir.join(',');
  const kunciFokus = nilaiFokus.join(',');

  const halaman = useMemo<HalamanRekom[]>(() => {
    const out: HalamanRekom[] = [];
    const tagPeta = tagsDariPeta(peta.jawaban);
    const judulTag = new Map<TagPenyesuaian, string>();
    for (const k of sumberAktif) if (k.judul && !judulTag.has(k.tag)) judulTag.set(k.tag, k.judul);
    const semuaTag = [...new Set<TagPenyesuaian>([...sumberAktif.map(k => k.tag), ...tagPeta])];

    // ── 1. Untuk keadaanmu ──
    const keadaan: KartuRekom[] = [];
    for (const c of bacaCoba(idAnak)) {
      if (c.rasa) continue;
      const n = hariDiantara(c.mulai, hariIni) + 1;
      if (n < 1 || n > LAMA_HARI) continue;
      keadaan.push({
        kunci: `coba:${c.slug}:${c.mulai}`, jenis: 'coba', kicker: `Sedang dicoba · hari ke-${n} dari ${LAMA_HARI}`, judul: c.label,
        isi: 'Lihat lagi langkah-langkahnya untuk hari ini.', alasan: 'Kamu sedang mencoba panduan ini selama seminggu.',
        cta: { label: 'Lihat langkahnya', to: `${BANTU}?situasi=${c.slug}` }, hariKe: n,
      });
    }
    const ajakan = ajakanMingguIni(usiaBulan ?? null, nilaiFokus);
    // Ajakan minggu ini sudah membawa "Lebih dekat" → panduan itu tidak diulang di Untuk keadaanmu.
    const sudahSlug = new Set([...keadaan.map(k => k.kunci.split(':')[1]), ...(ajakan ? ['lebih_dekat'] : [])]);
    for (const tag of semuaTag) {
      for (const slug of TAG_KE_BANTU[tag] ?? []) {
        if (sudahSlug.has(slug)) break;
        const s = katalogBantu.find(x => x.slug === slug);
        if (!s || !cocokUsiaBantu(s, usiaBulan ?? null)) continue;
        sudahSlug.add(slug);
        const jt = judulTag.get(tag);
        keadaan.push({
          kunci: `bantu:${slug}`, jenis: 'bantu', kicker: 'Bantu · panduan', judul: s.label, isi: s.ringkas,
          alasan: jt ? `Karena kamu mencatat: ${jt.charAt(0).toLowerCase()}${jt.slice(1)}.` : 'Karena keadaan keluarga yang kamu isi.',
          cta: { label: 'Buka panduan', to: `${BANTU}?situasi=${slug}` },
        });
        break;
      }
    }
    const keadaanTampil = keadaan.filter(k => !tutup.includes(k.kunci)).slice(0, 2);
    if (keadaanTampil.length) out.push({ kunci: 'keadaan', ...COPY_REKOM.halaman.keadaan, ringkas: keadaanTampil.map(k => k.judul).join(' · '), kartu: keadaanTampil });

    // ── 1b. Minggu ini (Ajakan minggu ini) ──
    if (ajakan && !tutup.includes(`ajakan:${ajakan.id}`)) {
      const judul = ajakan.judul.replace('{nama}', nama);
      const amati = ajakan.jenis === 'amati';
      const fokus = ajakan.nilai.filter(n => nilaiFokus.includes(n));
      out.push({
        kunci: 'minggu', ...COPY_REKOM.halaman.minggu, ringkas: judul,
        kartu: [{
          kunci: `ajakan:${ajakan.id}`, jenis: 'ajakan', kicker: `Ajakan minggu ini · ${amati ? 'Lebih memahami' : 'Lebih dekat'}`, judul, isi: ajakan.detail,
          alasan: fokus.length ? `Sesuai nilai fokus keluargamu (${fokus.join(', ')}) dan usia ${nama}.` : `Sesuai usia ${nama}.`,
          planner: { slot: ajakan.slot, nm: judul, detail: ajakan.detail },
          cta: amati ? { label: 'Mulai amati', to: `${KELOLA}?tab=jurnal&amati=1` } : { label: 'Lihat panduan', to: `${BANTU}?situasi=lebih_dekat` },
        }],
      });
    }

    // ── 2. Dari Bekal ── (pilihan untuk besok, menghindari pilihan papan hari ini)
    if (usiaBulan != null) {
      const minat = domainMinat(peta.jawaban['a_main'] ?? []);
      const diamati = domainDiamati(idPenyetir);
      const dasar = { idAnak, usiaBulan, diamati, param };
      // Yang sudah ada di planner hari ini: saran Rekah yang sudah ditandai + judul tambahan pengguna.
      const toko = bacaStoreHari(idAnak, hariIni);
      const extra = Object.values(toko.extra).flat();
      const sudahAda = new Set(extra.filter(e => !e.id.startsWith(AWALAN_REKAH)).map(e => e.t.trim().toLowerCase()));
      const diPapan = new Set(extra.filter(e => !!jenisSaranRekah(e.id)).map(e => e.id));
      const digantiPapan = toko.diganti ?? [];
      const hindariAlergen = alergenHindariDariPeta(peta.jawaban);
      const dwibahasa = bahasaRumahDariPeta(peta.jawaban).dwibahasa;
      const besok = tambahHari(hariIni, 1);
      // Pilihan planner hari ini dihitung dengan masukan yang sama dengan papan, lalu dihindari.
      const mainHariIni = kurasiMainBersama({ ...dasar, tanggal: hariIni, kegiatan: publishedActivities, minat, minatLabel: peta.jawaban['a_main'] ?? [], hindariAlergen, dwibahasa, sudahAda, hindari: new Set(digantiPapan) })[0];
      const wtHariIni = kurasiWawasan({ ...dasar, tanggal: hariIni, kartu: publishedCards, sudahAda, hindari: new Set(digantiPapan) })[0];
      const bekal: KartuRekom[] = [];
      const main = kurasiMainBersama({ ...dasar, tanggal: besok, kegiatan: publishedActivities, minat, minatLabel: peta.jawaban['a_main'] ?? [], hindariAlergen, dwibahasa,
        sudahAda, hindari: new Set([...(mainHariIni ? [mainHariIni.id] : []), ...diPapan, ...gantiMain]) })[0];
      if (main && !tutup.includes(`main:${main.id}`)) {
        const a = publishedActivities.find(x => `rk-${x.id}` === main.id);
        bekal.push({
          kunci: `main:${main.id}`, jenis: 'main', kicker: a?.durasiMenit ? `Ajak Main · ${a.durasiMenit} menit` : 'Ajak Main', judul: main.t,
          isi: a?.tujuan || a?.deskripsi || '', alasan: main.alasan ?? 'Dipilih Rekah sesuai usia anak.',
          cta: { label: 'Buka di Bekal', to: `${BEKAL}?tab=ajak-main` }, jadwal: { tipe: 'main', idSaran: main.id },
        });
      }
      const wt = kurasiWawasan({ ...dasar, tanggal: besok, kartu: publishedCards, sudahAda, hindari: new Set([...(wtHariIni ? [wtHariIni.item.id] : []), ...diPapan, ...gantiWt]) })[0];
      if (wt && !tutup.includes(`wt:${wt.item.id}`)) {
        bekal.push({
          kunci: `wt:${wt.item.id}`, jenis: 'wawasan', kicker: 'Wawasan Tumbuh · bacaan', judul: wt.item.t,
          alasan: wt.item.alasan ?? 'Dipilih Rekah sesuai usia anak.',
          cta: { label: 'Baca', to: `${BEKAL}?tab=wawasan-tumbuh` }, jadwal: { tipe: 'buku', idSaran: wt.item.id },
        });
      }
      if (bekal.length) out.push({ kunci: 'bekal', ...COPY_REKOM.halaman.bekal, ringkas: bekal.map(k => (k.jenis === 'main' ? 'Ajak Main' : 'Wawasan')).join(' · '), kartu: bekal });
    }

    // ── 3. Untuk rumahmu ──
    const ada = peta.jawaban['r_persiapan_ada'] ?? [];
    const masuk = peta.jawaban['r_persiapan_masuk'] ?? [];
    const persiapan = itemPersiapanRuang(usiaBulan ?? null, aksiPersiapan)
      .filter(it => ![it.judul, it.judulLama].some(j => !!j && (ada.includes(j) || masuk.includes(j))));
    const butir = mulaiDariSini(persiapan, () => false, peta.jawaban['r_aman'] ?? [], 4).find(it => !tutup.includes(`rumah:${it.id}`));
    if (butir) {
      out.push({
        kunci: 'rumah', ...COPY_REKOM.halaman.rumah, ringkas: butir.judul,
        kartu: [{
          kunci: `rumah:${butir.id}`, jenis: 'rumah', kicker: 'Persiapan rumah · penting', judul: butir.judul, isi: butir.kenapa,
          alasan: usiaBulan != null ? 'Belum dicentang, dan cocok untuk usia anak saat ini.' : 'Belum dicentang.',
          cta: { label: 'Lihat di Persiapan rumah', to: `${KELOLA}?tab=keluarga&bagian=rumah` },
        }],
      });
    }

    // ── 4. Untuk dirimu ──
    const cek = bacaJson<Record<string, string>>(kunciCekDiri(idAnak, hariIni), {});
    const banyakBelum = Object.values(cek).filter(v => v === 'belum').length >= 2;
    const energi = semuaTag.includes('energi_caregiver');
    if ((energi || banyakBelum) && !tutup.includes('diri:isi-tangki')) {
      const ide = IDE_TENANG[(new Date(`${hariIni}T12:00:00`).getDate()) % IDE_TENANG.length];
      out.push({
        kunci: 'diri', ...COPY_REKOM.halaman.diri, sub: energi ? COPY_REKOM.halaman.diri.sub : 'Dari cek diri hari ini.', ringkas: 'Isi tangkimu dulu',
        kartu: [{
          kunci: 'diri:isi-tangki', jenis: 'diri', kicker: 'Untuk dirimu', judul: 'Isi tangkimu dulu', isi: `Satu ide hari ini: ${ide.judul.toLowerCase()}. ${ide.ket}`,
          alasan: energi ? 'Karena kamu mencatat: energi sedang terbatas.' : 'Karena cek diri hari ini banyak yang belum.',
          cta: { label: 'Buka di Caregiver', to: `${KELOLA}?tab=keluarga&bagian=caregiver` },
        }],
      });
    }
    return out;
  }, [idAnak, hariIni, usiaBulan, publishedActivities, publishedCards, katalogBantu, aksiPersiapan, tutup, gantiMain, gantiWt, kunciAktif, kunciPeta, kunciParam, kunciPenyetir, kunciFokus, nama]); // eslint-disable-line react-hooks/exhaustive-deps

  const ganti = useCallback((k: KartuRekom) => {
    if (!k.jadwal) return;
    if (k.jadwal.tipe === 'main') setGantiMain(g => [...g, k.jadwal!.idSaran]);
    else setGantiWt(g => [...g, k.jadwal!.idSaran]);
  }, []);

  const jumlah = halaman.reduce((n, h) => n + h.kartu.length, 0);
  return { halaman, jumlah, nama, tutupKartu, ganti, adaDitutup: tutup.length > 0 };
}
