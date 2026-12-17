// =============================================================
// SampulJurnal — sampul Buku Perjalanan sebelum isi Jurnal tampil (Phase 38).
// Tab Jurnal di Kelola membuka sampul dulu; diketuk → sampul berputar terbuka → isi jurnal.
// Warna mengikuti buku jurnal (sampul plum #7A3D5E + pita pink) dan memuat logo Rekah.
// Ukuran: desktop ±400 × 540 px, HP selebar layar (maks 340 px) dengan rasio yang sama.
// Menghormati prefers-reduced-motion. Copy DRAFT → Fitri.
// =============================================================
import React, { useEffect, useRef, useState } from 'react';
import { plant, Tanaman } from '../beranda/komponen/plant';

const CSS = `
.sj-wrap{display:flex;justify-content:center;padding:8px 0 24px;perspective:1600px}
.sj-buku{position:relative;width:400px;max-width:100%;aspect-ratio:400/540;border:0;padding:0;cursor:pointer;background:none;transform-style:preserve-3d;transform-origin:left center;transition:transform .55s cubic-bezier(.4,.1,.3,1),opacity .55s ease}
.sj-buku.buka{transform:rotateY(-78deg);opacity:0}
.sj-buku:focus-visible{outline:3px solid #F06BA8;outline-offset:6px;border-radius:28px}
.sj-sampul{position:absolute;inset:0;border-radius:14px 30px 30px 14px;background:radial-gradient(circle at 80% 12%,rgba(255,255,255,.13),transparent 46%),linear-gradient(155deg,#8A4A6B,#7A3D5E 55%,#69334F);box-shadow:0 40px 70px -40px rgba(90,40,70,.85),inset 0 0 0 1px rgba(255,255,255,.06);overflow:hidden}
.sj-punggung{position:absolute;left:0;top:0;bottom:0;width:30px;background:linear-gradient(90deg,rgba(0,0,0,.18),rgba(0,0,0,.04));border-right:1px solid rgba(255,255,255,.08)}
.sj-jahit{position:absolute;left:38px;top:16px;bottom:16px;width:2px;background:repeating-linear-gradient(0deg,rgba(255,255,255,.32) 0 8px,transparent 8px 16px)}
.sj-pita{position:absolute;right:64px;top:-4px;width:22px;height:70px;background:#F06BA8;clip-path:polygon(0 0,100% 0,100% 100%,50% 84%,0 100%);box-shadow:0 6px 10px -6px rgba(0,0,0,.35)}
.sj-label{position:absolute;left:62px;right:34px;top:20%;background:#FFFCF6;border-radius:20px;padding:24px 20px 22px;text-align:center;box-shadow:0 14px 26px -16px rgba(0,0,0,.45),0 0 0 6px rgba(255,252,246,.16)}
.sj-logo{display:flex;align-items:center;justify-content:center;gap:8px}
.sj-logo img{width:34px;height:34px;object-fit:contain}
.sj-logo span{font-family:Fredoka,system-ui,sans-serif;font-weight:700;font-size:25px;color:#F06BA8;line-height:1}
.sj-garis{height:1.5px;margin:16px auto 14px;width:60%;background:repeating-linear-gradient(90deg,#EBD6E2 0 6px,transparent 6px 11px)}
.sj-eyebrow{font-family:Nunito,system-ui,sans-serif;font-weight:800;font-size:11px;letter-spacing:1.6px;text-transform:uppercase;color:#B48DA3}
.sj-judul{margin:6px 0 0;font-family:Fredoka,system-ui,sans-serif;font-weight:700;font-size:30px;line-height:1.1;color:#6E3B57}
.sj-sub{margin-top:8px;font-family:'Shantell Sans',cursive;font-weight:500;font-size:15px;color:#B4477F}
.sj-kebun{position:absolute;left:44px;right:20px;bottom:-6px;display:flex;align-items:flex-end;justify-content:center;gap:4px;pointer-events:none}
.sj-ajak{position:absolute;left:0;right:0;bottom:24%;text-align:center;font-family:Nunito,system-ui,sans-serif;font-weight:800;font-size:14px;color:#FBE3EE;animation:sj-angguk 2.2s ease-in-out infinite}
@keyframes sj-angguk{0%,100%{transform:translateY(0)}50%{transform:translateY(-4px)}}
@media(max-width:640px){
  .sj-buku{width:340px}
  .sj-label{left:52px;right:26px;padding:20px 16px 18px}
  .sj-judul{font-size:25px}
  .sj-logo img{width:28px;height:28px}.sj-logo span{font-size:21px}
  .sj-pita{right:48px;height:58px}
}
/* Mode isi (Beranda desktop): tinggi 320 px. Sampul 400 × 540 diperkecil utuh (skala 320/540),
   jadi label, logo, dan bunga ikut mengecil dengan proporsi yang sama. */
.sj-wrap.isi{--sj-skala:.5926;width:237px;height:320px;padding:0;display:block;perspective:none}
.sj-wrap.isi .sj-buku{width:400px;max-width:none;transform:scale(var(--sj-skala));transform-origin:top left}
.sj-wrap.isi .sj-buku.buka{transform:scale(var(--sj-skala)) rotateY(-78deg)}
@media(prefers-reduced-motion:reduce){.sj-buku{transition:none}.sj-ajak{animation:none}}
`;

export default function SampulJurnal({ nama, onBuka, isi }: { nama: string; onBuka: () => void; /** Beranda desktop: sampul setinggi 320 px (diperkecil proporsional). */ isi?: boolean }) {
  const [buka, setBuka] = useState(false);
  const timer = useRef<number | null>(null);
  useEffect(() => () => { if (timer.current) window.clearTimeout(timer.current); }, []);
  const tahun = new Date().getFullYear();
  const bukaBuku = () => {
    if (buka) return;
    const kurangiGerak = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (kurangiGerak) { onBuka(); return; }
    setBuka(true);
    timer.current = window.setTimeout(onBuka, 520);
  };

  return (
    <div className={`sj-wrap${isi ? ' isi' : ''}`}>
      <style>{CSS}</style>
      <button type="button" className={`sj-buku${buka ? ' buka' : ''}`} onClick={bukaBuku} aria-label={`Buka Buku Perjalanan ${nama}`}>
        <div className="sj-sampul">
          <div className="sj-punggung" aria-hidden />
          <div className="sj-jahit" aria-hidden />
          <div className="sj-pita" aria-hidden />
          <div className="sj-label">
            <div className="sj-logo" aria-hidden>
              <img src="/images/logo-rekah-icon.png" alt="" />
              <span>rekah</span>
            </div>
            <div className="sj-garis" aria-hidden />
            <div className="sj-eyebrow">Buku Perjalanan</div>
            <div className="sj-judul">{nama}</div>
            <div className="sj-sub">tahun {tahun}</div>
          </div>
          <div className="sj-ajak">Ketuk untuk membuka</div>
          <div className="sj-kebun" aria-hidden>
            <Tanaman w="34px" h="51px" dur="10s" op={0.9} cfg={plant('sprig', { b: '#C9B8F0', b2: '#EFE9FD' })} />
            <Tanaman w="46px" h="69px" dur="12s" cfg={plant('tulip', { b: '#F06BA8', b2: '#F8B9D4' })} />
            <Tanaman w="40px" h="60px" dur="11s" cfg={plant('daisy', { b: '#FFE29A', b2: '#FFF3E6', c: '#F0479B' })} />
            <Tanaman w="30px" h="45px" dur="9s" op={0.9} cfg={plant('leaf', {})} />
          </div>
        </div>
      </button>
    </div>
  );
}
