// =============================================================
// SorotFitur (Phase 65) — setelah "Coba sekarang", halaman tujuan dibuka dengan ?sorot=<id>.
// Komponen ini mencari elemen [data-sorot="<id>"], menggulirnya ke layar, lalu menyorotnya
// dengan keterangan "Mulai di sini". Tidak ketemu dalam 2,5 detik → diam saja.
// Juga berisi kerangka sorotan yang dipakai tur pengguna baru.
// =============================================================
import React, { useEffect, useLayoutEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { useLocation, useNavigate } from 'react-router-dom';
import { KATALOG_FITUR } from './kenaliKatalog';
import { COPY_KENALI as C } from './kenaliData';

const UNGU = '#7B5BB8';
const PLUM = '#6E3B57';
const NUNITO = 'Nunito, sans-serif';
const FREDOKA = 'Fredoka, sans-serif';

/** Elemen pertama yang benar-benar tampil (HP dan desktop bisa punya dua elemen bertanda sama). */
export function cariTampil(selector: string): HTMLElement | null {
  const semua = Array.from(document.querySelectorAll<HTMLElement>(selector));
  return semua.find(el => { const r = el.getBoundingClientRect(); return r.width > 0 && r.height > 0; }) ?? null;
}

/** Ukuran elemen yang disorot, diperbarui saat layar digulir/diubah ukurannya. */
export function useKotak(el: HTMLElement | null): DOMRect | null {
  const [r, setR] = useState<DOMRect | null>(null);
  useLayoutEffect(() => {
    if (!el) { setR(null); return; }
    const ukur = () => setR(el.getBoundingClientRect());
    ukur();
    window.addEventListener('resize', ukur);
    window.addEventListener('scroll', ukur, true);
    const t = setInterval(ukur, 400);
    return () => { window.removeEventListener('resize', ukur); window.removeEventListener('scroll', ukur, true); clearInterval(t); };
  }, [el]);
  return r;
}

/** Lapisan gelap dengan lubang di sekitar kotak + bingkai putih. */
export function LapisanSorot({ r, bulat, onKlik }: { r: DOMRect; bulat?: boolean; onKlik?: () => void }) {
  const pad = 6;
  return (
    <>
      <div aria-hidden onClick={onKlik} style={{ position: 'fixed', inset: 0, zIndex: 90 }} />
      <div aria-hidden style={{
        position: 'fixed', zIndex: 91, pointerEvents: 'none',
        left: r.left - pad, top: r.top - pad, width: r.width + pad * 2, height: r.height + pad * 2,
        borderRadius: bulat ? 999 : 16, border: '2.5px solid #fff', boxShadow: '0 0 0 9999px rgba(58,37,48,.55)',
      }} />
    </>
  );
}

export default function SorotFitur() {
  const { search, pathname } = useLocation();
  const navigate = useNavigate();
  const id = new URLSearchParams(search).get('sorot');
  const [el, setEl] = useState<HTMLElement | null>(null);
  useEffect(() => {
    setEl(null);
    if (!id) return;
    let n = 0;
    const t = setInterval(() => {
      const e = cariTampil(`[data-sorot="${id.replace(/[^a-z0-9-]/gi, "")}"]`);
      if (e) { clearInterval(t); e.scrollIntoView({ block: 'center', behavior: 'smooth' }); setTimeout(() => setEl(e), 350); }
      else if (++n > 10) clearInterval(t);
    }, 250);
    return () => clearInterval(t);
  }, [id, pathname]);
  const r = useKotak(el);
  const tutup = () => {
    setEl(null);
    const q = new URLSearchParams(search); q.delete('sorot');
    navigate({ pathname, search: q.toString() ? `?${q}` : '' }, { replace: true });
  };
  if (!id || !el || !r) return null;
  const f = KATALOG_FITUR.find(x => x.sorot === id);
  const bawah = r.bottom + 190 < window.innerHeight;
  const lebar = Math.min(340, window.innerWidth - 32);
  const kiri = Math.max(16, Math.min(r.left + r.width / 2 - lebar / 2, window.innerWidth - lebar - 16));
  return createPortal(
    <>
      <LapisanSorot r={r} onKlik={tutup} />
      <div role="dialog" aria-labelledby="judul-sorot" style={{ position: 'fixed', zIndex: 92, left: kiri, width: lebar, ...(bawah ? { top: r.bottom + 16 } : { bottom: window.innerHeight - r.top + 16 }), background: '#fff', borderRadius: 18, padding: '14px 16px', boxSizing: 'border-box', boxShadow: '0 20px 40px -20px rgba(58,37,48,.6)' }}>
        <p style={{ margin: 0, fontFamily: NUNITO, fontWeight: 800, fontSize: 10.5, letterSpacing: '1px', textTransform: 'uppercase', color: UNGU }}>{C.sorot.kicker}</p>
        <p id="judul-sorot" style={{ margin: '4px 0 0', fontFamily: FREDOKA, fontWeight: 600, fontSize: 16, color: PLUM }}>{f ? C.sorot.isi(f.judul) : C.sorot.kicker}</p>
        {f && <p style={{ margin: '3px 0 10px', fontFamily: NUNITO, fontWeight: 600, fontSize: 12.5, lineHeight: 1.45, color: '#7A5A6B' }}>{f.langkah[0]}</p>}
        <button type="button" onClick={tutup} autoFocus style={{ minHeight: 40, borderRadius: 999, border: 'none', background: UNGU, color: '#fff', padding: '0 16px', fontFamily: NUNITO, fontWeight: 800, fontSize: 13, cursor: 'pointer' }}>{C.sorot.mengerti}</button>
      </div>
    </>,
    document.body,
  );
}
