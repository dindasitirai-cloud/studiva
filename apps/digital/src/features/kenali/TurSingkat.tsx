// =============================================================
// TurSingkat (Phase 65) — tur 5 bagian untuk pengguna baru: sambutan → Beranda, Bekal, Kelola,
// Bantu, Profil Anak → selesai. Tiap langkah membuka halaman bagian itu dan menyorot menunya:
// HP di navigasi bawah, desktop di sidebar (elemen [data-tur="<id>"]).
// Muncul sekali setelah wizard akun baru; dicatat terpisah untuk HP dan desktop.
// Bisa dilihat lagi dari Profil Anak › Lihat tur lagi.
// Copy DRAF — menunggu tinjauan Psikolog Fitri Effendy.
// =============================================================
import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { useLocation, useNavigate } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { COPY_KENALI, fiturDariAlamat, selesaiTur, tandaiFitur, useStatusTur } from './kenaliData';
import { useDesktopRekah } from './TutorialFitur';
import { cariTampil, LapisanSorot, useKotak } from './SorotFitur';

const PINK = '#C6407F';
const PLUM = '#6E3B57';
const NUNITO = 'Nunito, sans-serif';
const FREDOKA = 'Fredoka, sans-serif';
const T = COPY_KENALI.tur;
const D = '/dashboard/tier2';

/** Sedang tur: pelacak fitur yang dibuka tidak mencatat halaman yang dibuka oleh tur. */
let turBerjalan = false;

/** Mencatat bagian & tab yang dibuka lewat alamat sebagai fitur yang sudah dibuka (Kenali Rekah). */
export function PelacakFitur({ idAnak, jumlahAnak = 1 }: { idAnak: string; jumlahAnak?: number }) {
  const { pathname, search } = useLocation();
  useEffect(() => { if (jumlahAnak > 1) tandaiFitur(idAnak, 'tambah-anak'); }, [jumlahAnak, idAnak]);
  useEffect(() => {
    if (turBerjalan) return;
    for (const f of fiturDariAlamat(pathname, search)) tandaiFitur(idAnak, f);
  }, [pathname, search, idAnak]);
  return null;
}

interface LangkahTur { id: string; to: string; judul: string; ket: (n: string) => string; poin: (n: string) => string[]; mulai: (n: string) => string; warna: string }
export const LANGKAH_TUR: LangkahTur[] = [
  { id: 'beranda', to: D, judul: 'Beranda', warna: '#C6407F', ket: n => `Ringkasan harimu bersama ${n}.`,
    poin: () => ['Rencana hari ini: kegiatan pagi, siang, malam', 'Rekomendasi dari Rekah: saran yang dipilih untukmu', 'Satu kalimat Jurnal untuk hari ini'], mulai: () => 'Ketuk kartu Rekomendasi dari Rekah.' },
  { id: 'bekal', to: `${D}/bekal`, judul: 'Bekal', warna: '#5F84E6', ket: () => 'Bahan untuk menemani tumbuhnya, sesuai usia.',
    poin: () => ['Ajak Main: ide main singkat', 'Wawasan Tumbuh: bacaan pendek untukmu', 'Kebiasaan Baik: dari nilai keluargamu'], mulai: () => 'Pilih satu Ajak Main untuk hari ini.' },
  { id: 'kelola', to: `${D}/kelola`, judul: 'Kelola', warna: '#B07A1E', ket: () => 'Tempat mengatur keseharian keluarga.',
    poin: () => ['Irama Keseharian: planner pagi, siang, malam', 'Jurnal: cerita dan foto harian', 'Kehidupan Keluarga: anak, pengasuh, dan rumah'], mulai: () => 'Centang satu kegiatan hari ini.' },
  { id: 'bantu', to: `${D}/bantu`, judul: 'Bantu', warna: '#8B6FD6', ket: () => 'Saat hari terasa sulit, atau ada yang ingin kamu tumbuhkan.',
    poin: () => ['Sedang terjadi: langkah untuk situasi sekarang', 'Saya ingin…: panduan untuk tujuanmu', 'Forum dan Tanya Psikolog'], mulai: () => 'Lihat daftar situasi yang sedang terjadi.' },
  { id: 'profil-anak', to: `${D}/profil-anak`, judul: 'Profil Anak', warna: '#B4477F', ket: n => `Semua tentang ${n} di satu tempat.`,
    poin: n => ['Yang terlihat 3 minggu ini', `Kartu untuk yang menjaga ${n}`, 'Saran dari Rekah: atur yang boleh dibaca'], mulai: n => `Lengkapi profil ${n}.` },
];

