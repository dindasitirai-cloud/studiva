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
import { useTangkapLengkap, kalimatBukti, COPY_TANGKAP } from './tangkapData';
import type { Tangkapan, TemaTangkap } from './tangkapData';
import { bacaButuh, OPSI_BUTUH } from '../rekah-onboarding/butuh';
import { useKenaliRekah, terapkanKenaliAdmin, COPY_KENALI } from '../kenali/kenaliData';
import type { FiturRekah, KonteksKenali } from '../kenali/kenaliKatalog';
import type { IdButuh } from '../rekah-onboarding/butuh';

export type KunciHalaman = 'keadaan' | 'kenali' | 'minggu' | 'bekal' | 'rumah' | 'diri';
export type JenisKartu = 'bantu' | 'coba' | 'ajakan' | 'rumah' | 'diri' | 'main' | 'wawasan' | 'tangkap' | 'tercatat' | 'aman' | 'kenali';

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
  /** Rekah menangkap… (Phase 64): kartu tanya Ya/Bukan, konfirmasi setelah "Ya", atau kartu dukungan. */
  tangkap?: Tangkapan;
  tercatat?: TemaTangkap;
  /** Kenali Rekah (Phase 65): fitur yang belum pernah dibuka. */
  fitur?: FiturRekah;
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
    kenali: COPY_KENALI.halaman,
    keadaanTangkap: { judul: 'Untuk keadaanmu', sub: 'Dari yang kamu catat, dan yang Rekah tangkap dari catatanmu.' },
    minggu: { judul: 'Minggu ini', sub: 'Satu ajakan kecil, berganti tiap Senin.' },
    bekal: { judul: 'Dari Bekal', sub: 'Belum ada di rencana hari ini. Tidak cocok? Ketuk Ganti.' },
    rumah: { judul: 'Untuk rumahmu', sub: 'Butir penting yang belum dicentang.' },
    diri: { judul: 'Untuk dirimu', sub: 'Karena energimu sedang terbatas.' },
  } as Record<KunciHalaman | 'keadaanTangkap', { judul: string; sub: string }>,
};

const BANTU = '/dashboard/tier2/bantu';
const BEKAL = '/dashboard/tier2/bekal';
const KELOLA = '/dashboard/tier2/kelola';

