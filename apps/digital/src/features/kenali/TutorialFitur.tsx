// =============================================================
// TutorialFitur & KartuKenali (Phase 65) — kartu "Belum dicoba" di Rekomendasi › Kenali Rekah dan
// tutorial 3 langkah bergambar (HP: lembar dari bawah; desktop: jendela dua kolom).
// "Coba sekarang" membuka halaman fitur dengan ?sorot=<id> (lihat SorotFitur).
// Copy DRAF — menunggu tinjauan Psikolog Fitri Effendy.
// =============================================================
import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { ChevronRight, Compass, Info, X } from 'lucide-react';
import type { FiturRekah } from './kenaliKatalog';
import { COPY_KENALI as C } from './kenaliData';

const UNGU = '#7B5BB8';
const UNGU_S = '#F1ECFB';
const PLUM = '#6E3B57';
const NUNITO = 'Nunito, sans-serif';
const FREDOKA = 'Fredoka, sans-serif';

export function useDesktopRekah(): boolean {
  const q = '(min-width: 1024px)';
  const [d, setD] = useState(() => typeof window !== 'undefined' && !!window.matchMedia?.(q).matches);
  useEffect(() => {
    const m = window.matchMedia?.(q); if (!m) return;
    const f = () => setD(m.matches);
    m.addEventListener?.('change', f);
    return () => m.removeEventListener?.('change', f);
  }, []);
  return d;
}

/** Alamat fitur + tanda sorotan. */
export function alamatCoba(f: FiturRekah): string {
  if (!f.sorot) return f.to;
  return `${f.to}${f.to.includes('?') ? '&' : '?'}sorot=${encodeURIComponent(f.sorot)}`;
}