function Titik({ i }: { i: number }) {
  return <div aria-hidden style={{ display: 'flex', gap: 5 }}>{LANGKAH_TUR.map((_, j) => <span key={j} style={{ display: 'block', height: 7, width: j === i ? 20 : 7, borderRadius: 99, background: j === i ? PINK : '#F1D3E1' }} />)}</div>;
}

function KotakTengah({ children }: { children: React.ReactNode }) {
  return (
    <div style={{ position: 'fixed', inset: 0, zIndex: 95, background: 'rgba(58,37,48,.55)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 22 }}>
      <div role="dialog" aria-modal="true" aria-labelledby="judul-tur" style={{ width: 'min(380px, 100%)', background: '#fff', borderRadius: 26, padding: '22px 20px', textAlign: 'center', display: 'flex', flexDirection: 'column', gap: 8, boxShadow: '0 30px 60px -30px rgba(58,37,48,.7)' }}>
        {children}
      </div>
    </div>
  );
}

export default function TurSingkat({ idAnak, nama }: { idAnak: string; nama: string }) {
  const desktop = useDesktopRekah();
  const tampilan = desktop ? 'desktop' : 'hp';
  const status = useStatusTur(idAnak);
  const navigate = useNavigate();
  const perlu = !!status.baru && !status[tampilan];
  const [langkah, setLangkah] = useState(-1); // -1 sambutan, 0–4 bagian, 5 selesai
  const [el, setEl] = useState<HTMLElement | null>(null);
  const r = useKotak(el);

  useEffect(() => { if (perlu) setLangkah(-1); }, [perlu]);
  useEffect(() => { turBerjalan = perlu && langkah >= 0 && langkah < LANGKAH_TUR.length; return () => { turBerjalan = false; }; }, [perlu, langkah]);

  const L = langkah >= 0 && langkah < LANGKAH_TUR.length ? LANGKAH_TUR[langkah] : null;
  useEffect(() => {
    setEl(null);
    if (!perlu || !L) return;
    navigate(L.to);
    let n = 0;
    const t = setInterval(() => {
      const e = cariTampil(`[data-tur="${L.id}"]`);
      if (e || ++n > 12) { clearInterval(t); setEl(e); }
    }, 150);
    return () => clearInterval(t);
  }, [perlu, L, navigate]);

  if (!perlu) return null;
  const selesai = (keBeranda = false) => { selesaiTur(idAnak, tampilan); setLangkah(-1); if (keBeranda) navigate(D); };

  if (langkah === -1) {
    return createPortal(
      <KotakTengah>
        <img src="/images/logo-rekah-icon.png" alt="Rekah" width={120} height={120} style={{ display: 'block', margin: '-22px auto -18px', objectFit: 'contain' }} />
        <h2 id="judul-tur" style={{ margin: 0, fontFamily: FREDOKA, fontWeight: 600, fontSize: 21, color: PLUM }}>{T.sambutJudul}</h2>
        <p style={{ margin: 0, fontFamily: NUNITO, fontWeight: 600, fontSize: 13.5, lineHeight: 1.5, color: '#7A5A6B' }}>{T.sambutIsi}</p>
        <button type="button" autoFocus onClick={() => setLangkah(0)} style={{ marginTop: 8, minHeight: 46, borderRadius: 999, border: 'none', background: PINK, color: '#fff', fontFamily: NUNITO, fontWeight: 800, fontSize: 14, cursor: 'pointer' }}>{T.mulai}</button>
        <button type="button" onClick={() => selesai()} style={{ minHeight: 40, border: 'none', background: 'none', fontFamily: NUNITO, fontWeight: 800, fontSize: 13, color: '#A98BA0', cursor: 'pointer' }}>{T.nanti}</button>
      </KotakTengah>,
      document.body,
    );
  }

  if (langkah >= LANGKAH_TUR.length) {
    return createPortal(
      <KotakTengah>
        <div aria-hidden style={{ fontSize: 34 }}>✨</div>
        <h2 id="judul-tur" style={{ margin: 0, fontFamily: FREDOKA, fontWeight: 600, fontSize: 21, color: PLUM }}>{T.akhirJudul}</h2>
        <p style={{ margin: 0, fontFamily: NUNITO, fontWeight: 600, fontSize: 13.5, lineHeight: 1.5, color: '#7A5A6B' }}>{T.akhirIsi}</p>
        <p style={{ margin: '2px 0 0', fontFamily: NUNITO, fontWeight: 700, fontSize: 12, color: '#A98BA0' }}>{T.akhirCatatan}</p>
        <button type="button" autoFocus onClick={() => selesai(true)} style={{ marginTop: 8, minHeight: 46, borderRadius: 999, border: 'none', background: PINK, color: '#fff', fontFamily: NUNITO, fontWeight: 800, fontSize: 14, cursor: 'pointer' }}>{T.keBeranda}</button>
      </KotakTengah>,
      document.body,
    );
  }

  if (!L) return null;
  const isi = (
    <>
      <p style={{ margin: 0, fontFamily: NUNITO, fontWeight: 800, fontSize: 10.5, letterSpacing: '1px', textTransform: 'uppercase', color: L.warna }}>{T.kicker(langkah + 1)}</p>
      <h2 id="judul-tur" style={{ margin: '3px 0 0', fontFamily: FREDOKA, fontWeight: 600, fontSize: 19, color: PLUM }}>{L.judul}</h2>
      <p style={{ margin: '2px 0 8px', fontFamily: NUNITO, fontWeight: 700, fontSize: 13, lineHeight: 1.45, color: '#5E3A4D' }}>{L.ket(nama)}</p>
      <ul style={{ margin: 0, padding: 0, listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 5 }}>
        {L.poin(nama).map(p => <li key={p} style={{ display: 'flex', gap: 7, fontFamily: NUNITO, fontWeight: 600, fontSize: 12.5, lineHeight: 1.4, color: '#6E4A5E' }}><span aria-hidden style={{ color: L.warna, fontWeight: 800 }}>•</span>{p}</li>)}
      </ul>
      <p style={{ margin: '9px 0 0', borderRadius: 10, background: '#FFF7FA', padding: '7px 9px', fontFamily: NUNITO, fontWeight: 700, fontSize: 12, color: PLUM }}><span style={{ color: L.warna }}>{T.mulaiDari}</span> {L.mulai(nama)}</p>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 10, gap: 8 }}>
        <button type="button" onClick={() => selesai()} style={{ minHeight: 40, border: 'none', background: 'none', fontFamily: NUNITO, fontWeight: 800, fontSize: 12.5, color: '#A98BA0', cursor: 'pointer' }}>{T.lewati}</button>
        <Titik i={langkah} />
        <button type="button" autoFocus onClick={() => setLangkah(langkah + 1)} style={{ minHeight: 40, borderRadius: 999, border: 'none', background: PINK, color: '#fff', padding: '0 16px', fontFamily: NUNITO, fontWeight: 800, fontSize: 13, cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: 3 }}>
          {langkah === LANGKAH_TUR.length - 1 ? T.selesai : <>{T.berikutnya} <ChevronRight size={14} strokeWidth={2.8} aria-hidden /></>}
        </button>
      </div>
    </>
  );
  // Posisi kotak: HP di atas navigasi bawah; desktop di kanan sidebar. Tanpa elemen menu → di tengah bawah.
  const lebar = Math.min(desktop ? 360 : 380, window.innerWidth - 28);
  const posisi: React.CSSProperties = r
    ? desktop
      ? { left: r.right + 18, top: Math.max(16, Math.min(r.top + r.height / 2 - 150, window.innerHeight - 340)) }
      : { left: (window.innerWidth - lebar) / 2, bottom: window.innerHeight - r.top + 18 }
    : { left: (window.innerWidth - lebar) / 2, bottom: 24 };
  return createPortal(
    <>
      {r ? <LapisanSorot r={r} bulat={!desktop} /> : <div aria-hidden style={{ position: 'fixed', inset: 0, zIndex: 90, background: 'rgba(58,37,48,.55)' }} />}
      <div role="dialog" aria-modal="true" aria-labelledby="judul-tur" style={{ position: 'fixed', zIndex: 95, width: lebar, boxSizing: 'border-box', background: '#fff', borderRadius: 22, padding: 16, boxShadow: '0 24px 50px -24px rgba(58,37,48,.7)', ...posisi }}>
        {isi}
      </div>
    </>,
    document.body,
  );
}
