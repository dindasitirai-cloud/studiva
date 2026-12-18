// Kelola › Caregiver — bacaan "Menyiapkan diri sebagai orang tua" (Phase 59). Copy DRAF untuk Psikolog Fitri Effendy.
import React, { useState } from 'react';
import { BookOpen, Check, ChevronDown } from 'lucide-react';
import { COPY_MENYIAPKAN as C, MENYIAPKAN_DIRI, SUMBER_RAWAT_DIRI } from './rawatDiriData';
import { localISO } from './rencanaData';
import { getJurnalHariRentang, simpanJurnalHari } from '../../lib/supabase/rekah';
import { useTandaiFitur } from '../kenali/kenaliData';

const PLUM = '#6E3B57';
const UNGU = '#7A5CA6';
const GARIS = 'rgba(110,59,87,.1)';
const teksS: React.CSSProperties = { fontFamily: 'Nunito, sans-serif', margin: 0 };

export default function MenyiapkanDiri({ idAnak }: { idAnak: string }) {
  useTandaiFitur('menyiapkan-diri'); // Phase 65: Kenali Rekah
  const [buka, setBuka] = useState(false);
  const [renung, setRenung] = useState('');
  const [status, setStatus] = useState<'isi' | 'menyimpan' | 'tersimpan' | 'gagal'>('isi');

  const simpan = async () => {
    const isi = renung.trim();
    if (!isi) return;
    const tanggal = localISO(new Date());
    setStatus('menyimpan');
    try {
      const ada = await getJurnalHariRentang(idAnak, [tanggal]);
      const lama = ada[tanggal];
      const blok = C.kalimatJurnal(isi);
      await simpanJurnalHari(idAnak, tanggal, { cerita: lama?.cerita ? `${lama.cerita}\n\n${blok}` : blok, foto: lama?.foto ?? [] });
      setStatus('tersimpan'); setRenung('');
    } catch { setStatus('gagal'); }
  };

  return (
    <section aria-labelledby="judul-menyiapkan-diri" style={{ background: '#fff', border: `1px solid ${GARIS}`, borderRadius: 22, padding: '16px 18px' }}>
      <button type="button" onClick={() => setBuka(b => !b)} aria-expanded={buka}
        style={{ width: '100%', display: 'flex', alignItems: 'center', gap: 12, background: 'none', border: 'none', padding: 0, cursor: 'pointer', textAlign: 'left' }}>
        <span aria-hidden style={{ width: 40, height: 40, flex: 'none', borderRadius: 12, background: '#EFE9FB', color: UNGU, display: 'flex', alignItems: 'center', justifyContent: 'center' }}><BookOpen size={19} /></span>
        <span style={{ flex: 1, minWidth: 0 }}>
          <span id="judul-menyiapkan-diri" style={{ display: 'block', fontFamily: 'Fredoka, sans-serif', fontWeight: 600, fontSize: 17, color: PLUM }}>{C.judul}</span>
          <span style={{ ...teksS, display: 'block', fontWeight: 600, fontSize: 12.5, color: '#8A5A74' }}>{C.sub}</span>
        </span>
        <span style={{ ...teksS, flex: 'none', display: 'inline-flex', alignItems: 'center', gap: 4, fontWeight: 800, fontSize: 13, color: UNGU }}>
          {buka ? C.tutup : C.buka}
          <ChevronDown size={17} aria-hidden style={{ transform: buka ? 'rotate(180deg)' : undefined, transition: 'transform .18s' }} />
        </span>
      </button>

      {buka && (
        <div style={{ marginTop: 14, display: 'flex', flexDirection: 'column', gap: 12 }}>
          {MENYIAPKAN_DIRI.map(b => (
            <div key={b.judul}>
              <p style={{ ...teksS, fontWeight: 800, fontSize: 14, color: PLUM }}>{b.judul}</p>
              <p style={{ ...teksS, fontWeight: 600, fontSize: 13.5, color: '#5E3A4D', lineHeight: 1.55, marginTop: 3 }}>{b.isi}</p>
            </div>
          ))}
          <div style={{ background: '#FBF8FF', borderRadius: 14, padding: 12 }}>
            <p style={{ ...teksS, fontWeight: 800, fontSize: 12, letterSpacing: '.5px', textTransform: 'uppercase', color: UNGU }}>{C.renungJudul}</p>
            <label htmlFor="renung-masa-kecil" style={{ ...teksS, display: 'block', fontWeight: 800, fontSize: 13.5, color: PLUM, marginTop: 4 }}>{C.renungTanya}</label>
            <textarea id="renung-masa-kecil" rows={3} value={renung} onChange={e => { setRenung(e.target.value); setStatus('isi'); }}
              style={{ width: '100%', boxSizing: 'border-box', marginTop: 6, border: '1.5px solid #E5D9F3', borderRadius: 12, padding: '9px 11px', fontFamily: 'Nunito, sans-serif', fontSize: 14, color: PLUM, background: '#fff', resize: 'none' }} />
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginTop: 8, flexWrap: 'wrap' }}>
              <button type="button" onClick={() => { void simpan(); }} disabled={!renung.trim() || status === 'menyimpan'}
                style={{ minHeight: 40, borderRadius: 999, padding: '8px 16px', border: 'none', background: UNGU, color: '#fff', fontFamily: 'Nunito, sans-serif', fontWeight: 800, fontSize: 13, cursor: 'pointer', opacity: !renung.trim() || status === 'menyimpan' ? 0.55 : 1 }}>
                {status === 'menyimpan' ? C.menyimpan : C.simpan}
              </button>
              {status === 'tersimpan' && <span role="status" style={{ ...teksS, display: 'inline-flex', alignItems: 'center', gap: 5, fontWeight: 800, fontSize: 13, color: '#3F7A57' }}><Check size={15} aria-hidden /> {C.tersimpan}</span>}
              {status === 'gagal' && <span role="alert" style={{ ...teksS, fontWeight: 700, fontSize: 13, color: '#8A3A66' }}>{C.gagal}</span>}
            </div>
          </div>
          <p style={{ ...teksS, fontWeight: 600, fontSize: 11.5, color: '#9B6F88' }}>Sumber: {SUMBER_RAWAT_DIRI}</p>
        </div>
      )}
    </section>
  );
}
