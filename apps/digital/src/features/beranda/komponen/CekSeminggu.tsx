// REVIEW: copy menunggu approval Psikolog Fitri Effendy (CEK_SEMINGGU di beranda-copy.ts).
// Hari ke-7 "coba seminggu" dari Bantu: "Bagaimana rasanya minggu ini?" (Phase 38).
// Sejak Phase 57 tidak lagi di Beranda: dibuka dari notifikasi lonceng (features/notifikasi/ModalCekSeminggu.tsx).
// Jawaban masuk ke Jurnal hari ini; tanpa angka, tanpa penilaian.
import React, { useState } from 'react';
import { jawabCoba, mulaiCoba, LAMA_HARI } from '../../bantu/cobaSeminggu';
import type { CobaSeminggu, RasaSeminggu } from '../../bantu/cobaSeminggu';
import { getJurnalHariRentang, simpanJurnalHari } from '../../../lib/supabase/rekah';
import { CEK_SEMINGGU as C } from '../../../content/beranda-copy';

const NUNITO = 'Nunito, system-ui, sans-serif';
const FREDOKA = 'Fredoka, system-ui, sans-serif';
const RASA: RasaSeminggu[] = ['ringan', 'sama', 'berat'];

export default function CekSeminggu({ idAnak, tanggal, coba, onSelesai }: { idAnak: string; tanggal: string; coba: CobaSeminggu; onSelesai?: () => void }) {
  const [rasa, setRasa] = useState<RasaSeminggu | null>(null);
  const [cerita, setCerita] = useState('');
  const [status, setStatus] = useState<'tanya' | 'menyimpan' | 'tersimpan' | 'lanjut' | 'gagal'>('tanya');
  const simpan = async () => {
    if (!rasa) return;
    setStatus('menyimpan');
    try {
      const blok = C.kalimatJurnal(coba.label, C.rasa[rasa], cerita.trim());
      const ada = await getJurnalHariRentang(idAnak, [tanggal]);
      const lama = ada[tanggal];
      await simpanJurnalHari(idAnak, tanggal, { cerita: lama?.cerita ? `${lama.cerita}\n\n${blok}` : blok, foto: lama?.foto ?? [] });
      jawabCoba(idAnak, coba, rasa);
      setStatus('tersimpan');
      onSelesai?.();
    } catch {
      setStatus('gagal');
    }
  };

  // Lanjut seminggu lagi: catatan percobaan lama diganti yang baru, mulai hari ini (7 pengingat baru).
  const lanjut = () => {
    try {
      mulaiCoba(idAnak, coba.slug, coba.label, tanggal);
      setStatus('lanjut');
      onSelesai?.();
    } catch {
      setStatus('gagal');
    }
  };

  const selesai = status === 'tersimpan' || status === 'lanjut';

  return (
    <section aria-label={C.judul} style={{ maxWidth: 720, margin: '0 auto', background: '#fff', border: '2px solid #E4D8FA', borderRadius: 26, padding: '16px 18px', boxShadow: '0 22px 48px -40px rgba(90,50,70,.55)' }}>
      <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, borderRadius: 999, padding: '4px 11px', background: '#E4D8FA', fontFamily: NUNITO, fontWeight: 800, fontSize: 11.5, color: '#4A2F94' }}>
        <span aria-hidden style={{ width: 7, height: 7, borderRadius: '50%', background: '#6244B8', display: 'block' }} />
        {C.chip(LAMA_HARI, coba.label)}
      </span>
      <h2 style={{ margin: '8px 0 0', fontFamily: FREDOKA, fontWeight: 600, fontSize: 22, lineHeight: 1.15, color: '#C6407F' }}>{C.judul}</h2>

      {selesai ? (
        <p role="status" style={{ margin: '8px 0 0', fontFamily: NUNITO, fontWeight: 700, fontSize: 14, lineHeight: 1.4, color: '#3F7A57' }}>{status === 'tersimpan' ? C.tersimpan : C.dilanjutkan}</p>
      ) : (
        <>
          <div role="radiogroup" aria-label={C.judul} style={{ display: 'flex', flexDirection: 'column', gap: 8, marginTop: 10 }}>
            {RASA.map(r => {
              const on = rasa === r;
              return (
                <button key={r} type="button" role="radio" aria-checked={on} onClick={() => setRasa(r)}
                  style={{ minHeight: 48, display: 'flex', alignItems: 'center', gap: 10, textAlign: 'left', padding: '0 16px', borderRadius: 18, border: `2px solid ${on ? '#F06BA8' : '#F0DEC7'}`, background: on ? '#FFF0F7' : '#FFFBF2', fontFamily: NUNITO, fontWeight: 800, fontSize: 15, color: '#6E3B57', cursor: 'pointer' }}>
                  <span aria-hidden style={{ width: 9, height: 9, flex: 'none', borderRadius: '50%', background: on ? '#F06BA8' : '#E4CDB4', display: 'block' }} />
                  {C.rasa[r]}
                </button>
              );
            })}
          </div>
          <label htmlFor="cek-seminggu-cerita" style={{ display: 'block', marginTop: 10, fontFamily: NUNITO, fontWeight: 800, fontSize: 13, color: '#8A5A74' }}>{C.labelCerita}</label>
          <textarea id="cek-seminggu-cerita" rows={2} value={cerita} onChange={e => setCerita(e.target.value)}
            style={{ marginTop: 4, width: '100%', boxSizing: 'border-box', border: '1.5px solid #F0DEC7', borderRadius: 16, padding: '10px 12px', fontFamily: NUNITO, fontSize: 15, color: '#6E3B57', background: '#FFFBF2', resize: 'none' }} />
          {status === 'gagal' && <p role="alert" style={{ margin: '6px 0 0', fontFamily: NUNITO, fontWeight: 700, fontSize: 13, color: '#8A3A66' }}>{C.gagal}</p>}
          <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginTop: 10, flexWrap: 'wrap' }}>
            <button type="button" onClick={() => { void simpan(); }} disabled={!rasa || status === 'menyimpan'}
              style={{ minHeight: 46, display: 'inline-flex', alignItems: 'center', gap: 8, borderRadius: 999, padding: '8px 20px', background: '#F0479B', border: 'none', boxShadow: '0 18px 32px -20px rgba(240,71,155,.95)', fontFamily: NUNITO, fontWeight: 800, fontSize: 14.5, color: '#fff', cursor: rasa ? 'pointer' : 'default', opacity: !rasa || status === 'menyimpan' ? 0.6 : 1 }}>
              <span aria-hidden style={{ width: 7, height: 7, borderRadius: '50%', background: '#FFE29A', display: 'block' }} />
              {status === 'menyimpan' ? C.menyimpan : C.simpan}
            </button>
            <button type="button" onClick={lanjut} style={{ minHeight: 44, background: 'none', border: 'none', padding: 0, fontFamily: NUNITO, fontWeight: 800, fontSize: 14, color: '#B4477F', cursor: 'pointer' }}>{C.lanjut}</button>
          </div>
        </>
      )}
    </section>
  );
}
