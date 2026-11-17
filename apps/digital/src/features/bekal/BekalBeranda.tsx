// REVIEW: copy menunggu approval Psikolog Fitri Effendy (BEKAL_BERANDA di content.ts).
// Halaman depan Bekal (Phase 38) — desktop & HP: hero "Bekal", "Rekomendasi dari Rekah",
// dan pintu ke Perpustakaan Rekah (tiga tab Bekal yang sudah ada).
// "Rekomendasi dari Rekah" dipindahkan dari Kelola › Kehidupan Keluarga dan menggantikan
// "Untuk {anak} hari ini": saran menyesuaikan keadaan keluarga yang sedang aktif.
import React from 'react';
import { useNavigate } from 'react-router-dom';
import type { NilaiAkar } from '../akar-keluarga/content';
import { useAnakAktif } from '../../context/AnakContext';
import RekomendasiRekah from '../irama-hari/RekomendasiRekah';
import { plant, Tanaman } from '../beranda/komponen/plant';
import { BEKAL_BERANDA as C } from './content';

const NUNITO = 'Nunito, system-ui, sans-serif';
const FREDOKA = 'Fredoka, system-ui, sans-serif';
const BASE = '/dashboard/tier2/bekal';

function KepalaBagian({ teks, titik, warna, kanan }: { teks: string; titik: string; warna: string; kanan?: string }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
      <span aria-hidden style={{ width: 10, height: 10, flex: 'none', borderRadius: '50%', background: titik, display: 'block' }} />
      <h2 style={{ margin: 0, fontFamily: FREDOKA, fontWeight: 600, fontSize: 21, color: warna }}>{teks}</h2>
      <div aria-hidden style={{ flex: 1, height: 1.5, background: 'rgba(110,59,87,.1)' }} />
      {kanan && <span style={{ fontFamily: NUNITO, fontWeight: 700, fontSize: 12.5, color: '#8A5A74' }}>{kanan}</span>}
    </div>
  );
}

// nilaiFokus dipertahankan di props supaya pemanggil (BekalPage) tidak berubah.
export default function BekalBeranda(_props: { nilaiFokus: readonly NilaiAkar[] }) {
  const navigate = useNavigate();
  const { anak } = useAnakAktif();

  const rak = [
    { tab: 'ajak-main', label: C.rak.main, latar: '#FDE3EF', garis: '#FBDDEC', warna: '#B4477F', bunga: plant('fivepetal', { b: '#F06BA8', b2: '#FFF1F7', c: '#FFE29A' }) },
    { tab: 'wawasan-tumbuh', label: C.rak.wawasan, latar: '#EFE6FC', garis: '#E4D8FA', warna: '#6244B8', bunga: plant('bell', { b: '#8B6FD6', b2: '#EFE9FD' }) },
    { tab: 'kebiasaan-baik', label: C.rak.kebiasaan, latar: '#DCEAFD', garis: '#C6DBFB', warna: '#2F5BB7', bunga: plant('tulip', { b: '#7FA6FF', b2: '#DCEAFD' }) },
  ];

  return (
    <article className="mx-auto max-w-[1100px] px-4 pb-14 pt-6 text-pekat sm:px-8" style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
      {/* Hero */}
      <div style={{ position: 'relative', overflow: 'hidden', borderRadius: 26, background: '#FCE3EE', padding: '18px 22px 18px' }}>
        <div aria-hidden style={{ position: 'absolute', right: 14, bottom: -8, display: 'flex', alignItems: 'flex-end', gap: 2 }}>
          <Tanaman w="34px" h="51px" dur="10s" cfg={plant('sprig', { b: '#9C7BF0', b2: '#EFE9FD' })} />
          <Tanaman w="44px" h="66px" dur="12s" cfg={plant('tulip', { b: '#F0479B', b2: '#F890BE' })} />
          <Tanaman w="28px" h="42px" dur="9s" cfg={plant('leaf', {})} />
        </div>
        <h1 className="text-[32px] lg:text-[44px]" style={{ position: 'relative', margin: 0, fontFamily: FREDOKA, fontWeight: 700, lineHeight: 1.1, color: '#6E3B57' }}>{C.judul}</h1>
        <div style={{ position: 'relative', fontFamily: '"Shantell Sans", cursive', fontWeight: 500, fontSize: 15, color: '#6E3B57', marginTop: 2 }}>{C.tagline}</div>
      </div>

      {/* Rekomendasi dari Rekah (menggantikan "Untuk {anak} hari ini") */}
      <RekomendasiRekah idAnak={anak.id} onBuka={to => navigate(to === BASE ? `${BASE}?tab=wawasan-tumbuh` : to)} />

      {/* Perpustakaan Rekah */}
      <KepalaBagian teks={C.perpustakaan} titik="#8B6FD6" warna="#6244B8" />
      <div className="grid grid-cols-3 gap-2.5 sm:gap-4">
        {rak.map(r => (
          <button
            key={r.tab}
            type="button"
            onClick={() => navigate(`${BASE}?tab=${r.tab}`)}
            className="min-h-[104px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rekah lg:min-h-[132px]"
            style={{ position: 'relative', overflow: 'hidden', display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', textAlign: 'left', background: r.latar, border: `2px solid ${r.garis}`, borderRadius: 22, padding: 12, cursor: 'pointer' }}
          >
            <Tanaman w="30px" h="45px" dur="11s" op={0.85} cfg={r.bunga} style={{ position: 'absolute', right: 6, top: 6, pointerEvents: 'none' }} />
            <span style={{ position: 'relative', fontFamily: FREDOKA, fontWeight: 600, fontSize: 15, lineHeight: 1.2, color: r.warna }}>{r.label}</span>
          </button>
        ))}
      </div>
    </article>
  );
}
