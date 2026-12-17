// =============================================================
// PersiapanRumahRuang — Persiapan rumah di tab Rumah (Kelola › Kehidupan Keluarga), Phase 39.
// Satu daftar dengan alur Phase 38: tiap butir keluar dari Daftar lewat centang ("Sudah ada")
// atau "+ Masukkan ke Reminder di Kelola" ("Di Reminder"), keduanya pindah ke Riwayat.
// Tampilan: "Mulai dari sini" + kartu ruangan yang digeser ke samping; kartu membesar jadi
// layar penuh berisi butir ruangan; butir membuka layar penjelasan (kenapa + cara).
// Status disimpan di jawaban peta (r_persiapan_*), jadi sama di semua anak.
// INVARIANT: tanpa angka/progres; tanpa emoji; copy DRAFT → Fitri.
// =============================================================
import React, { useEffect, useRef, useState } from 'react';
import { House, DoorOpen, Sofa, CookingPot, BedDouble, Shirt, Bath, Trees, Users, FilePlus, Heart, ChevronRight, ChevronLeft, X, Check } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import type { KategoriPersiapan } from './kontenMetadata';
import { RUANGAN, SUASANA_RUMAH, COPY_PERSIAPAN as C, mulaiDariSini, dipicuAman, labelMulaiUsia } from './persiapanRuangan';
import IlustrasiPersiapan from './ilustrasiPersiapan';
import { KartuTataKamar, DuaPendapatTidur, tahapKamar } from './tataKamarBayi';
import type { ItemPersiapanRuang, IdRuangan } from './persiapanRuangan';

const PLUM = '#6E3B57';
const TEKS2 = '#7A5A6C';
const IKON: Record<IdRuangan | 'tambahan' | 'suasana', LucideIcon> = {
  seluruh: House, depan: DoorOpen, keluarga: Sofa, dapur: CookingPot, tidur: BedDouble,
  pakaian: Shirt, mandi: Bath, luar: Trees, saudara: Users, tambahan: FilePlus, suasana: Heart,
};
// Kartu & layar ruangan: latar pastel Langit Peony, teks & ikon Plum. Suasana rumah: latar Plum, teks putih.
const TINTA = '#6E3B57';
const WARNA_EKSTRA = { tambahan: '#FFF3E6', suasana: '#6E3B57' };
const PIL: Record<KategoriPersiapan | 'sendiri', { label: string; soft: string; ink: string }> = {
  keamanan: { label: 'KEAMANAN', soft: '#FDE9F2', ink: '#B23A72' },
  penataan: { label: 'PENATAAN', soft: '#EAF3E7', ink: '#2C6E47' },
  logistik: { label: 'LOGISTIK', soft: '#FFF6DC', ink: '#8A5A0A' },
  sendiri: { label: 'TAMBAHANMU', soft: '#F1EAFB', ink: '#5B3F8C' },
};

type Butir = ItemPersiapanRuang & { sendiri?: boolean };
type Layar = { ruang: IdRuangan | 'tambahan' | 'suasana' | null; butir: string | null; dariRuang: boolean };

const GAYA = `
@keyframes rkRuangTumbuh{from{transform:scale(.92);opacity:0}to{transform:none;opacity:1}}
@keyframes rkRuangNaik{from{transform:translateY(36px);opacity:0}to{transform:none;opacity:1}}
.rk-ruang-latar{position:fixed;inset:0;z-index:70;background:rgba(60,30,50,.34)}
.rk-ruang-layar{position:fixed;inset:0;z-index:71;display:flex;flex-direction:column;overflow:hidden;animation:rkRuangTumbuh .3s cubic-bezier(.2,.8,.2,1)}
.rk-ruang-panel{animation:rkRuangNaik .36s cubic-bezier(.2,.8,.2,1)}
.rk-pr-tata{display:grid;gap:16px;grid-template-columns:minmax(0,1fr);grid-template-areas:"tab" "mulai" "kamar" "ruang" "tambah" "suasana"}
.rk-pr-tata[data-tab=riwayat]{grid-template-areas:"tab" "mulai"}
.rk-pr-tata[data-tab=riwayat] .rk-pr-kamar{display:none!important}
.rk-pr-tata[data-tab=riwayat] .rk-pr-ruangwrap{display:none!important}
.rk-pr-ruangwrap{margin:0 -18px}.rk-pr-ruangkepala{padding:0 18px}
.rk-pr-geser{display:flex;gap:12px;overflow-x:auto;padding:2px 18px 10px;scroll-snap-type:x mandatory;scrollbar-width:none}.rk-pr-geser::-webkit-scrollbar{display:none}
.rk-pr-kartu{width:150px;height:212px}.rk-pr-kartu-judul{font-size:18px}
@media (min-width:900px){
.rk-pr-tata{grid-template-columns:minmax(0,1fr) minmax(0,1.3fr);grid-template-rows:auto auto auto auto 1fr;grid-template-areas:"tab ruang" "mulai ruang" "kamar ruang" "tambah ruang" "suasana ruang";column-gap:28px;row-gap:16px;align-items:start}
.rk-pr-tata[data-tab=riwayat]{grid-template-rows:auto 1fr;grid-template-areas:"tab ruang" "mulai ruang"}
.rk-pr-tata[data-tab=riwayat] .rk-pr-ruangwrap{display:flex!important}
.rk-pr-ruangwrap{margin:0}.rk-pr-ruangkepala{padding:0}.rk-pr-geserinfo{display:none}
.rk-pr-geser{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));overflow:visible;padding:0;gap:12px}
.rk-pr-kartu{width:auto;height:184px;padding:14px 12px!important}.rk-pr-kartu-judul{font-size:16px}.rk-pr-kartu-ikon{width:38px;height:38px}
}
@media (min-width:641px){.rk-ruang-layar{inset:auto;top:4vh;bottom:4vh;left:50%;width:440px;margin-left:-220px;border-radius:28px;box-shadow:0 24px 60px rgba(90,40,70,.3)}}
.rk-pr-baris{transition:border-color .15s,box-shadow .15s}
.rk-pr-baris:hover{border-color:#A9C3E6!important;box-shadow:0 4px 12px rgba(63,109,176,.16)!important}
.rk-pr-baris:hover .rk-pr-baca{text-decoration:underline}
@media (prefers-reduced-motion:reduce){.rk-ruang-layar,.rk-ruang-panel{animation:none}}
`;

