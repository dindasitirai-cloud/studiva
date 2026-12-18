// Profil anak › "Saran dari Rekah" (Phase 64): izin membaca catatan untuk "Rekah menangkap…"
// (sakelar utama + per sumber), pilihan "Yang paling ingin dibantu", dan tema yang pernah dijawab "Bukan".
// Copy DRAF — menunggu tinjauan Psikolog Fitri Effendy.
import React, { useState } from 'react';
import { COPY_TANGKAP, KAMUS_TANGKAP, bacaBukan, bacaSetelanTangkap, tanyaLagi, tulisSetelanTangkap } from '../irama-hari/tangkapData';
import type { SetelanTangkap } from '../irama-hari/tangkapData';
import { OPSI_BUTUH, bacaButuh, tulisButuh } from '../rekah-onboarding/butuh';
import type { IdButuh } from '../rekah-onboarding/butuh';
import { localISO } from '../irama-hari/rencanaData';
import { useTandaiFitur } from '../kenali/kenaliData';

const C = COPY_TANGKAP.setelan;
const PLUM = '#6E3B57';
const NUNITO = 'Nunito, sans-serif';
const BULAN = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
const tglPendek = (iso: string) => { const [, b, d] = iso.split('-').map(Number); return `${d} ${BULAN[b - 1]}`; };

function Sakelar({ nyala, label, onUbah, mati }: { nyala: boolean; label: string; onUbah: () => void; mati?: boolean }) {
  return (
    <button type="button" role="switch" aria-checked={nyala} aria-label={label} onClick={onUbah} disabled={mati}
      style={{ flex: 'none', width: 48, height: 30, borderRadius: 99, border: 'none', padding: 0, position: 'relative', cursor: mati ? 'default' : 'pointer', opacity: mati ? 0.45 : 1, background: nyala ? '#C6407F' : '#E4D3DC' }}>
      <span aria-hidden style={{ position: 'absolute', top: 4, left: nyala ? 22 : 4, width: 22, height: 22, borderRadius: 99, background: '#fff', transition: 'left .15s' }} />
    </button>
  );
}

export default function SaranDariRekah({ idAnak }: { idAnak: string }) {
  useTandaiFitur('saran-rekah'); // Phase 65: Kenali Rekah
  const [st, setSt] = useState<SetelanTangkap>(() => bacaSetelanTangkap(idAnak));
  const [butuh, setButuh] = useState<IdButuh[]>(() => bacaButuh(idAnak));
  const [bukan, setBukan] = useState<Record<string, string>>(() => bacaBukan(idAnak));
  const hariIni = localISO(new Date());
  const ubah = (p: Partial<SetelanTangkap>) => { const n = { ...st, ...p }; setSt(n); tulisSetelanTangkap(idAnak, n); };
  const toggleButuh = (id: IdButuh) => {
    const n = butuh.includes(id) ? butuh.filter(b => b !== id) : [...butuh, id];
    setButuh(n); tulisButuh(idAnak, n);
  };
  const daftarBukan = Object.entries(bukan).filter(([, s]) => s >= hariIni);

  return (
    <section aria-labelledby="saran-rekah-judul" data-sorot="saran-rekah" className="rounded-[28px] border-[1.5px] border-[#F6E6EE] bg-white px-6 py-[22px]">
      <h2 id="saran-rekah-judul" className="font-fredoka text-[19px] font-bold text-pekat">{C.judul}</h2>

      <div style={{ marginTop: 12, background: '#FDF2F7', borderRadius: 18, padding: '14px 14px 6px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <p style={{ flex: 1, margin: 0, fontFamily: NUNITO, fontWeight: 800, fontSize: 14.5, color: PLUM }}>{C.toggle}</p>
          <Sakelar nyala={st.aktif} label={C.toggle} onUbah={() => ubah({ aktif: !st.aktif })} />
        </div>
        <p style={{ margin: '6px 0 4px', fontFamily: NUNITO, fontWeight: 600, fontSize: 12.5, lineHeight: 1.5, color: '#8A5A74' }}>{C.ket}</p>
        {(['jurnal', 'bantu', 'forum', 'irama'] as const).map(s => (
          <div key={s} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '10px 0', borderTop: '1px solid #F6E0EA' }}>
            <div style={{ flex: 1, minWidth: 0 }}>
              <p style={{ margin: 0, fontFamily: NUNITO, fontWeight: 800, fontSize: 13.5, color: PLUM }}>{C.sumber[s][0]}</p>
              <p style={{ margin: '2px 0 0', fontFamily: NUNITO, fontWeight: 600, fontSize: 12, lineHeight: 1.4, color: '#8A5A74' }}>{C.sumber[s][1]}</p>
            </div>
            <Sakelar nyala={st.aktif && st[s]} mati={!st.aktif} label={C.sumber[s][0]} onUbah={() => ubah({ [s]: !st[s] } as Partial<SetelanTangkap>)} />
          </div>
        ))}
      </div>

      <div style={{ marginTop: 16 }}>
        <p style={{ margin: 0, fontFamily: NUNITO, fontWeight: 800, fontSize: 14, color: PLUM }}>{C.butuhJudul}</p>
        <p style={{ margin: '2px 0 8px', fontFamily: NUNITO, fontWeight: 600, fontSize: 12, color: '#8A5A74' }}>{C.butuhKet}</p>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
          {OPSI_BUTUH.map(o => {
            const on = butuh.includes(o.id);
            return (
              <button key={o.id} type="button" aria-pressed={on} onClick={() => toggleButuh(o.id)}
                style={{ minHeight: 38, borderRadius: 999, padding: '6px 14px', cursor: 'pointer', fontFamily: NUNITO, fontWeight: 800, fontSize: 12.5, border: `1.5px solid ${on ? o.warna : '#F0DCE6'}`, background: on ? o.warna : '#fff', color: on ? '#fff' : PLUM }}>
                {o.label}
              </button>
            );
          })}
        </div>
      </div>

      {daftarBukan.length > 0 && (
        <div style={{ marginTop: 16 }}>
          <p style={{ margin: 0, fontFamily: NUNITO, fontWeight: 800, fontSize: 14, color: PLUM }}>{C.bukanJudul}</p>
          {daftarBukan.map(([id, sampai]) => {
            const t = KAMUS_TANGKAP.find(x => x.id === id);
            return (
              <div key={id} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10, marginTop: 6 }}>
                <span style={{ fontFamily: NUNITO, fontWeight: 700, fontSize: 13, color: '#6E4A5E' }}>{t?.judulKeadaan ?? t?.label ?? id} · {C.sampai(tglPendek(sampai))}</span>
                <button type="button" onClick={() => { tanyaLagi(idAnak, id); setBukan(bacaBukan(idAnak)); }}
                  style={{ minHeight: 36, border: 'none', background: 'none', fontFamily: NUNITO, fontWeight: 800, fontSize: 12.5, color: '#B4477F', cursor: 'pointer' }}>{C.tanyaLagi}</button>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}
