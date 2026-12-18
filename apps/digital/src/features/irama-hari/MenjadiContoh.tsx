// Kelola › Caregiver — kartu "Menjadi contoh untuk anak" (Phase 44). Copy DRAF untuk Fitri.
import React, { useEffect, useMemo, useState } from 'react';
import { createPortal } from 'react-dom';
import { Check, ChevronDown, Sparkles, X } from 'lucide-react';
import { useAkarStateSync } from '../akar-keluarga/state';
import type { NilaiAkar } from '../akar-keluarga/content';
import { MENJADI_CONTOH, SUMBER_CONTOH } from './contohPengasuhData';
import type { ContohPengasuh } from './contohPengasuhData';
import { useCaraStore } from './kehidupanData';
import { tambahPanduanKePapan } from './dayPlanData';
import type { Waktu } from './dayPlanData';
import { localISO } from './rencanaData';
import { useTandaiFitur } from '../kenali/kenaliData';

const PLUM = '#6E3B57';
const UNGU = '#7A5CA6';
const GARIS = 'rgba(110,59,87,.1)';
const LABEL_SLOT: Record<Waktu, string> = { pagi: 'Pagi', siang: 'Siang', malam: 'Malam' };
const teksS: React.CSSProperties = { fontFamily: 'Nunito, sans-serif', margin: 0 };