const pilStyle = (soft: string, ink: string): React.CSSProperties => ({ padding: '2px 8px', borderRadius: 999, background: soft, color: ink, fontFamily: 'Nunito, sans-serif', fontWeight: 800, fontSize: 10.5, letterSpacing: '.06em' });
const bulat: React.CSSProperties = { width: 44, height: 44, border: 'none', borderRadius: 999, background: 'rgba(255,255,255,.22)', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', flexShrink: 0 };

export function PersiapanRumahRuang({ items, usiaBulan, stageLabel, onTambah, sudah, kustom, masuk, ada, jawabanAman, lebihDariSatuAnak, onAturKustom, onAturMasuk, onAturAda, onKembalikan }: {
  items: ItemPersiapanRuang[]; stageLabel: string;
  /** Phase 53: usia anak (bulan) untuk kartu Contoh tata kamar bayi. */
  usiaBulan?: number | null;
  onTambah: (judul: string) => void; sudah: (judul: string) => boolean;
  kustom?: string[]; masuk?: string[]; ada?: string[]; jawabanAman?: string[]; lebihDariSatuAnak?: boolean;
  onAturKustom: (v: string[]) => void; onAturMasuk: (v: string[]) => void; onAturAda: (v: string[]) => void;
  /** Ubah "Sudah ada" & "Di Reminder" dalam satu simpan (dua simpan berturut-turut saling menimpa). */
  onKembalikan?: (ada: string[], masuk: string[]) => void;
}) {
  const [tab, setTab] = useState<'daftar' | 'riwayat'>('daftar');
  const [teks, setTeks] = useState('');
  const [lengkapDaftar, setLengkapDaftar] = useState(false);
  const [lengkapRiwayat, setLengkapRiwayat] = useState(false);
  const [saringKat, setSaringKat] = useState<KategoriPersiapan | 'sendiri' | 'semua'>('semua');
  const [saringRuang, setSaringRuang] = useState<KategoriPersiapan | 'sendiri' | 'semua'>('semua');
  const [layar, setLayar] = useState<Layar>({ ruang: null, butir: null, dariRuang: false });
  useEffect(() => { setSaringRuang('semua'); }, [layar.ruang]);
  const daftarKustom = kustom ?? [];
  const daftarMasuk = masuk ?? [];
  const daftarAda = ada ?? [];
  const aman = jawabanAman ?? [];

  const semua: Butir[] = [
    ...items,
    ...daftarKustom.filter(j => !items.some(it => it.judul === j)).map((j, i) => ({ id: `c${i}-${j}`, ruangan: 'seluruh' as IdRuangan, kategori: 'penataan' as KategoriPersiapan, esensial: false, judul: j, sumber: 'sendiri', sendiri: true })),
  ];
  const diReminder = (it: Butir) => [it.judul, it.judulLama].some(j => !!j && (daftarMasuk.includes(j) || sudah(j)));
  const sudahAda = (it: Butir) => daftarAda.includes(it.judul);
  const dipindah = (it: Butir) => sudahAda(it) || diReminder(it);
  const aktif = semua.filter(it => !dipindah(it));

  const tandaiAda = (it: Butir) => { if (!daftarAda.includes(it.judul)) onAturAda([...daftarAda, it.judul]); tutupButir(); };
  const keReminder = (it: Butir) => { onTambah(it.judul); if (!daftarMasuk.includes(it.judul)) onAturMasuk([...daftarMasuk, it.judul]); tutupButir(); };
  const kembalikan = (judul: string, lama?: string) => {
    const ada2 = daftarAda.filter(x => x !== judul);
    const masuk2 = daftarMasuk.filter(x => x !== judul && x !== lama);
    if (onKembalikan) onKembalikan(ada2, masuk2);
    else if (ada2.length !== daftarAda.length) onAturAda(ada2);
    else onAturMasuk(masuk2);
  };
  // Dari daftar di layar ruangan: pindah tanpa menutup layar.
  const keReminderSaja = (it: Butir) => { onTambah(it.judul); if (!daftarMasuk.includes(it.judul)) onAturMasuk([...daftarMasuk, it.judul]); };
  const tambahSendiri = () => { const t = teks.trim(); if (!t) return; if (!semua.some(x => x.judul.toLowerCase() === t.toLowerCase())) onAturKustom([...daftarKustom, t]); setTeks(''); };
  const hapusSendiri = (j: string) => { onAturKustom(daftarKustom.filter(x => x !== j)); tutupButir(); };

  // Riwayat: butir yang dipindah + Reminder lama yang judulnya tak lagi ada di daftar.
  const dikenal = new Set(semua.flatMap(it => [it.judul, it.judulLama ?? '']));
  const riwayat = [
    ...semua.filter(dipindah).map(it => ({ judul: it.judul, lama: it.judulLama, ruang: it.sendiri ? C.tambahanNama : (RUANGAN.find(r => r.id === it.ruangan)?.nama ?? ''), statusAda: sudahAda(it), bisaKembali: sudahAda(it) || ![it.judul, it.judulLama].some(j => !!j && sudah(j)) })),
    ...daftarMasuk.filter(j => !dikenal.has(j)).map(j => ({ judul: j, lama: undefined, ruang: '', statusAda: false, bisaKembali: !sudah(j) })),
  ];

  const ruangTampil = RUANGAN.filter(r => (!r.hanyaBanyakAnak || lebihDariSatuAnak) && items.some(it => it.ruangan === r.id));
  const tambahanAktif = semua.some(it => it.sendiri && !dipindah(it));
  const adaSuasana = items.some(it => it.sumber !== 'phase27');
  const mulai = mulaiDariSini(aktif, () => false, aman);
  // Daftar & Riwayat tampil 4 dulu; sisanya lewat "Lihat semua".
  const URUT_RUANG = RUANGAN.map(r => r.id);
  const sisaDaftar = aktif.filter(it => !mulai.some(m => m.id === it.id))
    .sort((a, b) => (a.sendiri ? 99 : URUT_RUANG.indexOf(a.ruangan)) - (b.sendiri ? 99 : URUT_RUANG.indexOf(b.ruangan)));
  const katDari = (it: Butir): KategoriPersiapan | 'sendiri' => (it.sendiri ? 'sendiri' : it.kategori);
  const pilihanSaring = (['keamanan', 'penataan', 'logistik', 'sendiri'] as const).filter(k => sisaDaftar.some(it => katDari(it) === k));
  const sisaTersaring = saringKat === 'semua' ? sisaDaftar : sisaDaftar.filter(it => katDari(it) === saringKat);
  const riwayatTampil = lengkapRiwayat ? riwayat : riwayat.slice(0, 4);

  // Layar penuh
  function tutupButir() { setLayar(l => (l.dariRuang ? { ...l, butir: null } : { ruang: null, butir: null, dariRuang: false })); }
  const tutupSemua = () => setLayar({ ruang: null, butir: null, dariRuang: false });
  const terbuka = !!layar.ruang || !!layar.butir;
  const tombolTutup = useRef<HTMLButtonElement>(null);
  const asalFokus = useRef<HTMLElement | null>(null);
  useEffect(() => {
    if (!terbuka) return;
    asalFokus.current = document.activeElement as HTMLElement | null;
    const kunci = (e: KeyboardEvent) => { if (e.key === 'Escape') tutupSemua(); };
    document.addEventListener('keydown', kunci);
    const lama = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    tombolTutup.current?.focus();
    return () => { document.removeEventListener('keydown', kunci); document.body.style.overflow = lama; asalFokus.current?.focus?.(); };
  }, [terbuka]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => { tombolTutup.current?.focus(); }, [layar.butir, layar.ruang]);

  const butirBuka = layar.butir ? semua.find(it => it.id === layar.butir) ?? null : null;
  const idRuangLayar: IdRuangan | 'tambahan' | 'suasana' | null = butirBuka ? (butirBuka.sendiri ? 'tambahan' : butirBuka.ruangan) : layar.ruang;
  const infoRuang = (id: IdRuangan | 'tambahan' | 'suasana') => {
    if (id === 'tambahan') return { nama: C.tambahanNama, petunjuk: C.tambahanPetunjuk, warna: WARNA_EKSTRA.tambahan, tinta: TINTA };
    if (id === 'suasana') return { nama: C.suasanaJudul, petunjuk: C.suasanaSub, warna: WARNA_EKSTRA.suasana, tinta: '#fff' };
    const r = RUANGAN.find(x => x.id === id)!;
    return { nama: r.nama, petunjuk: r.petunjuk, warna: r.warna, tinta: TINTA };
  };
  const bukaButir = (it: Butir, dariRuang: boolean) => setLayar(l => ({ ruang: dariRuang ? l.ruang : null, butir: it.id, dariRuang }));
  const isiRuang = layar.ruang && layar.ruang !== 'suasana'
    ? aktif.filter(it => (layar.ruang === 'tambahan' ? it.sendiri : !it.sendiri && it.ruangan === layar.ruang))
    : [];
  const katButir = (it: Butir): KategoriPersiapan | 'sendiri' => (it.sendiri ? 'sendiri' : it.kategori);
  const pilihanSaringRuang = (['keamanan', 'penataan', 'logistik', 'sendiri'] as const).filter(k => isiRuang.some(it => katButir(it) === k));
  const isiRuangTersaring = saringRuang === 'semua' ? isiRuang : isiRuang.filter(it => katButir(it) === saringRuang);

  const baris = (it: Butir, dariRuang: boolean) => {
    const p = PIL[it.sendiri ? 'sendiri' : it.kategori];
    return (
      <div key={it.id} className="rk-pr-baris" style={{ display: 'flex', alignItems: 'flex-start', gap: 2, borderRadius: 16, background: '#fff', border: '1.5px solid #DCE6F3', boxShadow: '0 2px 6px rgba(63,109,176,.08)', padding: '2px 4px 2px 0' }}>
        <button type="button" onClick={() => { if (!daftarAda.includes(it.judul)) onAturAda([...daftarAda, it.judul]); }} aria-label={`${C.sudahAda}: ${it.judul}`}
          style={{ width: 44, height: 52, flexShrink: 0, border: 'none', background: 'transparent', padding: 0, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
          <span style={{ width: 22, height: 22, boxSizing: 'border-box', borderRadius: 7, border: '2px solid #9FB3CF', background: '#fff' }} />
        </button>
        <div style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column' }}>
        <button type="button" onClick={() => bukaButir(it, dariRuang)}
          style={{ width: '100%', minHeight: 52, display: 'flex', alignItems: 'center', gap: 8, padding: '8px 6px', border: 'none', background: 'transparent', textAlign: 'left', cursor: 'pointer', color: PLUM }}>
          <span style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column', gap: 3 }}>
            <span style={{ fontFamily: 'Nunito, sans-serif', fontWeight: 700, fontSize: 14, lineHeight: 1.35 }}>{it.judul}</span>
            {it.kenapa && (
              <span style={{ fontFamily: 'Nunito, sans-serif', fontWeight: 600, fontSize: 12.5, lineHeight: 1.45, color: TEKS2, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>{it.kenapa}</span>
            )}
            <span style={{ display: 'flex', gap: 6, flexWrap: 'wrap', alignItems: 'center' }}>
              <span style={pilStyle(p.soft, p.ink)}>{p.label}</span>
              {dipicuAman(it, aman) && <span style={pilStyle('#F1EAFB', '#5B3F8C')}>{C.dariJawaban}</span>}
              {!it.sendiri && <span className="rk-pr-baca" style={{ fontFamily: 'Nunito, sans-serif', fontWeight: 800, fontSize: 12, color: '#3F6DB0' }}>{it.kenapa ? C.bacaPenjelasan : C.lihatDetail}</span>}
            </span>
          </span>
          <span aria-hidden="true" style={{ width: 30, height: 30, flexShrink: 0, borderRadius: 999, background: '#E6EEF9', display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>
            <ChevronRight size={18} strokeWidth={2.6} color="#3F6DB0" />
          </span>
        </button>
        {dariRuang && (
          <button type="button" onClick={() => keReminderSaja(it)} aria-label={`${C.keReminder}: ${it.judul}`}
            style={{ alignSelf: 'flex-start', margin: '0 0 8px 6px', minHeight: 34, padding: '0 12px', borderRadius: 999, border: '1.5px solid #C9D8EE', background: '#fff', color: '#3F6DB0', fontFamily: 'Nunito, sans-serif', fontWeight: 800, fontSize: 12, cursor: 'pointer' }}>{C.keReminderPendek}</button>
        )}
        </div>
      </div>
    );
  };

  const kartu = (id: IdRuangan | 'tambahan' | 'suasana', tertata: boolean) => {
    const info = infoRuang(id);
    const Ikon = IKON[id];
    return (
      <button key={id} type="button" onClick={() => setLayar({ ruang: id, butir: null, dariRuang: false })} aria-label={`Buka ${info.nama}`}
        className="rk-pr-kartu" style={{ flex: 'none', position: 'relative', overflow: 'hidden', display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 6, padding: '16px 14px', boxSizing: 'border-box', borderRadius: 26, border: id === 'tambahan' ? '1.5px solid #EBD5BF' : 'none', background: info.warna, textAlign: 'left', cursor: 'pointer', color: info.tinta, scrollSnapAlign: 'start', boxShadow: '0 8px 18px -12px rgba(110,59,87,.35)' }}>
        <span className="rk-pr-kartu-judul" style={{ fontFamily: 'Fredoka, sans-serif', fontWeight: 600, lineHeight: 1.2 }}>{info.nama}</span>
        {tertata
          ? <span style={{ ...pilStyle('#fff', '#2C6E47'), fontSize: 11, letterSpacing: 0 }}>{C.sudahTertata}</span>
          : <span style={{ fontFamily: 'Nunito, sans-serif', fontWeight: 600, fontSize: 12.5, lineHeight: 1.35 }}>{info.petunjuk}</span>}
        <span aria-hidden="true" style={{ position: 'absolute', right: -14, bottom: -14, width: 96, height: 96, borderRadius: 999, background: 'rgba(255,255,255,.45)' }} />
        <Ikon className="rk-pr-kartu-ikon" size={46} strokeWidth={1.5} color={info.tinta} aria-hidden="true" style={{ position: 'absolute', right: 12, bottom: 12 }} />
      </button>
    );
  };

  const tombolLengkap = (buka: boolean, onKlik: () => void) => (
    <button type="button" onClick={onKlik} aria-expanded={buka}
      style={{ alignSelf: 'flex-start', display: 'inline-flex', alignItems: 'center', gap: 4, minHeight: 40, padding: '0 14px', borderRadius: 999, border: '1.5px solid #DCE8F7', background: '#fff', color: '#3F6DB0', fontFamily: 'Nunito, sans-serif', fontWeight: 800, fontSize: 13, cursor: 'pointer' }}>
      {buka ? C.ringkas : C.lihatSemua}
      <ChevronRight size={15} strokeWidth={2.4} aria-hidden="true" style={{ transform: buka ? 'rotate(-90deg)' : 'rotate(90deg)' }} />
    </button>
  );
  type Saring = KategoriPersiapan | 'sendiri' | 'semua';
  const chipSaring = (pilihan: readonly (KategoriPersiapan | 'sendiri')[], nilai: Saring, atur: (k: Saring) => void) => pilihan.length > 1 && (
    <div role="group" aria-label={C.saringLabel} style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
      {(['semua', ...pilihan] as const).map(k => {
        const on = nilai === k;
        const w = k === 'semua' ? { soft: '#EEF3FB', ink: '#3F6DB0' } : PIL[k];
        const label = k === 'semua' ? C.saringSemua : PIL[k].label.charAt(0) + PIL[k].label.slice(1).toLowerCase();
        return (
          <button key={k} type="button" aria-pressed={on} onClick={() => atur(k)}
            style={{ minHeight: 36, padding: '0 12px', borderRadius: 999, cursor: 'pointer', border: `1.5px solid ${on ? w.ink : '#E3E8F0'}`, background: on ? w.soft : '#fff', color: on ? w.ink : TEKS2, fontFamily: 'Nunito, sans-serif', fontWeight: 800, fontSize: 12 }}>
            {label}
          </button>
        );
      })}
    </div>
  );
  // Daftar panjang: tinggi tetap, sisanya digulir (±5 butir terlihat).
  const gulir = (maks: number): React.CSSProperties => ({ display: 'flex', flexDirection: 'column', gap: 8, maxHeight: maks, overflowY: 'auto', overscrollBehavior: 'contain', paddingRight: 4 });
  const pilTab = (on: boolean): React.CSSProperties => ({ flex: 1, minHeight: 40, borderRadius: 11, border: 'none', cursor: 'pointer', background: on ? '#fff' : 'transparent', color: on ? PLUM : '#5C6F8A', fontFamily: 'Nunito, sans-serif', fontWeight: 800, fontSize: 14, boxShadow: on ? '0 1px 3px rgba(62,42,71,.1)' : 'none' });
  const h3: React.CSSProperties = { margin: 0, fontFamily: 'Fredoka, sans-serif', fontWeight: 600, fontSize: 16, color: PLUM };

  return (
    <div className="pop" style={{ padding: '18px 18px 16px', borderRadius: 24, background: '#fff', border: '1.5px solid #DCE8F7', display: 'flex', flexDirection: 'column', gap: 14, minWidth: 0 }}>
      <style>{GAYA}</style>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
        <span style={{ fontFamily: 'Nunito, sans-serif', fontWeight: 800, fontSize: 11.5, letterSpacing: '.06em', color: '#4F6F98' }}>{stageLabel.toUpperCase()}</span>
        <div style={{ fontFamily: 'Fredoka, sans-serif', fontWeight: 700, fontSize: 20, color: PLUM }}>Persiapan rumah</div>
        <p style={{ margin: 0, fontFamily: 'Nunito, sans-serif', fontWeight: 600, fontSize: 13.5, lineHeight: 1.5, color: TEKS2 }}>{C.pembuka}</p>
      </div>

      <div className="rk-pr-tata" data-tab={tab}>
        <div role="tablist" aria-label="Persiapan rumah" style={{ gridArea: 'tab', display: 'flex', gap: 4, padding: 4, borderRadius: 14, background: '#F2F6FC' }}>
          <button type="button" role="tab" aria-selected={tab === 'daftar'} onClick={() => setTab('daftar')} style={pilTab(tab === 'daftar')}>Daftar</button>
          <button type="button" role="tab" aria-selected={tab === 'riwayat'} onClick={() => setTab('riwayat')} style={pilTab(tab === 'riwayat')}>Riwayat</button>
        </div>

        {tab === 'daftar' ? (
          <div style={{ gridArea: 'mulai', display: 'flex', flexDirection: 'column', gap: 8, minWidth: 0 }}>
            <div><h3 style={h3}>{C.mulai}</h3><span style={{ fontFamily: 'Nunito, sans-serif', fontWeight: 600, fontSize: 12.5, color: TEKS2 }}>{C.mulaiSub}</span></div>
            {mulai.length === 0 && <p style={{ margin: '4px 0', fontFamily: 'Nunito, sans-serif', fontWeight: 700, fontSize: 13, color: TEKS2 }}>{C.mulaiKosong}</p>}
            {mulai.map(it => baris(it, false))}
            {lengkapDaftar && sisaDaftar.length > 0 && (
              <>
                <h3 style={{ ...h3, fontSize: 14.5, marginTop: 6 }}>{C.lainnya}</h3>
                {chipSaring(pilihanSaring, saringKat, setSaringKat)}
                <div style={gulir(312)}>{sisaTersaring.map(it => baris(it, false))}</div>
              </>
            )}
            {sisaDaftar.length > 0 && tombolLengkap(lengkapDaftar, () => setLengkapDaftar(v => !v))}
          </div>
        ) : (
          <div style={{ gridArea: 'mulai', display: 'flex', flexDirection: 'column', gap: 8, minWidth: 0 }}>
            <p style={{ margin: 0, fontFamily: 'Nunito, sans-serif', fontWeight: 600, fontSize: 13, lineHeight: 1.5, color: TEKS2 }}>{C.riwayatPembuka}</p>
            {riwayat.length === 0 && <p style={{ margin: '6px 0', fontFamily: 'Nunito, sans-serif', fontWeight: 700, fontSize: 13, color: TEKS2 }}>{C.riwayatKosong}</p>}
            <div style={lengkapRiwayat ? gulir(560) : { display: 'flex', flexDirection: 'column', gap: 8 }}>
            {riwayatTampil.map(r => (
              <div key={r.judul} style={{ display: 'flex', flexDirection: 'column', gap: 6, padding: 12, borderRadius: 16, background: r.statusAda ? '#EEF7EF' : '#EEF3FB' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap' }}>
                  <span style={{ ...pilStyle('#fff', r.statusAda ? '#2C6E47' : '#3F6DB0'), fontSize: 11, letterSpacing: 0 }}>{r.statusAda ? C.statusAda : C.statusReminder}</span>
                  {r.ruang && <span style={{ fontFamily: 'Nunito, sans-serif', fontWeight: 600, fontSize: 12, color: TEKS2 }}>{r.ruang}</span>}
                </div>
                <span style={{ fontFamily: 'Nunito, sans-serif', fontWeight: 700, fontSize: 14.5, lineHeight: 1.35, color: PLUM }}>{r.judul}</span>
                {!r.bisaKembali && <span style={{ fontFamily: 'Nunito, sans-serif', fontWeight: 600, fontSize: 12, color: TEKS2 }}>{C.masihDiReminder}</span>}
                {r.bisaKembali && (
                  <button type="button" onClick={() => kembalikan(r.judul, r.lama)} style={{ alignSelf: 'flex-start', minHeight: 36, padding: '0 12px', borderRadius: 999, border: '1.5px solid #DCCFE0', background: '#fff', color: '#5C4B63', fontFamily: 'Nunito, sans-serif', fontWeight: 800, fontSize: 12, cursor: 'pointer' }}>{C.kembalikan}</button>
                )}
              </div>
            ))}
            </div>
            {riwayat.length > 4 && tombolLengkap(lengkapRiwayat, () => setLengkapRiwayat(v => !v))}
          </div>
        )}

        {tab === 'daftar' && tahapKamar(usiaBulan) && (
          <div className="rk-pr-kamar" style={{ gridArea: 'kamar', minWidth: 0 }}>
            <KartuTataKamar tahap={tahapKamar(usiaBulan)!} bisaDibuka={id => semua.some(it => it.id === id)} onBuka={id => { const it = semua.find(x => x.id === id); if (it) bukaButir(it, false); }} />
          </div>
        )}

        <div className="rk-pr-ruangwrap" style={{ gridArea: 'ruang', display: 'flex', flexDirection: 'column', gap: 10, minWidth: 0 }}>
          <div className="rk-pr-ruangkepala" style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', gap: 8 }}>
            <h3 style={h3}>{C.perRuangan}</h3>
            <span className="rk-pr-geserinfo" style={{ fontFamily: 'Nunito, sans-serif', fontWeight: 600, fontSize: 12, color: TEKS2 }}>{C.geser}</span>
          </div>
          <div className="rk-pr-geser">
            {ruangTampil.map(r => {
              const ess = items.filter(it => it.ruangan === r.id && it.esensial);
              return kartu(r.id, ess.length > 0 && ess.every(sudahAda));
            })}
            {tambahanAktif && kartu('tambahan', false)}
          </div>
        </div>

        {tab === 'daftar' && (
          <div style={{ gridArea: 'tambah', display: 'flex', flexDirection: 'column', gap: 6, minWidth: 0 }}>
            <label htmlFor="rk-tambah-persiapan" style={{ fontFamily: 'Nunito, sans-serif', fontWeight: 800, fontSize: 13, color: PLUM }}>{C.tambahLabel}</label>
            <div style={{ display: 'flex', gap: 8 }}>
              <input id="rk-tambah-persiapan" value={teks} onChange={e => setTeks(e.target.value)} onKeyDown={e => { if (e.key === 'Enter') tambahSendiri(); }} placeholder={C.tambahContoh}
                style={{ flex: 1, minWidth: 0, minHeight: 44, boxSizing: 'border-box', padding: '0 14px', borderRadius: 14, border: '1.5px solid #DCE8F7', background: '#fff', fontFamily: 'Nunito, sans-serif', fontWeight: 600, fontSize: 14, color: PLUM }} />
              <button type="button" onClick={tambahSendiri} style={{ flexShrink: 0, minHeight: 44, padding: '0 16px', borderRadius: 14, border: 'none', background: '#C6407F', color: '#fff', fontFamily: 'Nunito, sans-serif', fontWeight: 800, fontSize: 14, cursor: 'pointer' }}>Tambah</button>
            </div>
          </div>
        )}

        {tab === 'daftar' && adaSuasana && (
          <button type="button" onClick={() => setLayar({ ruang: 'suasana', butir: null, dariRuang: false })}
            style={{ gridArea: 'suasana', display: 'flex', alignItems: 'center', gap: 12, minHeight: 64, padding: '12px 14px', borderRadius: 20, border: 'none', background: WARNA_EKSTRA.suasana, color: '#fff', textAlign: 'left', cursor: 'pointer' }}>
            <Heart size={30} strokeWidth={1.6} color="#fff" aria-hidden="true" style={{ flexShrink: 0 }} />
            <span style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column', gap: 2 }}>
              <span style={{ fontFamily: 'Fredoka, sans-serif', fontWeight: 600, fontSize: 16 }}>{C.suasanaJudul}</span>
              <span style={{ fontFamily: 'Nunito, sans-serif', fontWeight: 600, fontSize: 12.5 }}>{C.suasanaSub}</span>
            </span>
            <ChevronRight size={20} strokeWidth={2.2} color="#fff" aria-hidden="true" style={{ flexShrink: 0 }} />
          </button>
        )}
      </div>

      <p style={{ margin: 0, fontFamily: 'Nunito, sans-serif', fontWeight: 600, fontSize: 11.5, lineHeight: 1.5, color: TEKS2 }}>{items.some(it => it.sumber === 'montessori-baby') ? C.sumberBayi : adaSuasana ? C.sumber : C.sumberRekah}</p>

      {terbuka && idRuangLayar && (() => {
        const info = infoRuang(idRuangLayar);
        const Ikon = IKON[idRuangLayar];
        const judul = butirBuka ? butirBuka.judul : info.nama;
        const kicker = butirBuka ? info.nama.toUpperCase() : (idRuangLayar === 'suasana' ? C.suasanaKicker : C.perRuanganKicker);
        return (
          <>
            <div className="rk-ruang-latar" onClick={tutupSemua} aria-hidden="true" />
            <div className="rk-ruang-layar" role="dialog" aria-modal="true" aria-label={judul} style={{ background: info.warna }}>
              <div style={{ position: 'relative', overflow: 'hidden', flexShrink: 0, padding: '16px 16px 46px', color: info.tinta, display: 'flex', flexDirection: 'column', gap: 18 }}>
                <span aria-hidden="true" style={{ position: 'absolute', right: -40, top: -30, width: 190, height: 190, borderRadius: 999, background: info.tinta === '#fff' ? 'rgba(255,255,255,.13)' : 'rgba(255,255,255,.4)' }} />
                <div style={{ position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  {butirBuka && layar.dariRuang
                    ? <button type="button" onClick={() => setLayar(l => ({ ...l, butir: null }))} aria-label="Kembali" style={{ ...bulat, background: info.tinta === '#fff' ? 'rgba(255,255,255,.22)' : 'rgba(255,255,255,.65)' }}><ChevronLeft size={20} strokeWidth={2.2} color={info.tinta} /></button>
                    : <span />}
                  <button ref={tombolTutup} type="button" onClick={tutupSemua} aria-label="Tutup" style={{ ...bulat, background: info.tinta === '#fff' ? 'rgba(255,255,255,.22)' : 'rgba(255,255,255,.65)' }}><X size={20} strokeWidth={2.2} color={info.tinta} /></button>
                </div>
                <div style={{ position: 'relative', display: 'flex', alignItems: 'flex-end', gap: 12 }}>
                  <div style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column', gap: 6 }}>
                    <span style={{ fontFamily: 'Nunito, sans-serif', fontWeight: 800, fontSize: 11.5, letterSpacing: '.08em' }}>{kicker}</span>
                    <h2 style={{ margin: 0, fontFamily: 'Fredoka, sans-serif', fontWeight: 600, fontSize: butirBuka ? 23 : 28, lineHeight: 1.18 }}>{judul}</h2>
                    {!butirBuka && <span style={{ fontFamily: 'Nunito, sans-serif', fontWeight: 600, fontSize: 13.5, lineHeight: 1.4 }}>{info.petunjuk}</span>}
                  </div>
                  <Ikon size={76} strokeWidth={1.2} color={info.tinta} aria-hidden="true" style={{ flexShrink: 0 }} />
                </div>
              </div>
              <div className="rk-ruang-panel" style={{ flex: 1, minHeight: 0, marginTop: -28, position: 'relative', background: '#fff', borderRadius: '28px 28px 0 0', display: 'flex', flexDirection: 'column' }}>
                <div style={{ flex: 1, minHeight: 0, overflowY: 'auto', padding: '22px 16px 28px', display: 'flex', flexDirection: 'column', gap: 8 }}>
                  {butirBuka ? (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                      {!butirBuka.sendiri && <IlustrasiPersiapan id={butirBuka.id} judul={butirBuka.judul} />}
                      <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                        {(() => { const p = PIL[butirBuka.sendiri ? 'sendiri' : butirBuka.kategori]; return <span style={pilStyle(p.soft, p.ink)}>{p.label}</span>; })()}
                        {labelMulaiUsia(butirBuka) && <span style={pilStyle('#EFE9FB', '#5E4590')}>{labelMulaiUsia(butirBuka)}</span>}
                        {dipicuAman(butirBuka, aman) && <span style={pilStyle('#F1EAFB', '#5B3F8C')}>{C.dariJawaban} di Rumah sekarang</span>}
                      </div>
                      {butirBuka.kenapa && (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: 4, padding: 14, borderRadius: 16, background: '#FFF8F2' }}>
                          <span style={{ fontFamily: 'Nunito, sans-serif', fontWeight: 800, fontSize: 12, letterSpacing: '.04em', color: '#8A4B2A' }}>{C.kenapa}</span>
                          <span style={{ fontFamily: 'Nunito, sans-serif', fontWeight: 600, fontSize: 14, lineHeight: 1.55, color: PLUM }}>{butirBuka.kenapa}</span>
                        </div>
                      )}
                      {butirBuka.cara && (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: 4, padding: 14, borderRadius: 16, background: '#F2F7FD' }}>
                          <span style={{ fontFamily: 'Nunito, sans-serif', fontWeight: 800, fontSize: 12, letterSpacing: '.04em', color: '#3F5F8A' }}>{C.cara}</span>
                          <span style={{ fontFamily: 'Nunito, sans-serif', fontWeight: 600, fontSize: 14, lineHeight: 1.55, color: PLUM }}>{butirBuka.cara}</span>
                        </div>
                      )}
                      {butirBuka.id === 't10' && <DuaPendapatTidur />}
                      {butirBuka.sendiri && <p style={{ margin: 0, fontFamily: 'Nunito, sans-serif', fontWeight: 600, fontSize: 14, color: TEKS2 }}>{C.tambahanSendiri}</p>}
                      <div style={{ display: 'flex', flexDirection: 'column', gap: 8, paddingTop: 4 }}>
                        {dipindah(butirBuka) ? (
                          <p style={{ margin: 0, display: 'inline-flex', alignItems: 'center', gap: 6, fontFamily: 'Nunito, sans-serif', fontWeight: 800, fontSize: 13.5, color: '#2C6E47' }}><Check size={16} strokeWidth={2.6} /> {sudahAda(butirBuka) ? C.statusAda : C.statusReminder}</p>
                        ) : (
                          <>
                            <button type="button" onClick={() => tandaiAda(butirBuka)} style={{ minHeight: 48, borderRadius: 999, border: 'none', background: '#3F7A55', color: '#fff', fontFamily: 'Nunito, sans-serif', fontWeight: 800, fontSize: 14.5, cursor: 'pointer' }}>{C.sudahAda}</button>
                            <button type="button" onClick={() => keReminder(butirBuka)} style={{ minHeight: 48, borderRadius: 999, border: '1.5px solid #C9D8EE', background: '#fff', color: '#3F6DB0', fontFamily: 'Nunito, sans-serif', fontWeight: 800, fontSize: 14.5, cursor: 'pointer' }}>{C.keReminder}</button>
                          </>
                        )}
                        {butirBuka.sendiri && <button type="button" onClick={() => hapusSendiri(butirBuka.judul)} style={{ minHeight: 44, borderRadius: 999, border: 'none', background: 'transparent', color: TEKS2, fontFamily: 'Nunito, sans-serif', fontWeight: 700, fontSize: 13.5, cursor: 'pointer' }}>{C.hapus}</button>}
                      </div>
                    </div>
                  ) : idRuangLayar === 'suasana' ? (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                      <p style={{ margin: 0, fontFamily: 'Fraunces, Georgia, serif', fontStyle: 'italic', fontSize: 15, lineHeight: 1.5, color: TEKS2 }}>{C.suasanaPembuka}</p>
                      {SUASANA_RUMAH.map(s => (
                        <div key={s.judul} style={{ display: 'flex', flexDirection: 'column', gap: 3, padding: '12px 14px', borderRadius: 16, background: '#F8F4FC' }}>
                          <span style={{ fontFamily: 'Nunito, sans-serif', fontWeight: 800, fontSize: 14, color: PLUM }}>{s.judul}</span>
                          <span style={{ fontFamily: 'Nunito, sans-serif', fontWeight: 600, fontSize: 13.5, lineHeight: 1.5, color: TEKS2 }}>{s.isi}</span>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <>
                      {idRuangLayar === 'tidur' && tahapKamar(usiaBulan) && (
                        <div style={{ marginBottom: 8 }}>
                          <KartuTataKamar tahap={tahapKamar(usiaBulan)!} bisaDibuka={id => semua.some(it => it.id === id)} onBuka={id => { const it = semua.find(x => x.id === id); if (it) bukaButir(it, true); }} />
                        </div>
                      )}
                      <p style={{ margin: '0 0 4px', fontFamily: 'Nunito, sans-serif', fontWeight: 600, fontSize: 13, lineHeight: 1.5, color: TEKS2 }}>{C.ruangPetunjuk}</p>
                      {isiRuang.length === 0 && <p style={{ margin: '6px 0', fontFamily: 'Nunito, sans-serif', fontWeight: 700, fontSize: 13, color: TEKS2 }}>{C.ruangKosong}</p>}
                      {chipSaring(pilihanSaringRuang, saringRuang, setSaringRuang)}
                      {isiRuangTersaring.map(it => baris(it, true))}
                    </>
                  )}
                </div>
              </div>
            </div>
          </>
        );
      })()}
    </div>
  );
}