export function KartuKenali({ f, alasan, onCaranya, onCoba, onNanti, onTahu }: {
  f: FiturRekah; alasan: string; onCaranya: () => void; onCoba: () => void; onNanti: () => void; onTahu: () => void;
}) {
  return (
    <article aria-label={f.judul} style={{ background: UNGU_S, borderRadius: 18, padding: '14px 14px 12px', display: 'flex', flexDirection: 'column', gap: 7 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 9 }}>
        <span aria-hidden style={{ width: 32, height: 32, flex: 'none', borderRadius: 10, background: '#fff', color: UNGU, display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Compass size={17} strokeWidth={2.2} /></span>
        <span style={{ flex: 1, minWidth: 0, fontFamily: NUNITO, fontWeight: 800, fontSize: 10.5, letterSpacing: '.8px', textTransform: 'uppercase', color: UNGU }}>{C.kicker(f.grup)}</span>
        <button type="button" onClick={onNanti} aria-label={C.nanti} title={C.nanti}
          style={{ width: 32, height: 32, flex: 'none', borderRadius: 999, border: 'none', background: 'rgba(255,255,255,.8)', color: '#B0708E', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><X size={15} strokeWidth={2.6} /></button>
      </div>
      <h3 style={{ margin: '2px 0 0', fontFamily: FREDOKA, fontWeight: 600, fontSize: 17, lineHeight: 1.3, color: PLUM }}>{f.judul}</h3>
      <p style={{ margin: 0, fontFamily: NUNITO, fontWeight: 600, fontSize: 12.5, lineHeight: 1.45, color: '#6E4A5E' }}>{f.ringkas}</p>
      <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
        <span style={{ borderRadius: 999, padding: '3px 9px', background: '#fff', fontFamily: NUNITO, fontWeight: 800, fontSize: 11, color: '#8A5A74' }}>{f.letak}</span>
        <span style={{ borderRadius: 999, padding: '3px 9px', background: '#fff', fontFamily: NUNITO, fontWeight: 800, fontSize: 11, color: '#8A5A74' }}>{C.langkahChip(f.langkah.length)}</span>
      </div>
      <p style={{ margin: '2px 0 0', display: 'flex', gap: 6, alignItems: 'flex-start', background: 'rgba(255,255,255,.65)', borderRadius: 10, padding: '7px 9px', fontFamily: NUNITO, fontWeight: 700, fontSize: 11.5, lineHeight: 1.4, color: PLUM }}>
        <Info size={13} strokeWidth={2.4} color={UNGU} style={{ flex: 'none', marginTop: 1 }} aria-hidden />{alasan}
      </p>
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginTop: 2 }}>
        <button type="button" onClick={onCaranya} style={{ minHeight: 40, borderRadius: 999, padding: '8px 16px', border: 'none', background: UNGU, color: '#fff', fontFamily: NUNITO, fontWeight: 800, fontSize: 13, cursor: 'pointer' }}>{C.lihatCaranya}</button>
        <button type="button" onClick={onCoba} style={{ minHeight: 40, borderRadius: 999, padding: '8px 16px', border: `1.5px solid ${UNGU}`, background: '#fff', color: UNGU, fontFamily: NUNITO, fontWeight: 800, fontSize: 13, cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: 3 }}>{C.cobaSekarang} <ChevronRight size={14} strokeWidth={2.8} aria-hidden /></button>
      </div>
      <button type="button" onClick={onTahu} style={{ alignSelf: 'flex-start', minHeight: 32, border: 'none', background: 'none', padding: 0, fontFamily: NUNITO, fontWeight: 800, fontSize: 12, color: '#9B7FB8', cursor: 'pointer' }}>{C.sudahTahu}</button>
    </article>
  );
}

/** Gambar layar mini: letak fitur di atas, bagian yang disorot sesuai langkah. */
function LayarMini({ f, i, besar }: { f: FiturRekah; i: number; besar?: boolean }) {
  const w = besar ? 190 : 150; const h = besar ? 300 : 230;
  const blok = (tinggi: number, sorot?: boolean, isi?: React.ReactNode) => (
    <div style={{ height: tinggi, borderRadius: 10, background: sorot ? '#fff' : '#F7EFF3', border: sorot ? `2.5px solid ${UNGU}` : 'none', boxShadow: sorot ? `0 0 0 4px ${UNGU}33` : 'none',
      display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '0 6px', fontFamily: NUNITO, fontWeight: 800, fontSize: 9.5, color: UNGU, textAlign: 'center', lineHeight: 1.25 }}>{isi}</div>
  );
  const posisi = i % 3; // langkah 1: atas, 2: tengah, 3: bawah
  return (
    <div aria-hidden style={{ width: w, height: h, flex: 'none', borderRadius: 22, border: '5px solid #3A2530', background: '#FFF7FA', boxSizing: 'border-box', padding: '12px 9px 9px', display: 'flex', flexDirection: 'column', gap: 6, overflow: 'hidden' }}>
      <div style={{ fontFamily: NUNITO, fontWeight: 800, fontSize: 8.5, color: '#A98BA0', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{f.letak}</div>
      {blok(26, posisi === 0, posisi === 0 ? f.judul : undefined)}
      {blok(besar ? 70 : 52, posisi === 1, posisi === 1 ? `Langkah ${i + 1}` : undefined)}
      {blok(besar ? 54 : 40)}
      <div style={{ marginTop: 'auto' }}>{blok(26, posisi === 2, posisi === 2 ? `Langkah ${i + 1}` : undefined)}</div>
    </div>
  );
}

export function TutorialFitur({ f, onTutup, onCoba }: { f: FiturRekah; onTutup: () => void; onCoba: () => void }) {
  const desktop = useDesktopRekah();
  const [i, setI] = useState(0);
  const n = f.langkah.length;
  const T = C.tutorial;
  useEffect(() => {
    const k = (e: KeyboardEvent) => { if (e.key === 'Escape') onTutup(); };
    window.addEventListener('keydown', k);
    return () => window.removeEventListener('keydown', k);
  }, [onTutup]);
  const akhir = i === n - 1;
  const titik = (
    <div aria-hidden style={{ display: 'flex', gap: 6 }}>
      {f.langkah.map((_, j) => <span key={j} style={{ display: 'block', height: 8, width: j === i ? 22 : 8, borderRadius: 99, background: j === i ? UNGU : '#DCD0F2' }} />)}
    </div>
  );
  const kepala = (
    <>
      <p style={{ margin: 0, fontFamily: NUNITO, fontWeight: 800, fontSize: 10.5, letterSpacing: '1px', textTransform: 'uppercase', color: UNGU }}>{T.kicker(f.judul)}</p>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10 }}>
        <h2 id="judul-tutorial" style={{ margin: 0, fontFamily: FREDOKA, fontWeight: 600, fontSize: 19, color: PLUM }}>{T.langkahKe(i + 1, n)}</h2>
        <button type="button" onClick={onTutup} aria-label="Tutup" style={{ width: 40, height: 40, flex: 'none', borderRadius: 999, border: 'none', background: UNGU_S, color: PLUM, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><X size={18} /></button>
      </div>
    </>
  );
  const teks = (
    <p aria-live="polite" style={{ margin: 0, fontFamily: FREDOKA, fontWeight: 600, fontSize: 17, lineHeight: 1.4, color: PLUM }}>{f.langkah[i]}</p>
  );
  const kaki = (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10 }}>
      <button type="button" onClick={() => (i ? setI(i - 1) : onTutup())} style={{ minHeight: 44, border: 'none', background: 'none', fontFamily: NUNITO, fontWeight: 800, fontSize: 13, color: '#9B7FB8', cursor: 'pointer' }}>{i ? T.kembali : T.lewati}</button>
      {titik}
      <button type="button" onClick={() => (akhir ? onCoba() : setI(i + 1))}
        style={{ minHeight: 44, borderRadius: 999, border: 'none', background: UNGU, color: '#fff', padding: '0 18px', fontFamily: NUNITO, fontWeight: 800, fontSize: 13.5, cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: 3 }}>
        {akhir ? T.coba : T.berikutnya} <ChevronRight size={15} strokeWidth={2.6} aria-hidden />
      </button>
    </div>
  );
  return createPortal(
    <div onClick={onTutup} style={{ position: 'fixed', inset: 0, zIndex: 85, background: 'rgba(58,37,48,.42)' }}>
      {desktop ? (
        <div role="dialog" aria-modal="true" aria-labelledby="judul-tutorial" onClick={e => e.stopPropagation()}
          style={{ position: 'absolute', left: '50%', top: '50%', transform: 'translate(-50%,-50%)', width: 'min(760px, calc(100vw - 80px))', background: '#fff', borderRadius: 28, padding: 26, boxSizing: 'border-box', display: 'grid', gridTemplateColumns: '300px 1fr', gap: 26, boxShadow: '0 30px 70px -30px rgba(58,37,48,.7)' }}>
          <div style={{ background: UNGU_S, borderRadius: 22, padding: 22, display: 'flex', justifyContent: 'center', alignItems: 'center' }}><LayarMini f={f} i={i} besar /></div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {kepala}{teks}
            <div style={{ flex: 1 }} />
            {kaki}
            <ol style={{ margin: 0, paddingTop: 10, paddingLeft: 18, borderTop: `1px solid ${UNGU_S}`, display: 'flex', flexDirection: 'column', gap: 5 }}>
              {f.langkah.map((l, j) => <li key={j} style={{ fontFamily: NUNITO, fontWeight: j === i ? 800 : 600, fontSize: 12.5, color: j === i ? PLUM : '#A98BA0' }}>{l}</li>)}
            </ol>
          </div>
        </div>
      ) : (
        <div role="dialog" aria-modal="true" aria-labelledby="judul-tutorial" onClick={e => e.stopPropagation()}
          style={{ position: 'absolute', left: 0, right: 0, bottom: 0, maxHeight: 'calc(100vh - 40px)', overflowY: 'auto', background: '#fff', borderRadius: '26px 26px 0 0', padding: '18px 18px 22px', boxSizing: 'border-box', display: 'flex', flexDirection: 'column', gap: 12 }}>
          <div aria-hidden style={{ width: 44, height: 5, borderRadius: 99, background: '#E9CBD9', margin: '-8px auto 2px' }} />
          {kepala}
          <div style={{ background: UNGU_S, borderRadius: 20, padding: 18, display: 'flex', justifyContent: 'center' }}><LayarMini f={f} i={i} /></div>
          {teks}
          {kaki}
        </div>
      )}
    </div>,
    document.body,
  );
}
