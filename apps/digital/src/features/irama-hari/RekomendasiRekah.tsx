// =============================================================
// RekomendasiRekah (Phase 62) — kartu sampul di Beranda + pop-up per halaman.
// Sampul merangkum isi tiap halaman; ketuk → pop-up (HP: lembar dari bawah, bisa digeser;
// desktop: jendela dengan panah kiri-kanan). Halaman: Untuk keadaanmu · Dari Bekal ·
// Untuk rumahmu · Untuk dirimu (yang kosong tidak tampil). Isi: rekomendasiData.ts.
// Ajak Main & Wawasan bisa "Jadwalkan" (hari, tanggal, jam, pengingat lonceng).
// STATUS COPY: DRAF — menunggu tinjauan Psikolog Fitri Effendy.
// =============================================================
import React, { useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { BookOpen, CalendarCheck, CalendarDays, CheckCircle2, ChevronLeft, ChevronRight, Compass, Heart, Home, Info, LifeBuoy, RefreshCw, Sparkles, Shapes, X } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import type { TagPenyesuaian } from './kehidupanData';
import { COPY_REKOM as C, useRekomendasiRekah } from './rekomendasiData';
import type { HalamanRekom, JenisKartu, KartuRekom, KunciHalaman } from './rekomendasiData';
import { jadwalkanKeHari, tambahPanduanKePapan } from './dayPlanData';
import type { Waktu } from './dayPlanData';
import { localISO } from './rencanaData';
import { tambahPengingat } from '../notifikasi/pengingatJadwal';
import { KartuTangkap, KartuTercatat, LembarDukungan } from './TangkapRekah';
import { KartuKenali, TutorialFitur, alamatCoba } from '../kenali/TutorialFitur';
import type { FiturRekah } from '../kenali/kenaliKatalog';
import { tandaiFitur } from '../kenali/kenaliData';

const PLUM = '#6E3B57';
const NUNITO = 'Nunito, sans-serif';
const FREDOKA = 'Fredoka, sans-serif';
const WARNA: Record<JenisKartu, { soft: string; ink: string; Ikon: LucideIcon }> = {
  bantu: { soft: '#FDE9F2', ink: '#C6407F', Ikon: LifeBuoy },
  coba: { soft: '#EFE9FB', ink: '#6244B8', Ikon: CalendarCheck },
  ajakan: { soft: '#FFF1DC', ink: '#B4477F', Ikon: Sparkles },
  rumah: { soft: '#E7F2E4', ink: '#4F7A48', Ikon: Home },
  diri: { soft: '#E3F3EF', ink: '#2F7D6E', Ikon: Heart },
  main: { soft: '#E4EFFD', ink: '#5F84E6', Ikon: Shapes },
  wawasan: { soft: '#ECF5E3', ink: '#5E8A2E', Ikon: BookOpen },
  tangkap: { soft: '#F3EEFC', ink: '#7A5CA6', Ikon: Sparkles },
  tercatat: { soft: '#EAF6EE', ink: '#3F7A57', Ikon: CheckCircle2 },
  aman: { soft: '#FDF2F7', ink: '#C6407F', Ikon: Heart },
  kenali: { soft: '#F1ECFB', ink: '#7B5BB8', Ikon: Compass },
};
const TINTA_HAL: Record<KunciHalaman, string> = { keadaan: '#C6407F', kenali: '#7B5BB8', minggu: '#B07A1E', bekal: '#5F84E6', rumah: '#4F7A48', diri: '#2F7D6E' };

function useDesktop(): boolean {
  const q = '(min-width: 1024px)';
  const [d, setD] = useState(() => typeof window !== 'undefined' && !!window.matchMedia?.(q).matches);
  useEffect(() => {
    const m = window.matchMedia?.(q); if (!m) return;
    const f = () => setD(m.matches);
    m.addEventListener?.('change', f);
    return () => m.removeEventListener?.('change', f);
  }, []);
  return d;
}

function Titik({ n, aktif, kiri }: { n: number; aktif: number; kiri?: boolean }) {
  return (
    <div aria-hidden style={{ display: 'flex', gap: 6, alignItems: 'center', justifyContent: kiri ? 'flex-start' : 'center' }}>
      {Array.from({ length: n }, (_, i) => <span key={i} style={{ display: 'block', height: 8, width: i === aktif ? 22 : 8, borderRadius: 99, background: i === aktif ? '#F06BA8' : '#F4CFE0', transition: 'width .2s' }} />)}
    </div>
  );
}

function Kartu({ k, onBuka, onTutup, onGanti, onJadwal, onPlanner }: { k: KartuRekom; onBuka: (to: string) => void; onTutup: () => void; onGanti: () => void; onJadwal: () => void; onPlanner: () => void }) {
  const w = WARNA[k.jenis];
  const [masuk, setMasuk] = useState(false);
  const btnKecil: React.CSSProperties = { minHeight: 32, flex: 'none', borderRadius: 999, border: 'none', background: 'rgba(255,255,255,.8)', cursor: 'pointer', display: 'inline-flex', alignItems: 'center', justifyContent: 'center' };
  return (
    <article style={{ background: w.soft, borderRadius: 18, padding: '14px 14px 12px', display: 'flex', flexDirection: 'column', gap: 6 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 9 }}>
        <span aria-hidden style={{ width: 32, height: 32, flex: 'none', borderRadius: 10, background: '#fff', color: w.ink, display: 'flex', alignItems: 'center', justifyContent: 'center' }}><w.Ikon size={17} strokeWidth={2.2} /></span>
        <span style={{ flex: 1, minWidth: 0, fontFamily: NUNITO, fontWeight: 800, fontSize: 10.5, letterSpacing: '.8px', textTransform: 'uppercase', color: w.ink }}>{k.kicker}</span>
        {k.jadwal && (
          <button type="button" onClick={onGanti} style={{ ...btnKecil, gap: 4, padding: '0 11px', color: w.ink, fontFamily: NUNITO, fontWeight: 800, fontSize: 12 }}>
            <RefreshCw size={13} strokeWidth={2.6} aria-hidden /> {C.ganti}
          </button>
        )}
        <button type="button" onClick={onTutup} aria-label={C.tidakSekarang} title={C.tidakSekarang} style={{ ...btnKecil, width: 32, color: '#B0708E' }}><X size={15} strokeWidth={2.6} /></button>
      </div>
      <h3 style={{ margin: '2px 0 0', fontFamily: FREDOKA, fontWeight: 600, fontSize: 16, lineHeight: 1.3, color: PLUM }}>{k.judul}</h3>
      {k.isi && <p style={{ margin: 0, fontFamily: NUNITO, fontWeight: 600, fontSize: 12.5, lineHeight: 1.45, color: '#7A5A6B', display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>{k.isi}</p>}
      <p style={{ margin: '2px 0 0', display: 'flex', gap: 6, alignItems: 'flex-start', background: 'rgba(255,255,255,.65)', borderRadius: 10, padding: '7px 9px', fontFamily: NUNITO, fontWeight: 700, fontSize: 11.5, lineHeight: 1.4, color: PLUM }}>
        <Info size={13} strokeWidth={2.4} color={w.ink} style={{ flex: 'none', marginTop: 1 }} aria-hidden />{k.alasan}
      </p>
      {k.hariKe != null && (
        <div aria-label={`Hari ke-${k.hariKe} dari 7`} style={{ display: 'flex', gap: 4, marginTop: 2 }}>
          {Array.from({ length: 7 }, (_, i) => <span key={i} style={{ flex: 1, height: 6, borderRadius: 99, background: i < k.hariKe! ? w.ink : '#D9CFF3' }} />)}
        </div>
      )}
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginTop: 4 }}>
        {k.planner && (masuk
          ? <span role="status" style={{ minHeight: 40, display: 'inline-flex', alignItems: 'center', gap: 5, fontFamily: NUNITO, fontWeight: 800, fontSize: 13, color: '#2F6B4A' }}><CalendarCheck size={15} aria-hidden /> Sudah masuk ke {LABEL_SLOT[k.planner.slot]} hari ini</span>
          : <button type="button" onClick={() => { onPlanner(); setMasuk(true); }} style={{ minHeight: 40, borderRadius: 999, padding: '8px 16px', border: 'none', background: w.ink, color: '#fff', fontFamily: NUNITO, fontWeight: 800, fontSize: 13, cursor: 'pointer' }}>Masukkan ke {LABEL_SLOT[k.planner.slot]}</button>)}
        {k.jadwal && (
          <button type="button" onClick={onJadwal} style={{ minHeight: 40, borderRadius: 999, padding: '8px 16px', border: 'none', background: w.ink, color: '#fff', fontFamily: NUNITO, fontWeight: 800, fontSize: 13, cursor: 'pointer' }}>{C.jadwalkan}</button>
        )}
        <button type="button" onClick={() => onBuka(k.cta.to)}
          style={{ minHeight: 40, display: 'inline-flex', alignItems: 'center', gap: 4, borderRadius: 999, padding: '8px 16px', cursor: 'pointer', fontFamily: NUNITO, fontWeight: 800, fontSize: 13, ...(k.jadwal || k.planner ? { border: `1.5px solid ${w.ink}`, background: '#fff', color: w.ink } : { border: 'none', background: w.ink, color: '#fff' }) }}>
          {k.cta.label} <ChevronRight size={14} strokeWidth={2.8} aria-hidden />
        </button>
      </div>
    </article>
  );
}

// ─── Jadwalkan: hari, tanggal, jam, pengingat ────────────────────────────────
const HARI = ['Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab'];
const HARI_PANJANG = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
const BULAN = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
const JAM_CEPAT = ['07:00', '09:00', '16:00', '19:00'];
const slotDariJam = (jam: string): Waktu => { const h = Number(jam.split(':')[0]); return h < 11 ? 'pagi' : h < 17 ? 'siang' : 'malam'; };
const LABEL_SLOT: Record<Waktu, string> = { pagi: 'Pagi', siang: 'Siang', malam: 'Malam' };
const jamTitik = (j: string) => j.replace(':', '.');

function JadwalkanRekom({ idAnak, kartu, desktop, onTutup }: { idAnak: string; kartu: KartuRekom; desktop: boolean; onTutup: () => void }) {
  const w = WARNA[kartu.jenis];
  const hariIni = localISO(new Date());
  const hari = useMemo(() => Array.from({ length: 7 }, (_, i) => { const d = new Date(); d.setDate(d.getDate() + i); return { iso: localISO(d), d }; }), []);
  const [tanggal, setTanggal] = useState(hari[1]?.iso ?? hariIni);
  const [jam, setJam] = useState('16:00');
  const [ingatkan, setIngatkan] = useState(true);
  const [selesai, setSelesai] = useState(false);
  const tgl = new Date(`${tanggal}T12:00:00`);
  const ringkas = `${HARI_PANJANG[tgl.getDay()]}, ${tgl.getDate()} ${BULAN[tgl.getMonth()]} · ${jamTitik(jam)}`;
  const slot = slotDariJam(jam);

  useEffect(() => {
    const esc = (e: KeyboardEvent) => { if (e.key === 'Escape') onTutup(); };
    window.addEventListener('keydown', esc);
    return () => window.removeEventListener('keydown', esc);
  }, [onTutup]);

  const simpan = () => {
    jadwalkanKeHari(idAnak, tanggal, { slot, kegKey: null, tipe: kartu.jadwal?.tipe === 'buku' ? 'buku' : 'main', teks: `${jamTitik(jam)} · ${kartu.judul}`, label: 'Dari Rekomendasi' });
    tandaiFitur(idAnak, 'jadwalkan');
    if (ingatkan) tambahPengingat(idAnak, { tanggal, jam, judul: kartu.judul, sumber: kartu.jenis === 'main' ? 'Ajak Main' : 'Wawasan Tumbuh' });
    setSelesai(true);
  };

  const pil = (on: boolean): React.CSSProperties => ({ cursor: 'pointer', border: on ? 'none' : '1.5px solid #D6E3F2', background: on ? w.ink : '#fff', color: on ? '#fff' : '#3F6FA8' });
  const isi = selesai ? (
    <div style={{ textAlign: 'center', padding: '8px 0 4px' }}>
      <span style={{ display: 'inline-flex', width: 48, height: 48, borderRadius: '50%', background: '#E4F3EB', color: '#3F7A4F', alignItems: 'center', justifyContent: 'center' }}><CalendarCheck size={24} /></span>
      <p style={{ margin: '10px 0 0', fontFamily: FREDOKA, fontWeight: 600, fontSize: 18, color: PLUM }}>Terjadwal</p>
      <p style={{ margin: '6px 0 16px', fontFamily: NUNITO, fontWeight: 600, fontSize: 13.5, lineHeight: 1.5, color: '#8A5A74' }}>
        <b style={{ color: PLUM }}>{kartu.judul}</b> masuk ke planner <b style={{ color: PLUM }}>{ringkas}</b>, di bagian {LABEL_SLOT[slot]}.{ingatkan ? ` Pengingat muncul di lonceng ${15} menit sebelumnya.` : ''}
      </p>
      <button type="button" onClick={onTutup} style={{ minHeight: 44, borderRadius: 999, border: 'none', background: '#C6407F', color: '#fff', padding: '0 22px', fontFamily: NUNITO, fontWeight: 800, fontSize: 14, cursor: 'pointer' }}>Oke</button>
    </div>
  ) : (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
      <div style={{ display: 'flex', alignItems: 'flex-start', gap: 10 }}>
        <div style={{ flex: 1, minWidth: 0 }}>
          <p style={{ margin: 0, fontFamily: NUNITO, fontWeight: 800, fontSize: 10.5, letterSpacing: '1px', textTransform: 'uppercase', color: w.ink }}>Jadwalkan · {kartu.jenis === 'main' ? 'Ajak Main' : 'Wawasan Tumbuh'}</p>
          <h2 id="judul-jadwal-rekom" style={{ margin: '2px 0 0', fontFamily: FREDOKA, fontWeight: 600, fontSize: 20, color: PLUM }}>{kartu.judul}</h2>
        </div>
        <button type="button" onClick={onTutup} aria-label={C.tutup} style={{ width: 40, height: 40, flex: 'none', borderRadius: 999, border: 'none', background: '#FBEAF2', color: PLUM, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><X size={18} /></button>
      </div>
      <div>
        <p style={{ margin: '0 0 8px', fontFamily: NUNITO, fontWeight: 800, fontSize: 13.5, color: PLUM }}>Hari dan tanggal</p>
        <div role="radiogroup" aria-label="Tanggal" style={{ display: 'flex', gap: 8, overflowX: 'auto', paddingBottom: 2 }}>
          {hari.map(({ iso, d }, i) => {
            const on = tanggal === iso;
            return (
              <button key={iso} type="button" role="radio" aria-checked={on} onClick={() => setTanggal(iso)}
                style={{ ...pil(on), flex: 'none', width: 58, minHeight: 66, borderRadius: 16, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 1, fontFamily: NUNITO }}>
                <span style={{ fontWeight: 700, fontSize: 11 }}>{HARI[d.getDay()]}</span>
                <span style={{ fontFamily: FREDOKA, fontWeight: 600, fontSize: 19 }}>{d.getDate()}</span>
                <span style={{ fontWeight: 700, fontSize: 9.5, opacity: 0.85 }}>{i === 0 ? 'Hari ini' : i === 1 ? 'Besok' : BULAN[d.getMonth()]}</span>
              </button>
            );
          })}
        </div>
        <label style={{ marginTop: 8, display: 'inline-flex', alignItems: 'center', gap: 8, minHeight: 38, borderRadius: 999, padding: '0 12px', border: '1.5px dashed #D6E3F2', background: '#fff', color: '#3F6FA8', fontFamily: NUNITO, fontWeight: 800, fontSize: 12.5 }}>
          <CalendarDays size={15} aria-hidden /> Tanggal lain
          <input type="date" value={tanggal} min={hariIni} onChange={e => setTanggal(e.target.value || tanggal)} style={{ border: 'none', background: '#EEF4FB', borderRadius: 8, padding: '3px 6px', fontFamily: NUNITO, fontWeight: 700, fontSize: 12.5, color: '#3F6FA8' }} />
        </label>
      </div>
      <div>
        <p style={{ margin: '0 0 8px', fontFamily: NUNITO, fontWeight: 800, fontSize: 13.5, color: PLUM }}>Jam</p>
        <div role="radiogroup" aria-label="Jam" style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center' }}>
          {JAM_CEPAT.map(j => (
            <button key={j} type="button" role="radio" aria-checked={jam === j} onClick={() => setJam(j)}
              style={{ ...pil(jam === j), minHeight: 38, borderRadius: 999, padding: '0 14px', fontFamily: NUNITO, fontWeight: 800, fontSize: 13 }}>{jamTitik(j)}</button>
          ))}
          <label style={{ display: 'inline-flex', alignItems: 'center', gap: 6, minHeight: 38, borderRadius: 999, padding: '0 12px', border: `1.5px solid ${JAM_CEPAT.includes(jam) ? '#D6E3F2' : w.ink}`, background: '#fff', color: '#3F6FA8', fontFamily: NUNITO, fontWeight: 800, fontSize: 13 }}>
            Jam lain
            <input type="time" value={jam} onChange={e => e.target.value && setJam(e.target.value)} style={{ border: 'none', background: '#EEF4FB', borderRadius: 8, padding: '3px 6px', fontFamily: NUNITO, fontWeight: 700, fontSize: 13, color: '#3F6FA8' }} />
          </label>
        </div>
      </div>
      <label style={{ display: 'flex', alignItems: 'center', gap: 9, fontFamily: NUNITO, fontWeight: 700, fontSize: 13.5, color: PLUM, cursor: 'pointer' }}>
        <input type="checkbox" checked={ingatkan} onChange={e => setIngatkan(e.target.checked)} style={{ width: 20, height: 20, accentColor: w.ink }} />
        Ingatkan aku lewat lonceng 15 menit sebelumnya
      </label>
      <p style={{ margin: 0, background: '#EEF4FB', borderRadius: 12, padding: '10px 12px', fontFamily: NUNITO, fontWeight: 700, fontSize: 12.5, lineHeight: 1.45, color: '#3F6FA8' }}>
        Masuk ke planner <b>{ringkas}</b>, di bagian {LABEL_SLOT[slot]}.
      </p>
      <div style={{ display: 'flex', gap: 8 }}>
        <button type="button" onClick={onTutup} style={{ flex: 1, minHeight: 46, borderRadius: 999, border: '1.5px solid #F2DDE7', background: '#fff', color: '#8A5A74', fontFamily: NUNITO, fontWeight: 800, fontSize: 14, cursor: 'pointer' }}>Batal</button>
        <button type="button" onClick={simpan} style={{ flex: 2, minHeight: 46, borderRadius: 999, border: 'none', background: w.ink, color: '#fff', fontFamily: NUNITO, fontWeight: 800, fontSize: 14, cursor: 'pointer' }}>Simpan ke planner</button>
      </div>
    </div>
  );

  return createPortal(
    <div onClick={onTutup} style={{ position: 'fixed', inset: 0, zIndex: 80, background: 'rgba(58,37,48,.42)', display: 'flex', alignItems: desktop ? 'center' : 'flex-end', justifyContent: 'center', padding: desktop ? 20 : 0 }}>
      <div role="dialog" aria-modal="true" aria-labelledby="judul-jadwal-rekom" onClick={e => e.stopPropagation()}
        style={{ width: desktop ? 480 : '100%', maxHeight: '92vh', overflowY: 'auto', boxSizing: 'border-box', background: '#fff', borderRadius: desktop ? 28 : '26px 26px 0 0', padding: desktop ? 24 : '10px 16px 24px', boxShadow: '0 30px 70px -30px rgba(58,37,48,.7)' }}>
        {!desktop && <div aria-hidden style={{ width: 44, height: 5, borderRadius: 99, background: '#E9CBD9', margin: '0 auto 12px' }} />}
        {isi}
      </div>
    </div>,
    document.body,
  );
}

// ─── Pop-up per halaman ──────────────────────────────────────────────────────
function PopupRekom({ idAnak, halaman, mulai, desktop, onTutup, onBuka, tutupKartu, ganti, onJadwal, jawabYa, jawabBukan, onAman, onCaranya, onKenaliNanti, onKenaliTahu }: {
  idAnak: string; halaman: HalamanRekom[]; mulai: number; desktop: boolean; onTutup: () => void; onBuka: (to: string) => void;
  tutupKartu: (k: string) => void; ganti: (k: KartuRekom) => void; onJadwal: (k: KartuRekom) => void;
  jawabYa: () => void; jawabBukan: () => void; onAman: () => void;
  onCaranya: (f: FiturRekah) => void; onKenaliNanti: (id: string) => void; onKenaliTahu: (id: string) => void;
}) {
  const [idx, setIdx] = useState(Math.min(mulai, Math.max(0, halaman.length - 1)));
  useEffect(() => { if (idx > halaman.length - 1) setIdx(Math.max(0, halaman.length - 1)); }, [halaman.length, idx]);
  const h = halaman[idx];
  const n = halaman.length;
  const geserX = useRef<number | null>(null);
  const ke = (i: number) => setIdx(Math.max(0, Math.min(n - 1, i)));

  useEffect(() => {
    const k = (e: KeyboardEvent) => { if (e.key === 'Escape') onTutup(); if (e.key === 'ArrowRight') ke(idx + 1); if (e.key === 'ArrowLeft') ke(idx - 1); };
    window.addEventListener('keydown', k);
    const lama = document.body.style.overflow; document.body.style.overflow = 'hidden';
    return () => { window.removeEventListener('keydown', k); document.body.style.overflow = lama; };
  }, [idx, n, onTutup]); // eslint-disable-line react-hooks/exhaustive-deps

  const buka = (to: string) => { onTutup(); onBuka(to); };
  const berikut = idx + 1 < n ? halaman[idx + 1] : null;
  const panah = (arah: -1 | 1) => {
    const ada = arah < 0 ? idx > 0 : idx < n - 1;
    return (
      <button type="button" aria-label={arah < 0 ? 'Halaman sebelumnya' : 'Halaman berikutnya'} disabled={!ada} onClick={e => { e.stopPropagation(); ke(idx + arah); }}
        style={{ position: 'absolute', top: '50%', [arah < 0 ? 'left' : 'right']: 'max(16px, calc(50% - 410px - 92px))', transform: 'translateY(-50%)', width: 56, height: 56, borderRadius: 999, border: 'none', background: ada ? '#fff' : 'rgba(255,255,255,.35)', color: '#B4477F', cursor: ada ? 'pointer' : 'default', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 12px 30px -14px rgba(58,37,48,.6)' }}>
        {arah < 0 ? <ChevronLeft size={28} strokeWidth={2.6} /> : <ChevronRight size={28} strokeWidth={2.6} />}
      </button>
    );
  };

  if (!h) return null;
  const konten = (
    <>
      <div style={{ display: 'flex', alignItems: 'flex-start', gap: 10 }}>
        <div style={{ flex: 1, minWidth: 0 }}>
          <p style={{ margin: 0, fontFamily: NUNITO, fontWeight: 800, fontSize: 10.5, letterSpacing: '1px', textTransform: 'uppercase', color: '#D2559A' }}>{C.label} · {C.dariN(idx + 1, n)}</p>
          <h2 id="judul-popup-rekom" style={{ margin: '2px 0 0', fontFamily: FREDOKA, fontWeight: 600, fontSize: 20, color: PLUM }}>{h.judul}</h2>
          <p style={{ margin: '1px 0 0', fontFamily: NUNITO, fontWeight: 600, fontSize: 12, color: '#8A5A74' }}>{h.sub}</p>
        </div>
        <button type="button" onClick={onTutup} aria-label={C.tutup} style={{ width: 40, height: 40, flex: 'none', borderRadius: 999, border: 'none', background: '#FBEAF2', color: PLUM, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><X size={18} /></button>
      </div>
      {n > 1 && (
        <div role="tablist" aria-label="Halaman rekomendasi" style={{ display: 'flex', gap: 6, overflowX: 'auto', paddingBottom: 2 }}>
          {halaman.map((x, i) => {
            const on = i === idx; const ink = TINTA_HAL[x.kunci];
            return (
              <button key={x.kunci} type="button" role="tab" aria-selected={on} onClick={() => ke(i)}
                style={{ flex: 'none', display: 'inline-flex', alignItems: 'center', gap: 5, minHeight: 34, borderRadius: 999, padding: '0 12px', fontFamily: NUNITO, fontWeight: 800, fontSize: 12, cursor: 'pointer', background: on ? ink : '#fff', color: on ? '#fff' : ink, border: `1.5px solid ${on ? ink : '#F0DCE6'}` }}>
                {x.judul}
                <span style={{ minWidth: 18, height: 18, borderRadius: 99, background: on ? 'rgba(255,255,255,.3)' : '#FBEFF4', fontSize: 11, display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>{x.kartu.length}</span>
              </button>
            );
          })}
        </div>
      )}
      <div role="tabpanel" aria-labelledby="judul-popup-rekom"
        onTouchStart={e => { geserX.current = e.touches[0].clientX; }}
        onTouchEnd={e => { const a = geserX.current; geserX.current = null; if (a == null) return; const dx = e.changedTouches[0].clientX - a; if (Math.abs(dx) > 50) ke(idx + (dx < 0 ? 1 : -1)); }}
        style={{ position: 'relative', flex: 1, minHeight: 0, overflowY: 'auto', overflowX: 'hidden', paddingRight: !desktop && berikut ? 10 : 0 }}>
        <div style={{ display: 'grid', gridTemplateColumns: desktop && h.kartu.length > 1 ? 'repeat(2, minmax(0,1fr))' : 'minmax(0,1fr)', gap: desktop ? 14 : 10, alignItems: 'start' }}>
          {h.kartu.map(k => k.fitur ? (
            <KartuKenali key={k.kunci} f={k.fitur} alasan={k.alasan} onCaranya={() => onCaranya(k.fitur!)} onCoba={() => buka(alamatCoba(k.fitur!))}
              onNanti={() => onKenaliNanti(k.fitur!.id)} onTahu={() => onKenaliTahu(k.fitur!.id)} />
          ) : k.tangkap ? (
            <KartuTangkap key={k.kunci} tangkapan={k.tangkap} judul={k.judul} onYa={jawabYa} onBukan={jawabBukan} />
          ) : k.tercatat ? (
            <KartuTercatat key={k.kunci} idAnak={idAnak} tema={k.tercatat} judul={k.judul} onUbah={() => buka(k.cta.to)} />
          ) : (
            <Kartu key={k.kunci} k={k} onBuka={to => (k.jenis === 'aman' ? onAman() : buka(to))} onTutup={() => tutupKartu(k.kunci)} onGanti={() => ganti(k)} onJadwal={() => onJadwal(k)}
              onPlanner={() => { if (k.planner) tambahPanduanKePapan(idAnak, localISO(new Date()), { slot: k.planner.slot, nm: k.planner.nm, langkah: [k.planner.detail], label: 'Ajakan minggu ini' }); }} />
          ))}
        </div>
        {!desktop && berikut && (
          <div aria-hidden style={{ position: 'absolute', top: 0, right: 0, width: 8, height: 200, borderRadius: '12px 0 0 12px', background: WARNA[berikut.kartu[0]?.jenis ?? 'bantu'].soft }} />
        )}
      </div>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10, ...(desktop ? {} : { borderTop: '1px solid #F6E6EE', margin: '0 -16px', padding: '10px 16px 0', background: '#fff' }) }}>
        {idx > 0
          ? <button type="button" onClick={() => ke(idx - 1)} aria-label="Sebelumnya" style={{ width: 44, height: 44, flex: 'none', borderRadius: 999, border: '1.5px solid #F2DDE7', background: '#fff', color: '#B4477F', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><ChevronLeft size={20} strokeWidth={2.6} /></button>
          : <span style={{ width: 44 }} />}
        <Titik n={n} aktif={idx} />
        <button type="button" onClick={() => (berikut ? ke(idx + 1) : onTutup())}
          style={{ minHeight: 44, borderRadius: 999, border: 'none', background: '#C6407F', color: '#fff', padding: '0 16px', fontFamily: NUNITO, fontWeight: 800, fontSize: 13, cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: 4 }}>
          {berikut ? <>{C.berikutnya(berikut.judul)} <ChevronRight size={15} strokeWidth={2.6} /></> : C.selesai}
        </button>
      </div>
      {!desktop && n > 1 && <p style={{ margin: '-4px 0 0', textAlign: 'center', fontFamily: NUNITO, fontWeight: 700, fontSize: 11, color: '#B48DA3' }}>{C.geser}</p>}
    </>
  );

  return createPortal(
    <div onClick={onTutup} style={{ position: 'fixed', inset: 0, zIndex: 70, background: 'rgba(58,37,48,.42)' }}>
      {desktop ? (
        <>
          <div role="dialog" aria-modal="true" aria-labelledby="judul-popup-rekom" onClick={e => e.stopPropagation()}
            style={{ position: 'absolute', left: '50%', top: '50%', transform: 'translate(-50%,-50%)', width: 'min(820px, calc(100vw - 200px))', maxHeight: 'min(700px, calc(100vh - 60px))', boxSizing: 'border-box', background: '#FFF7FA', borderRadius: 28, padding: '22px 26px 18px', display: 'flex', flexDirection: 'column', gap: 14, boxShadow: '0 30px 70px -30px rgba(58,37,48,.7)' }}>
            {konten}
            {berikut && <>
              <div aria-hidden style={{ position: 'absolute', right: -16, top: 26, bottom: 26, width: 16, borderRadius: '0 22px 22px 0', background: '#FBD7E7', zIndex: -1 }} />
              <div aria-hidden style={{ position: 'absolute', right: -30, top: 52, bottom: 52, width: 14, borderRadius: '0 18px 18px 0', background: '#FDE9F2', zIndex: -2 }} />
            </>}
          </div>
          {n > 1 && panah(-1)}
          {n > 1 && panah(1)}
        </>
      ) : (
        <div role="dialog" aria-modal="true" aria-labelledby="judul-popup-rekom" onClick={e => e.stopPropagation()}
          style={{ position: 'absolute', left: 0, right: 0, bottom: 0, top: 48, background: '#FFF7FA', borderRadius: '26px 26px 0 0', display: 'flex', flexDirection: 'column', gap: 10, padding: '8px 16px 18px', boxSizing: 'border-box' }}>
          <div aria-hidden style={{ alignSelf: 'center', width: 44, height: 5, borderRadius: 99, background: '#E9CBD9' }} />
          {konten}
        </div>
      )}
    </div>,
    document.body,
  );
}

// ─── Kartu sampul ────────────────────────────────────────────────────────────
export default function RekomendasiRekah({ idAnak, aktif, onBuka }: { idAnak: string; aktif?: readonly { tag: TagPenyesuaian; judul?: string }[]; onBuka?: (to: string) => void }) {
  const desktop = useDesktop();
  const { halaman, jumlah, nama, tutupKartu, ganti, adaDitutup, jawabYa, jawabBukan, tutupAman, kenaliNanti, kenaliTahu } = useRekomendasiRekah(idAnak, aktif);
  const [buka, setBukaState] = useState<number | null>(null);
  const setBuka = (i: number | null) => { if (i !== null) tandaiFitur(idAnak, 'rekomendasi'); setBukaState(i); };
  const [tutorial, setTutorial] = useState<FiturRekah | null>(null);
  const [aman, setAman] = useState(false);
  const [jadwal, setJadwal] = useState<KartuRekom | null>(null);
  const pergi = (to: string) => onBuka?.(to);

  if (halaman.length === 0) {
    return (
      <section aria-label={C.label} style={{ background: '#fff', border: '1px solid #F6E6EE', borderRadius: 22, padding: 18, textAlign: 'center' }}>
        <p style={{ margin: 0, fontFamily: NUNITO, fontWeight: 800, fontSize: 10.5, letterSpacing: '1px', textTransform: 'uppercase', color: '#D2559A' }}>{C.label}</p>
        <p style={{ margin: '6px 0 0', fontFamily: FREDOKA, fontWeight: 600, fontSize: 15, color: PLUM }}>{adaDitutup ? C.semuaDitutup : C.kosongJudul}</p>
        <p style={{ margin: '3px 0 0', fontFamily: NUNITO, fontWeight: 600, fontSize: 12.5, lineHeight: 1.45, color: '#8A5A74' }}>{adaDitutup ? C.semuaDitutupIsi : C.kosongIsi}</p>
        {!adaDitutup && (
          <button type="button" onClick={() => pergi('/dashboard/tier2/kelola?tab=keluarga')}
            style={{ marginTop: 10, minHeight: 38, borderRadius: 999, padding: '6px 14px', border: '1.5px solid #F2C9DC', background: '#fff', color: '#B4477F', fontFamily: NUNITO, fontWeight: 800, fontSize: 12.5, cursor: 'pointer' }}>
            {C.kosongCta} ›
          </button>
        )}
      </section>
    );
  }

  return (
    <>
      <section aria-labelledby="judul-sampul-rekom" data-sorot="rekomendasi" onClick={() => setBuka(0)}
        style={{ position: 'relative', isolation: 'isolate', background: 'linear-gradient(150deg,#FDE3EF,#FFF7FA 60%,#FFF1DC)', border: '2px solid #FBDDEC', borderRadius: 22, padding: '16px 16px 14px', cursor: 'pointer', marginRight: halaman.length > 1 ? 14 : 0 }}>
        {halaman.length > 1 && <>
          <span aria-hidden style={{ position: 'absolute', right: -10, top: 12, bottom: 12, width: 10, borderRadius: '0 16px 16px 0', background: '#FBD7E7', zIndex: -1 }} />
          {halaman.length > 2 && <span aria-hidden style={{ position: 'absolute', right: -18, top: 24, bottom: 24, width: 8, borderRadius: '0 14px 14px 0', background: '#FDE9F2', zIndex: -2 }} />}
        </>}
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <span aria-hidden style={{ width: 34, height: 34, flex: 'none', borderRadius: 11, background: '#fff', color: '#D2559A', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Sparkles size={17} strokeWidth={2.2} /></span>
          <div style={{ minWidth: 0 }}>
            <p style={{ margin: 0, fontFamily: NUNITO, fontWeight: 800, fontSize: 10.5, letterSpacing: '1px', textTransform: 'uppercase', color: '#D2559A' }}>{C.label}</p>
            <h2 id="judul-sampul-rekom" style={{ margin: '1px 0 0', fontFamily: FREDOKA, fontWeight: 600, fontSize: 18, color: PLUM }}>{C.judulSampul(jumlah, nama)}</h2>
          </div>
        </div>
        <ul style={{ listStyle: 'none', margin: '10px 0 0', padding: 0 }}>
          {halaman.map((h, i) => (
            <li key={h.kunci}>
              <button type="button" onClick={e => { e.stopPropagation(); setBuka(i); }}
                style={{ width: '100%', display: 'flex', alignItems: 'center', gap: 9, padding: '8px 0', border: 'none', borderTop: '1px solid #F6E6EE', background: 'none', cursor: 'pointer', textAlign: 'left' }}>
                <span aria-hidden style={{ width: 10, height: 10, flex: 'none', borderRadius: 99, background: TINTA_HAL[h.kunci] }} />
                <span style={{ flex: 'none', fontFamily: NUNITO, fontWeight: 800, fontSize: 13.5, color: PLUM }}>{h.judul}</span>
                <span style={{ flex: 1, minWidth: 0, textAlign: 'right', fontFamily: NUNITO, fontWeight: 700, fontSize: 12, color: '#8A5A74', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{h.ringkas}</span>
              </button>
            </li>
          ))}
        </ul>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10, marginTop: 10 }}>
          {halaman.length > 1 ? <Titik n={halaman.length} aktif={0} kiri /> : <span />}
          <button type="button" onClick={e => { e.stopPropagation(); setBuka(0); }}
            style={{ minHeight: 42, borderRadius: 999, border: 'none', background: '#C6407F', color: '#fff', padding: '0 16px', fontFamily: NUNITO, fontWeight: 800, fontSize: 13, cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: 4 }}>
            {C.lihat(halaman.length)} <ChevronRight size={15} strokeWidth={2.6} />
          </button>
        </div>
      </section>

      {buka !== null && (
        <PopupRekom idAnak={idAnak} halaman={halaman} mulai={buka} desktop={desktop} onTutup={() => setBuka(null)} onBuka={pergi}
          tutupKartu={tutupKartu} ganti={ganti} onJadwal={k => setJadwal(k)}
          jawabYa={() => { jawabYa(); }} jawabBukan={jawabBukan} onAman={() => setAman(true)}
          onCaranya={f => setTutorial(f)} onKenaliNanti={kenaliNanti} onKenaliTahu={kenaliTahu} />
      )}
      {tutorial && (
        <TutorialFitur f={tutorial} onTutup={() => setTutorial(null)}
          onCoba={() => { const f = tutorial; setTutorial(null); setBuka(null); pergi(alamatCoba(f)); }} />
      )}
      {aman && (
        <LembarDukungan onTutup={() => { tutupAman(); setAman(false); }}
          onBukaPanduan={() => { setAman(false); setBuka(null); pergi('/dashboard/tier2/bantu?situasi=saya_mudah_marah'); }} />
      )}
      {jadwal && <JadwalkanRekom idAnak={idAnak} kartu={jadwal} desktop={desktop} onTutup={() => setJadwal(null)} />}
    </>
  );
}