function Baris({ c, buka, onBuka, sudahCara, onCara, usiaBulan, onPlanner }: {
  c: ContohPengasuh; buka: boolean; onBuka: () => void; sudahCara: boolean; onCara: () => void;
  usiaBulan: number | null; onPlanner: (slot: Waktu, rutin: boolean) => void;
}) {
  const [slot, setSlot] = useState<Waktu>('pagi');
  const [rutin, setRutin] = useState(false);
  const [masuk, setMasuk] = useState<string | null>(null);
  const tautan = c.kebiasaanAnak && (usiaBulan === null || usiaBulan >= c.kebiasaanAnak.usiaMinBulan) ? c.kebiasaanAnak : null;
  return (
    <li style={{ borderTop: `1px solid ${GARIS}` }}>
      <button type="button" onClick={onBuka} aria-expanded={buka}
        style={{ width: '100%', display: 'flex', alignItems: 'flex-start', gap: 10, padding: '12px 2px', background: 'none', border: 'none', cursor: 'pointer', textAlign: 'left' }}>
        <span style={{ flex: 1, minWidth: 0 }}>
          <span style={{ ...teksS, display: 'block', fontWeight: 800, fontSize: 14, color: PLUM, lineHeight: 1.35 }}>{c.judul}</span>
          <span style={{ ...teksS, display: 'block', fontWeight: 600, fontSize: 12.5, color: '#8A5A74', marginTop: 2 }}>Anak belajar: {c.dilihatAnak}</span>
          <span style={{ display: 'flex', flexWrap: 'wrap', gap: 5, marginTop: 6 }}>
            {c.nilai.map(n => <span key={n} style={{ ...teksS, fontWeight: 800, fontSize: 11, borderRadius: 999, padding: '2px 9px', background: '#EFE9FB', color: UNGU }}>Menanam: {n}</span>)}
            {sudahCara && <span style={{ ...teksS, display: 'inline-flex', alignItems: 'center', gap: 3, fontWeight: 800, fontSize: 11, borderRadius: 999, padding: '2px 9px', background: '#E7F2E4', color: '#4F7A48' }}><Check size={12} /> Cara kita</span>}
          </span>
        </span>
        <ChevronDown size={18} color="#B48AA3" style={{ flex: 'none', marginTop: 2, transform: buka ? 'rotate(180deg)' : undefined, transition: 'transform .18s' }} aria-hidden />
      </button>
      {buka && (
        <div style={{ padding: '0 2px 14px', display: 'flex', flexDirection: 'column', gap: 10 }}>
          {tautan && (
            <p style={{ ...teksS, display: 'flex', alignItems: 'center', gap: 6, fontWeight: 700, fontSize: 12.5, color: PLUM, background: '#FDF2F7', borderRadius: 12, padding: '8px 10px' }}>
              <Sparkles size={14} color="#C6407F" aria-hidden /> Terkait Kebiasaan Baik anak: {tautan.judul}
            </p>
          )}
          <button type="button" onClick={onCara} disabled={sudahCara}
            style={{ alignSelf: 'flex-start', minHeight: 40, borderRadius: 999, padding: '8px 14px', border: `1.5px solid ${UNGU}`, background: sudahCara ? '#F4F0FB' : '#fff', color: UNGU, fontFamily: 'Nunito, sans-serif', fontWeight: 800, fontSize: 13, cursor: sudahCara ? 'default' : 'pointer' }}>
            {sudahCara ? 'Sudah jadi cara kita' : 'Jadikan cara kita mengasuh'}
          </button>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8, background: '#FBF8FF', borderRadius: 14, padding: 12 }}>
            <p style={{ ...teksS, fontWeight: 800, fontSize: 12.5, color: PLUM }}>Ingatkan aku di planner</p>
            <div role="radiogroup" aria-label="Waktu di planner" style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
              {(['pagi', 'siang', 'malam'] as Waktu[]).map(w => (
                <button key={w} type="button" role="radio" aria-checked={slot === w} onClick={() => setSlot(w)}
                  style={{ minHeight: 36, borderRadius: 999, padding: '6px 14px', fontFamily: 'Nunito, sans-serif', fontWeight: 800, fontSize: 13, cursor: 'pointer', border: slot === w ? 'none' : '1.5px solid #E5D9F3', background: slot === w ? UNGU : '#fff', color: slot === w ? '#fff' : UNGU }}>
                  {LABEL_SLOT[w]}
                </button>
              ))}
            </div>
            <label style={{ ...teksS, display: 'flex', alignItems: 'center', gap: 8, fontWeight: 700, fontSize: 13, color: PLUM }}>
              <input type="checkbox" checked={rutin} onChange={e => setRutin(e.target.checked)} style={{ width: 18, height: 18, accentColor: UNGU }} />
              Jadikan rutinitas setiap hari
            </label>
            {masuk ? (
              <p role="status" style={{ ...teksS, display: 'flex', alignItems: 'center', gap: 6, fontWeight: 800, fontSize: 13, color: '#3F7A57' }}><Check size={15} aria-hidden /> {masuk}</p>
            ) : (
              <button type="button" onClick={() => { onPlanner(slot, rutin); setMasuk(`Sudah masuk ke ${LABEL_SLOT[slot]} ${rutin ? 'setiap hari' : 'hari ini'}.`); }}
                style={{ alignSelf: 'flex-start', minHeight: 40, borderRadius: 999, padding: '8px 16px', border: 'none', background: '#C6407F', color: '#fff', fontFamily: 'Nunito, sans-serif', fontWeight: 800, fontSize: 13, cursor: 'pointer' }}>
                Masukkan ke {LABEL_SLOT[slot]}
              </button>
            )}
          </div>
        </div>
      )}
    </li>
  );
}

/** Banyaknya contoh yang tampil di kartu; sisanya di pop-up "Lihat semua". */
const JUMLAH_TAMPIL = 5;

