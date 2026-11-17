// REVIEW: copy menunggu approval Psikolog Fitri Effendy (KENALAN_FITUR di beranda-copy.ts; OPSI_BUTUH).
// Perkenalan fitur di Beranda (Phase 38) — hanya fitur yang dipilih di onboarding
// ("yang paling ingin dibantu"). Tampil sampai ditutup; tidak muncul bila tidak ada pilihan.
import React, { useState } from 'react';
import { OPSI_BUTUH, bacaButuh, kenalanSudahDilihat, tandaiKenalanDilihat } from '../../rekah-onboarding/butuh';
import { KENALAN_FITUR as C } from '../../../content/beranda-copy';

const NUNITO = 'Nunito, system-ui, sans-serif';
const FREDOKA = 'Fredoka, system-ui, sans-serif';

export default function KenalanFitur({ idAnak, onBuka }: { idAnak: string; onBuka: (to: string) => void }) {
  const [pilihan] = useState(() => bacaButuh(idAnak));
  const [tampil, setTampil] = useState(() => !kenalanSudahDilihat(idAnak));
  const daftar = OPSI_BUTUH.filter(o => pilihan.includes(o.id));
  if (!tampil || daftar.length === 0) return null;

  const tutup = () => { tandaiKenalanDilihat(idAnak); setTampil(false); };

  return (
    <section aria-label={C.judul} style={{ maxWidth: 1100, margin: '0 auto 18px', borderRadius: 26, background: 'linear-gradient(118deg,#FDE6F0 0%,#F4ECFC 46%,#E3EEFD 100%)', border: '2px solid #FBDDEC', padding: '16px 16px 14px' }}>
      <h2 style={{ margin: 0, fontFamily: '"Shantell Sans", cursive', fontWeight: 700, fontSize: 24, lineHeight: 1.15, color: '#6E3B57' }}>{C.judul}</h2>
      <p style={{ margin: '4px 0 0', fontFamily: NUNITO, fontWeight: 700, fontSize: 14, lineHeight: 1.45, color: '#7A4A64' }}>{C.sub}</p>
      <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
        {daftar.map(o => (
          <button
            key={o.id}
            type="button"
            onClick={() => onBuka(o.to)}
            className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rekah"
            style={{ display: 'flex', alignItems: 'center', gap: 12, textAlign: 'left', background: '#fff', border: 'none', borderRadius: 20, padding: '12px 14px', boxShadow: '0 18px 40px -34px rgba(90,50,70,.55)', cursor: 'pointer' }}
          >
            <span aria-hidden style={{ width: 5, height: 40, flex: 'none', borderRadius: 999, background: o.warna, display: 'block' }} />
            <span style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column', gap: 2 }}>
              <span style={{ fontFamily: NUNITO, fontWeight: 800, fontSize: 11.5, letterSpacing: '1.1px', textTransform: 'uppercase', color: '#B4477F' }}>{o.label}</span>
              <span style={{ fontFamily: FREDOKA, fontWeight: 600, fontSize: 17, lineHeight: 1.2, color: '#6E3B57' }}>{o.fitur}</span>
              <span style={{ fontFamily: NUNITO, fontWeight: 700, fontSize: 12.5, lineHeight: 1.35, color: '#8A5A74' }}>{o.kalimat}</span>
            </span>
            <span aria-hidden style={{ fontFamily: FREDOKA, fontSize: 20, color: '#F06BA8' }}>›</span>
          </button>
        ))}
      </div>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12, marginTop: 10, flexWrap: 'wrap' }}>
        <span style={{ fontFamily: '"Shantell Sans", cursive', fontWeight: 500, fontSize: 14, color: '#7A4A64' }}>{C.catatan}</span>
        <button type="button" onClick={tutup} style={{ minHeight: 44, borderRadius: 999, padding: '8px 18px', background: '#6E3B57', border: 'none', fontFamily: NUNITO, fontWeight: 800, fontSize: 14, color: '#fff', cursor: 'pointer' }}>{C.tutup}</button>
      </div>
    </section>
  );
}