/** Keadaan keluarga → panduan Bantu (dicoba berurutan; dipakai yang cocok usia). */
const TAG_KE_BANTU: Partial<Record<TagPenyesuaian, string[]>> = {
  tidur: ['sulit_tidur'],
  kurang_nyaman: ['tidak_enak_badan', 'tumbuh_gigi'],
  energi_caregiver: ['merasa_terkuras'],
  kembali_kerja: ['tidak_mau_ditinggal', 'lebih_dekat'],
  // Phase 64: 12–35 bln → Susah berpindah; 3–6 th → Sulit berhenti; bayi → Lebih dekat.
  transisi: ['susah_berpindah', 'sulit_berhenti', 'lebih_dekat'],
  perubahan_ritme: ['perubahan_di_rumah'],
};
/** Keadaan yang judulnya menyebut gigi → panduan tumbuh gigi lebih dulu. */
const urutanBantu = (tag: TagPenyesuaian, judul?: string): string[] => {
  const d = TAG_KE_BANTU[tag] ?? [];
  return tag === 'kurang_nyaman' && judul && /gigi/i.test(judul) ? ['tumbuh_gigi', ...d.filter(x => x !== 'tumbuh_gigi')] : d;
};
/** Pilihan "Yang paling ingin dibantu" (onboarding/Profil) → halaman yang didahulukan. */
const BUTUH_KE_HALAMAN: Record<IdButuh, KunciHalaman> = {
  main: 'bekal', wawasan: 'bekal', kebiasaan: 'minggu', planner: 'minggu', jurnal: 'minggu', ibu: 'diri', bimbingan: 'keadaan',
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
  const tg = useTangkapLengkap(idAnak);
  const butuh = useMemo(() => bacaButuh(idAnak), [idAnak]);
  const nilaiFokus = (akar.nilai as NilaiAkar[] | undefined) ?? [];
  const hariIni = localISO(new Date());
  const nama = (profile as { namaAnak?: string } | undefined)?.namaAnak || 'si kecil';
  // Phase 65: Kenali Rekah — satu fitur yang belum pernah dibuka per hari.
  const aksiKenali = useAksiKondisi('kenali_fitur');
  const katalogKenali = useMemo(() => terapkanKenaliAdmin(aksiKenali), [aksiKenali]);
  const tagKenali = [...new Set([...(aktifProp ?? store.aktif).map(k => k.tag), ...tagsDariPeta(peta.jawaban)])].join(',');
  const konteksKenali = useMemo<KonteksKenali>(() => ({
    usiaBulan: usiaBulan ?? null,
    tags: tagKenali ? (tagKenali.split(',') as TagPenyesuaian[]) : [],
    nilaiFokus: nilaiFokus as string[],
    peta: (id, v) => (peta.jawaban[id] ?? []).includes(v),
    jawaban: id => peta.jawaban[id] ?? [],
  }), [usiaBulan, tagKenali, nilaiFokus.join(','), JSON.stringify(peta.jawaban)]); // eslint-disable-line react-hooks/exhaustive-deps
  const labelButuh = useCallback((b: IdButuh) => OPSI_BUTUH.find(o => o.id === b)?.label ?? b, []);
  const kenali = useKenaliRekah(idAnak, { katalog: katalogKenali, butuh, konteks: konteksKenali, labelButuh });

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
      for (const slug of urutanBantu(tag, judulTag.get(tag))) {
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
    // Phase 64: Rekah menangkap… — dukungan, pertanyaan Ya/Bukan, konfirmasi, dan panduan dari kata kunci.
    const khusus: KartuRekom[] = [];
    if (tg.aman) {
      khusus.push({ kunci: `aman:${tg.aman}`, jenis: 'aman', kicker: COPY_TANGKAP.aman.kicker, judul: COPY_TANGKAP.aman.judul,
        isi: COPY_TANGKAP.aman.loncengIsi, alasan: 'Dari tulisanmu di Jurnal. Tidak disimpan sebagai keadaan.', cta: { label: COPY_TANGKAP.aman.lihat, to: '' } });
    }
    if (tg.tanya) {
      khusus.push({ kunci: `tangkap:${tg.tanya.tema.id}`, jenis: 'tangkap', kicker: COPY_TANGKAP.kicker, judul: tg.tanya.tema.tanya!(nama),
        isi: kalimatBukti(tg.tanya.bukti), alasan: '', cta: { label: COPY_TANGKAP.ya, to: '' }, tangkap: tg.tanya });
    } else if (tg.jawabanHariIni?.jawab === 'ya' && !tutup.includes(`tercatat:${tg.jawabanHariIni.tema.id}`)) {
      const t = tg.jawabanHariIni.tema;
      khusus.push({ kunci: `tercatat:${t.id}`, jenis: 'tercatat', kicker: '', judul: COPY_TANGKAP.tercatat(t.judulKeadaan ?? t.label),
        isi: COPY_TANGKAP.tercatatIsi, alasan: '', cta: { label: COPY_TANGKAP.ubah, to: `${KELOLA}?tab=keluarga&bagian=${t.bidang === 'peristiwa' ? 'anak' : t.bidang ?? 'anak'}` }, tercatat: t });
    }
    for (const p of tg.panduan) {
      const slug = p.tema.panduan!;
      if (sudahSlug.has(slug)) continue;
      const s = katalogBantu.find(x => x.slug === slug);
      if (!s) continue;
      sudahSlug.add(slug);
      keadaan.unshift({ kunci: `bantu:${slug}`, jenis: 'bantu', kicker: 'Bantu · panduan', judul: s.label, isi: s.ringkas,
        alasan: kalimatBukti(p.bukti.slice(0, 1)), cta: { label: 'Buka panduan', to: `${BANTU}?situasi=${slug}` } });
    }
    const keadaanTampil = [...khusus.filter(k => !tutup.includes(k.kunci)), ...keadaan.filter(k => !tutup.includes(k.kunci)).slice(0, 2)];
    const adaTangkap = keadaanTampil.some(k => k.jenis === 'tangkap' || k.jenis === 'tercatat' || k.jenis === 'aman' || k.alasan.startsWith('Kamu '));
    if (keadaanTampil.length) out.push({ kunci: 'keadaan', ...(adaTangkap ? COPY_REKOM.halaman.keadaanTangkap : COPY_REKOM.halaman.keadaan), ringkas: keadaanTampil.map(k => (k.jenis === 'tangkap' ? COPY_TANGKAP.kicker : k.jenis === 'aman' ? COPY_TANGKAP.aman.kicker : k.judul)).join(' · '), kartu: keadaanTampil });

    // ── 1a. Kenali Rekah ──
    const fk = kenali.hariIni;
    if (fk) {
      out.push({ kunci: 'kenali', ...COPY_REKOM.halaman.kenali, ringkas: fk.judul,
        kartu: [{ kunci: `kenali:${fk.id}`, jenis: 'kenali', kicker: COPY_KENALI.kicker(fk.grup), judul: fk.judul, isi: fk.ringkas,
          alasan: kenali.alasan(fk), cta: { label: COPY_KENALI.cobaSekarang, to: fk.to }, fitur: fk }] });
    }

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
      // Phase 64: minat yang tertangkap dari Jurnal/Irama ikut dipakai, tanpa mengubah jawaban Peta.
      const minatLabel = [...new Set([...(peta.jawaban['a_main'] ?? []), ...tg.minat])];
      const minat = domainMinat(minatLabel);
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
      const mainHariIni = kurasiMainBersama({ ...dasar, tanggal: hariIni, kegiatan: publishedActivities, minat, minatLabel, hindariAlergen, dwibahasa, sudahAda, hindari: new Set(digantiPapan) })[0];
      const wtHariIni = kurasiWawasan({ ...dasar, tanggal: hariIni, kartu: publishedCards, sudahAda, hindari: new Set(digantiPapan) })[0];
      const bekal: KartuRekom[] = [];
      const main = kurasiMainBersama({ ...dasar, tanggal: besok, kegiatan: publishedActivities, minat, minatLabel, hindariAlergen, dwibahasa,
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
    // Phase 64: jawaban Peta (LDM, nifas) dan pilihan "Perhatian untuk ibu" juga membuka halaman ini.
    const ldm = (peta.jawaban['c_dukungan'] ?? []).includes('Mengasuh sendiri / LDM');
    const nifas = (peta.jawaban['c_ibu'] ?? []).includes('Sedang nifas');
    const pilihIbu = butuh.includes('ibu');
    const alasanDiri = energi ? 'Karena kamu mencatat: energi sedang terbatas.'
      : banyakBelum ? 'Karena cek diri hari ini banyak yang belum.'
      : nifas ? 'Karena kamu sedang di masa nifas.'
      : ldm ? 'Karena kamu mengasuh sendiri atau berjauhan dengan pasangan.'
      : 'Karena kamu memilih: perhatian untuk ibu.';
    if ((energi || banyakBelum || ldm || nifas || pilihIbu) && !tutup.includes('diri:isi-tangki')) {
      const ide = IDE_TENANG[(new Date(`${hariIni}T12:00:00`).getDate()) % IDE_TENANG.length];
      out.push({
        kunci: 'diri', ...COPY_REKOM.halaman.diri, sub: energi ? COPY_REKOM.halaman.diri.sub : banyakBelum ? 'Dari cek diri hari ini.' : 'Merawat diri juga bagian dari mengasuh.', ringkas: 'Isi tangkimu dulu',
        kartu: [{
          kunci: 'diri:isi-tangki', jenis: 'diri', kicker: 'Untuk dirimu', judul: 'Isi tangkimu dulu', isi: `Satu ide hari ini: ${ide.judul.toLowerCase()}. ${ide.ket}`,
          alasan: alasanDiri,
          cta: { label: 'Buka di Caregiver', to: `${KELOLA}?tab=keluarga&bagian=caregiver` },
        }],
      });
    }
    // Halaman yang sesuai pilihan "Yang paling ingin dibantu" didahulukan; dukungan & pertanyaan Rekah tetap paling depan.
    const depan = new Set(butuh.map(b => BUTUH_KE_HALAMAN[b]));
    const prioritas = (h: HalamanRekom) => (h.kunci === 'keadaan' && h.kartu.some(k => k.jenis === 'aman' || k.jenis === 'tangkap') ? 0 : depan.has(h.kunci) ? 1 : 2);
    return out.map((h, i) => ({ h, i })).sort((a, b) => prioritas(a.h) - prioritas(b.h) || a.i - b.i).map(x => x.h);
  }, [idAnak, hariIni, usiaBulan, publishedActivities, publishedCards, katalogBantu, aksiPersiapan, tutup, gantiMain, gantiWt, kunciAktif, kunciPeta, kunciParam, kunciPenyetir, kunciFokus, nama, tg.aman, tg.tanya, tg.jawabanHariIni, tg.panduan, tg.minat, butuh, kenali.hariIni, kenali.alasan]); // eslint-disable-line react-hooks/exhaustive-deps

  const ganti = useCallback((k: KartuRekom) => {
    if (!k.jadwal) return;
    if (k.jadwal.tipe === 'main') setGantiMain(g => [...g, k.jadwal!.idSaran]);
    else setGantiWt(g => [...g, k.jadwal!.idSaran]);
  }, []);

  const jumlah = halaman.reduce((n, h) => n + h.kartu.length, 0);
  return { halaman, jumlah, nama, tutupKartu, ganti, adaDitutup: tutup.length > 0, jawabYa: tg.jawabYa, jawabBukan: tg.jawabBukan, tutupAman: tg.tutupAman, kenaliNanti: kenali.nanti, kenaliTahu: kenali.tahu };
}
