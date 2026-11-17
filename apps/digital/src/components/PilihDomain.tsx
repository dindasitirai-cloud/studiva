// Filter domain dalam satu tombol (Phase 38): diketuk → muncul pilihan domain, boleh lebih
// dari satu. Tanpa pilihan = semua domain. Dipakai Bekal · Ajak Main dan Wawasan Tumbuh.
import React, { useEffect, useState } from 'react';

export interface OpsiDomain { id: string; label: string; warna: string }

interface Props {
  opsi: OpsiDomain[];
  /** ID domain terpilih; kosong = semua domain. */
  dipilih: readonly string[];
  onUbah: (ids: string[]) => void;
}

const NUNITO = 'Nunito, system-ui, sans-serif';
const FREDOKA = 'Fredoka, system-ui, sans-serif';

function Kotak({ on, warna }: { on: boolean; warna: string }) {
  return (
    <span aria-hidden style={{ width: 22, height: 22, flex: 'none', borderRadius: 7, display: 'flex', alignItems: 'center', justifyContent: 'center', background: on ? warna : '#fff', border: `2px solid ${on ? warna : '#E6D6C2'}` }}>
      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="3.6" strokeLinecap="round" strokeLinejoin="round" style={{ opacity: on ? 1 : 0 }}><path d="M5 12l5 5 9-10" /></svg>
    </span>
  );
}

export default function PilihDomain({ opsi, dipilih, onUbah }: Props) {
  const [buka, setBuka] = useState(false);
  const aktif = opsi.filter(o => dipilih.includes(o.id));
  const semua = aktif.length === 0;
  const ringkas = semua ? 'Semua domain' : aktif.length === 1 ? aktif[0].label : `${aktif.length} domain`;

  useEffect(() => {
    if (!buka) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setBuka(false); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [buka]);

  const toggle = (id: string) => onUbah(dipilih.includes(id) ? dipilih.filter(x => x !== id) : [...dipilih, id]);
  const baris: React.CSSProperties = { minHeight: 48, width: '100%', display: 'flex', alignItems: 'center', gap: 12, textAlign: 'left', background: 'none', border: 'none', padding: '6px 4px', fontFamily: NUNITO, fontWeight: 800, fontSize: 15, color: '#6E3B57', cursor: 'pointer' };

  return (
    <>
      <button
        type="button"
        aria-haspopup="dialog"
        aria-expanded={buka}
        onClick={() => setBuka(true)}
        className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rekah"
        style={{ display: 'inline-flex', alignItems: 'center', gap: 8, minHeight: 44, borderRadius: 999, border: `1.5px solid ${semua ? '#F2E4D2' : '#6E3B57'}`, background: semua ? '#fff' : '#6E3B57', color: semua ? '#6E3B57' : '#fff', fontFamily: NUNITO, fontWeight: 800, fontSize: 13.5, padding: '0 16px', cursor: 'pointer' }}
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={semua ? '#F06BA8' : '#FFE29A'} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M4 6h16M7 12h10M10 18h4" /></svg>
        Domain: {ringkas}
        <span aria-hidden>›</span>
      </button>

      {buka && (
        <div
          className="fixed inset-0 z-[220] flex items-end justify-center sm:items-center"
          style={{ background: 'rgba(110,59,87,.42)' }}
          onClick={() => setBuka(false)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Pilih domain"
            onClick={e => e.stopPropagation()}
            className="w-full rounded-t-[28px] sm:w-[420px] sm:rounded-[28px]"
            style={{ background: '#fff', maxHeight: '82vh', overflowY: 'auto', padding: '20px 20px 18px', boxShadow: '0 40px 80px -40px rgba(90,50,70,.75)' }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>
              <h3 style={{ margin: 0, fontFamily: FREDOKA, fontWeight: 600, fontSize: 20, color: '#6E3B57' }}>Pilih domain</h3>
              <button type="button" aria-label="Tutup" onClick={() => setBuka(false)} style={{ width: 44, height: 44, borderRadius: '50%', border: 'none', background: '#FCE3EE', color: '#6E3B57', fontFamily: NUNITO, fontWeight: 800, fontSize: 16, cursor: 'pointer' }}>✕</button>
            </div>
            <p style={{ margin: '4px 0 10px', fontFamily: NUNITO, fontWeight: 700, fontSize: 13, color: '#8A5A74' }}>Boleh pilih lebih dari satu.</p>

            <button type="button" role="checkbox" aria-checked={semua} onClick={() => onUbah([])} style={baris}>
              <Kotak on={semua} warna="#6E3B57" />
              Semua domain
            </button>
            <div aria-hidden style={{ height: 1.5, background: '#F3E7D6', margin: '4px 0' }} />
            {opsi.map(o => {
              const on = dipilih.includes(o.id);
              return (
                <button key={o.id} type="button" role="checkbox" aria-checked={on} onClick={() => toggle(o.id)} style={baris}>
                  <Kotak on={on} warna={o.warna} />
                  <span style={{ flex: 1 }}>{o.label}</span>
                  <span aria-hidden style={{ width: 9, height: 9, borderRadius: '50%', background: o.warna, display: 'block' }} />
                </button>
              );
            })}

            <button type="button" onClick={() => setBuka(false)} style={{ marginTop: 12, width: '100%', minHeight: 48, borderRadius: 999, border: 'none', background: '#F0479B', boxShadow: '0 18px 32px -20px rgba(240,71,155,.95)', fontFamily: NUNITO, fontWeight: 800, fontSize: 15, color: '#fff', cursor: 'pointer' }}>Selesai</button>
          </div>
        </div>
      )}
    </>
  );
}
