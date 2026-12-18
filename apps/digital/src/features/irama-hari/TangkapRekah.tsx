// =============================================================
// TangkapRekah (Phase 64) — tampilan "Rekah menangkap…": kartu tanya Ya/Bukan, konfirmasi setelah
// "Ya, catat" (+ Satu langkah hari ini), dan lembar dukungan saat Jurnal memuat kata keselamatan.
// Dipakai pop-up Rekomendasi dari Rekah dan lonceng notifikasi. Logika: tangkapData.ts.
// STATUS COPY: DRAF — menunggu tinjauan Psikolog Fitri Effendy.
// =============================================================
import React, { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { Check, ChevronRight, Phone, Sparkles } from 'lucide-react';
import { COPY_TANGKAP as C } from './tangkapData';
import type { Tangkapan, TemaTangkap } from './tangkapData';
import { kalimatBukti } from './tangkapData';
import { langkahHariIni } from './kehidupanData';
import { useAksiKondisi } from './aksiKondisiStore';
import { BlokLangkah } from './KehidupanKeluarga';
import { RUJUKAN_KESELAMATAN } from '../bantu/bantuSeed';
import { MOCK_KONSULTASI } from '../../content/beranda-mock';
import { tandaiFitur } from '../kenali/kenaliData';
import { useIdAnakAktifOpsional } from '../../context/AnakContext';

const PLUM = '#6E3B57';
const NUNITO = 'Nunito, sans-serif';
const FREDOKA = 'Fredoka, sans-serif';

/** Warna kartu: tema tentang orang tua memakai teal (seperti "Untuk dirimu"), lainnya ungu. */
export function warnaTangkap(t: TemaTangkap): { ink: string; soft: string } {
  return t.bidang === 'caregiver' ? { ink: '#2F7D6E', soft: '#E3F3EF' } : { ink: '#7A5CA6', soft: '#F3EEFC' };
}

export function KartuTangkap({ tangkapan, judul, onYa, onBukan }: { tangkapan: Tangkapan; judul: string; onYa: () => void; onBukan: () => void }) {
  const w = warnaTangkap(tangkapan.tema);
  return (
    <article aria-label={C.kicker} style={{ background: w.soft, border: `1.5px dashed ${w.ink}66`, borderRadius: 18, padding: '14px 14px 12px', display: 'flex', flexDirection: 'column', gap: 7 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 9 }}>
        <span aria-hidden style={{ width: 32, height: 32, flex: 'none', borderRadius: 10, background: '#fff', color: w.ink, display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Sparkles size={16} strokeWidth={2.2} /></span>
        <span style={{ flex: 1, fontFamily: NUNITO, fontWeight: 800, fontSize: 10.5, letterSpacing: '.8px', textTransform: 'uppercase', color: w.ink }}>{C.kicker}</span>
      </div>
      <h3 style={{ margin: '2px 0 0', fontFamily: FREDOKA, fontWeight: 600, fontSize: 16, lineHeight: 1.3, color: PLUM }}>{judul}</h3>
      <p style={{ margin: 0, fontFamily: NUNITO, fontWeight: 600, fontSize: 12.5, lineHeight: 1.45, color: '#6E4A5E' }}>{kalimatBukti(tangkapan.bukti)}</p>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5 }}>
        {tangkapan.bukti.map(b => (
          <span key={b.sumber} style={{ display: 'inline-flex', alignItems: 'center', minHeight: 24, borderRadius: 999, padding: '0 9px', background: '#fff', border: '1px solid #EBD6E2', fontFamily: NUNITO, fontWeight: 800, fontSize: 11, color: '#8A5A74' }}>{b.chip}</span>
        ))}
      </div>
      <p style={{ margin: '2px 0 0', fontFamily: NUNITO, fontWeight: 700, fontSize: 12, color: PLUM }}>{C.benar}</p>
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
        <button type="button" onClick={onYa} style={{ minHeight: 40, borderRadius: 999, padding: '8px 16px', border: 'none', background: w.ink, color: '#fff', fontFamily: NUNITO, fontWeight: 800, fontSize: 13, cursor: 'pointer' }}>{C.ya}</button>
        <button type="button" onClick={onBukan} style={{ minHeight: 40, borderRadius: 999, padding: '8px 16px', border: `1.5px solid ${w.ink}`, background: '#fff', color: w.ink, fontFamily: NUNITO, fontWeight: 800, fontSize: 13, cursor: 'pointer' }}>{C.bukan}</button>
      </div>
      <p style={{ margin: 0, fontFamily: NUNITO, fontWeight: 600, fontSize: 11, color: '#9B7FB8' }}>{C.catatanBukan}</p>
    </article>
  );
}

export function KartuTercatat({ idAnak, tema, judul, onUbah }: { idAnak: string; tema: TemaTangkap; judul: string; onUbah: () => void }) {
  const aksi = useAksiKondisi('langkah_hari_ini');
  const langkah = tema.tag ? langkahHariIni([tema.tag], aksi) : null;
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
      <div role="status" style={{ background: '#EAF6EE', borderRadius: 16, padding: '12px 14px', display: 'flex', gap: 10, alignItems: 'flex-start' }}>
        <span aria-hidden style={{ width: 26, height: 26, flex: 'none', borderRadius: 99, background: '#3F7A57', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Check size={15} strokeWidth={3} /></span>
        <div style={{ flex: 1, minWidth: 0 }}>
          <p style={{ margin: 0, fontFamily: NUNITO, fontWeight: 800, fontSize: 13.5, color: '#2F5E40' }}>{judul}</p>
          <p style={{ margin: '2px 0 0', fontFamily: NUNITO, fontWeight: 600, fontSize: 12, lineHeight: 1.45, color: '#4E7A5C' }}>{C.tercatatIsi}</p>
          <button type="button" onClick={onUbah} style={{ marginTop: 6, minHeight: 32, background: 'none', border: 'none', padding: 0, fontFamily: NUNITO, fontWeight: 800, fontSize: 12.5, color: '#3F7A57', cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: 3 }}>
            {C.ubah} <ChevronRight size={13} strokeWidth={2.8} aria-hidden />
          </button>
        </div>
      </div>
      {langkah && <BlokLangkah idAnak={idAnak} langkah={langkah} onNanti={() => {}} />}
    </div>
  );
}

/** Lembar dukungan — nomor bantuan, konsultasi WhatsApp dengan Psikolog Fitri Effendy, panduan. */
export function LembarDukungan({ onTutup, onBukaPanduan }: { onTutup: () => void; onBukaPanduan: () => void }) {
  const A = C.aman;
  useEffect(() => {
    const k = (e: KeyboardEvent) => { if (e.key === 'Escape') onTutup(); };
    window.addEventListener('keydown', k);
    return () => window.removeEventListener('keydown', k);
  }, [onTutup]);
  const nomor = RUJUKAN_KESELAMATAN.filter(r => /SEJIWA|SAPA|Darurat/.test(r.nama));
  const idAnakTanda = useIdAnakAktifOpsional();
  const hrefWa = `https://wa.me/${MOCK_KONSULTASI.nomorWhatsapp}?text=${encodeURIComponent(A.konsulPesan)}`;
  return createPortal(
    <div onClick={onTutup} style={{ position: 'fixed', inset: 0, zIndex: 80, background: 'rgba(58,37,48,.42)', display: 'flex', alignItems: 'flex-end', justifyContent: 'center' }}>
      <div role="dialog" aria-modal="true" aria-labelledby="judul-dukungan" onClick={e => e.stopPropagation()}
        style={{ width: '100%', maxWidth: 480, maxHeight: 'calc(100vh - 40px)', overflowY: 'auto', background: '#fff', borderRadius: '26px 26px 0 0', padding: '18px 18px 24px', boxSizing: 'border-box', display: 'flex', flexDirection: 'column', gap: 12 }}>
        <div aria-hidden style={{ width: 44, height: 5, borderRadius: 99, background: '#E9CBD9', margin: '-8px auto 2px' }} />
        <p style={{ margin: 0, fontFamily: NUNITO, fontWeight: 800, fontSize: 10.5, letterSpacing: '1px', textTransform: 'uppercase', color: '#C6407F' }}>{A.kicker}</p>
        <h2 id="judul-dukungan" style={{ margin: 0, fontFamily: FREDOKA, fontWeight: 600, fontSize: 20, lineHeight: 1.3, color: PLUM }}>{A.judul}</h2>
        <p style={{ margin: 0, fontFamily: NUNITO, fontWeight: 600, fontSize: 13.5, lineHeight: 1.55, color: '#5E3A4D' }}>{A.isi}</p>
        <ul style={{ listStyle: 'none', margin: 0, background: '#FDF2F7', borderRadius: 16, padding: '12px 14px', display: 'flex', flexDirection: 'column', gap: 6 }}>
          {nomor.map(r => (
            <li key={r.nama} style={{ fontFamily: NUNITO, fontWeight: 700, fontSize: 13, color: PLUM }}><b>{r.nama}</b> · {r.kontak}</li>
          ))}
        </ul>
        <div style={{ background: '#EDF4DE', borderRadius: 18, padding: '12px 14px', display: 'flex', flexDirection: 'column', gap: 8 }}>
          <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
            <span aria-hidden style={{ width: 40, height: 40, flex: 'none', borderRadius: 12, background: '#fff', color: '#3FA76B', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Phone size={19} strokeWidth={1.9} /></span>
            <div style={{ flex: 1, minWidth: 0 }}>
              <p style={{ margin: 0, fontFamily: NUNITO, fontWeight: 800, fontSize: 14, color: PLUM }}>{A.konsulJudul}</p>
              <p style={{ margin: '2px 0 0', fontFamily: NUNITO, fontWeight: 600, fontSize: 12, color: '#7A4A64' }}>{A.konsulSub}</p>
            </div>
          </div>
          <a href={hrefWa} onClick={() => tandaiFitur(idAnakTanda, 'konsultasi')} target="_blank" rel="noopener noreferrer"
            style={{ minHeight: 44, borderRadius: 999, background: '#3FA76B', color: '#fff', fontFamily: NUNITO, fontWeight: 800, fontSize: 14, textDecoration: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{A.konsulTombol}</a>
          <p style={{ margin: 0, fontFamily: NUNITO, fontWeight: 700, fontSize: 10.5, lineHeight: 1.45, color: '#7A4A64' }}>{A.konsulCatatan}</p>
        </div>
        <button type="button" onClick={onBukaPanduan} style={{ minHeight: 44, borderRadius: 999, border: '1.5px solid #C6407F', background: '#fff', color: '#C6407F', fontFamily: NUNITO, fontWeight: 800, fontSize: 14, cursor: 'pointer' }}>{A.panduan}</button>
        <button type="button" onClick={onTutup} style={{ minHeight: 44, borderRadius: 999, border: '1.5px solid #F2DDE7', background: '#fff', color: '#8A5A74', fontFamily: NUNITO, fontWeight: 800, fontSize: 14, cursor: 'pointer' }}>{A.tutup}</button>
        <p style={{ margin: 0, fontFamily: NUNITO, fontWeight: 600, fontSize: 11.5, lineHeight: 1.45, color: '#A98BA0' }}>{A.catatan}</p>
      </div>
    </div>,
    document.body,
  );
}