export default function MenjadiContoh({ idAnak, usiaBulan }: { idAnak: string; usiaBulan: number | null }) {
  useTandaiFitur('menjadi-contoh'); // Phase 65: Kenali Rekah
  const cara = useCaraStore(idAnak);
  const [akar] = useAkarStateSync(idAnak);
  const [buka, setBuka] = useState<string | null>(null);
  const [popup, setPopup] = useState(false);
  const sudahCara = (c: ContohPengasuh) => cara.items.some(x => x.teks === c.judul);
  // Yang cocok dengan nilai fokus keluarga didahulukan; tanpa nilai fokus: urutan bawaan.
  const fokus = useMemo(() => (akar.nilai as NilaiAkar[] | undefined) ?? [], [akar.nilai]);
  const urut = useMemo(() => {
    const skor = (c: ContohPengasuh) => (c.nilai.some(n => fokus.includes(n)) ? 0 : 1);
    return [...MENJADI_CONTOH].sort((a, b) => skor(a) - skor(b));
  }, [fokus]);
  const tampil = urut.slice(0, JUMLAH_TAMPIL);

  useEffect(() => {
    if (!popup) return;
    const esc = (e: KeyboardEvent) => { if (e.key === 'Escape') setPopup(false); };
    window.addEventListener('keydown', esc);
    return () => window.removeEventListener('keydown', esc);
  }, [popup]);

  const daftar = (items: ContohPengasuh[]) => (
    <ul style={{ listStyle: 'none', margin: '10px 0 0', padding: 0 }}>
      {items.map(c => (
        <Baris key={c.id} c={c} buka={buka === c.id} onBuka={() => setBuka(b => (b === c.id ? null : c.id))}
          sudahCara={sudahCara(c)} onCara={() => { if (!sudahCara(c)) cara.tambah('semua', c.judul, true); }}
          usiaBulan={usiaBulan}
          onPlanner={(slot, rutin) => tambahPanduanKePapan(idAnak, localISO(new Date()), { slot, nm: c.judul, langkah: [], rutin, label: 'Menjadi contoh' })} />
      ))}
    </ul>
  );

  return (
    <section aria-labelledby="judul-menjadi-contoh" data-sorot="menjadi-contoh" style={{ background: '#fff', border: `1px solid ${GARIS}`, borderRadius: 22, padding: '18px 18px 8px' }}>
      <p style={{ ...teksS, fontWeight: 800, fontSize: 11, letterSpacing: '1px', textTransform: 'uppercase', color: UNGU }}>Untuk semua caregiver</p>
      <h3 id="judul-menjadi-contoh" style={{ fontFamily: 'Fredoka, sans-serif', fontWeight: 600, fontSize: 18, color: PLUM, margin: '4px 0 4px' }}>Menjadi contoh untuk anak</h3>
      <p style={{ ...teksS, fontWeight: 600, fontSize: 13, color: '#8A5A74', lineHeight: 1.45 }}>
        Anak meniru yang ia lihat setiap hari.{fokus.length ? ' Lima teratas sesuai nilai fokus keluargamu.' : ''}
      </p>
      {daftar(tampil)}
      <button type="button" onClick={() => setPopup(true)}
        style={{ width: '100%', minHeight: 48, marginTop: 6, borderRadius: 14, border: '1.5px dashed #D9C6EC', background: '#FBF8FF', color: '#5E4590', fontFamily: 'Nunito, sans-serif', fontWeight: 800, fontSize: 13.5, cursor: 'pointer' }}>
        Lihat semua {MENJADI_CONTOH.length} contoh
      </button>
      <p style={{ ...teksS, fontWeight: 600, fontSize: 11.5, color: '#9B6F88', padding: '10px 0 8px' }}>Sumber: {SUMBER_CONTOH}</p>

      {popup && createPortal(
        <div onClick={() => setPopup(false)} style={{ position: 'fixed', inset: 0, zIndex: 60, background: 'rgba(62,30,48,.45)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 12 }}>
          <div role="dialog" aria-modal="true" aria-labelledby="judul-semua-contoh" onClick={e => e.stopPropagation()}
            style={{ width: '100%', maxWidth: 520, maxHeight: '88vh', overflowY: 'auto', background: '#fff', borderRadius: 24, boxShadow: '0 24px 60px -30px rgba(62,30,48,.6)', padding: '18px 18px 12px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <h3 id="judul-semua-contoh" style={{ flex: 1, margin: 0, fontFamily: 'Fredoka, sans-serif', fontWeight: 600, fontSize: 19, color: PLUM }}>Semua contoh untuk anak</h3>
              <button type="button" onClick={() => setPopup(false)} aria-label="Tutup"
                style={{ flex: 'none', width: 44, height: 44, borderRadius: 999, border: 'none', background: '#FBEAF2', color: PLUM, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <X size={18} aria-hidden />
              </button>
            </div>
            <p style={{ ...teksS, fontWeight: 600, fontSize: 13, color: '#8A5A74', marginTop: 4 }}>{MENJADI_CONTOH.length} kebiasaan orang dewasa yang ditiru anak.</p>
            {daftar(urut)}
          </div>
        </div>,
        document.body,
      )}
    </section>
  );
}
