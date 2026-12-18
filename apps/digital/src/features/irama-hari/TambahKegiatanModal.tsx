// =============================================================
// TambahKegiatanModal — pop-up dari tombol "+ Tambah" di kepala kolom papan Kelola.
// Dua tab:
//   • Momen sehari-hari: saran dari Irama Keseharian › Momen sehari-hari. Pilih satu
//     momen → centang "yang bisa dilakukan" → masuk ke papan sebagai kegiatan + to-do.
//   • Isi sendiri: nama kegiatan, waktu opsional, dan pilihan jadikan rutinitas.
// Copy DRAFT — menunggu tinjauan Psikolog Fitri.
// =============================================================
import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  X, ArrowLeft, Check, ShoppingCart, Car, Shirt, CookingPot, Sprout, Footprints, Sun, ClipboardList, DoorOpen, Moon,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import type { Waktu } from './dayPlanData';
import { momenUntukWaktu } from './momenSehariHari';
import type { IdeMomen, IkonMomen, MomenSehariHari } from './momenSehariHari';
import { useTandaiFitur } from '../kenali/kenaliData';

const IKON: Record<IkonMomen, LucideIcon> = {
  belanja: ShoppingCart, jalan: Car, cuci: Shirt, masak: CookingPot, siram: Sprout,
  tangga: Footprints, pagi: Sun, daftar: ClipboardList, pulang: DoorOpen, malam: Moon,
};

const INK = '#6E3B57';
const AKSEN = '#C6407F';
const LEMBUT = '#A98BA0';
const F = 'Nunito, sans-serif';

const inputGaya: React.CSSProperties = {
  boxSizing: 'border-box', borderRadius: 10, border: '1.5px solid #E7CFDD', padding: '9px 11px',
  fontFamily: F, fontWeight: 700, fontSize: 13, color: INK, outline: 'none', background: '#FFFDFE',
};

export default function TambahKegiatanModal({ waktu, labelWaktu, warnaKepala, usiaBulan, onTambahMomen, onTambahSendiri, onClose }: {
  waktu: Waktu;
  /** Usia anak (bulan); saran momen hanya untuk usia yang sudah ada isinya. */
  usiaBulan: number | null;
  labelWaktu: string;
  /** Warna kepala kolom (pagi/siang/malam) untuk aksen pop-up. */
  warnaKepala: string;
  /** Ide yang dicentang masuk sebagai Kebiasaan Baik; rutin = muncul di semua hari. */
  onTambahMomen: (nama: string, wk: string | undefined, todo: IdeMomen[], rutin: boolean) => void;
  onTambahSendiri: (nama: string, wk: string | undefined, rutin: boolean) => void;
  onClose: () => void;
}) {
  const { cocok, lain } = momenUntukWaktu(waktu, usiaBulan);
  const adaMomen = cocok.length + lain.length > 0;
  const [tab, setTab] = useState<'momen' | 'sendiri'>(adaMomen ? 'momen' : 'sendiri');
  useTandaiFitur('momen', tab === 'momen'); // Phase 65: Kenali Rekah
  const [momen, setMomen] = useState<MomenSehariHari | null>(null);
  const [ideTerpilih, setIdeTerpilih] = useState<Set<string>>(new Set());
  const [wk, setWk] = useState('');
  const [nm, setNm] = useState('');
  const [rutin, setRutin] = useState(false);
  const tutupRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    tutupRef.current?.focus();
    const esc = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', esc);
    const lama = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { window.removeEventListener('keydown', esc); document.body.style.overflow = lama; };
  }, [onClose]);

  const pilihMomen = (m: MomenSehariHari) => { setMomen(m); setIdeTerpilih(new Set(m.ide.map(i => i.t))); setWk(''); setRutin(false); };
  const toggleIde = (ide: string) => setIdeTerpilih(prev => { const n = new Set(prev); if (n.has(ide)) n.delete(ide); else n.add(ide); return n; });
  const simpanMomen = () => { if (!momen) return; onTambahMomen(momen.nama, wk || undefined, momen.ide.filter(i => ideTerpilih.has(i.t)), rutin); onClose(); };
  const simpanSendiri = () => { const t = nm.trim(); if (!t) return; onTambahSendiri(t, wk || undefined, rutin); onClose(); };

  const kartuMomen = (m: MomenSehariHari) => {
    const Ikon = IKON[m.ikon];
    return (
      <button key={m.id} type="button" onClick={() => pilihMomen(m)}
        style={{ display: 'flex', alignItems: 'flex-start', gap: 11, textAlign: 'left', border: '1.5px solid rgba(110,59,87,.1)', borderRadius: 16, padding: '12px 12px', background: '#FFFDFE', cursor: 'pointer', transition: 'background .14s, border-color .14s' }}
        onMouseEnter={e => { e.currentTarget.style.background = '#FBF3F8'; e.currentTarget.style.borderColor = AKSEN; }}
        onMouseLeave={e => { e.currentTarget.style.background = '#FFFDFE'; e.currentTarget.style.borderColor = 'rgba(110,59,87,.1)'; }}>
        <span aria-hidden="true" style={{ flexShrink: 0, width: 36, height: 36, borderRadius: 11, background: warnaKepala, display: 'flex', alignItems: 'center', justifyContent: 'center', color: INK }}>
          <Ikon style={{ width: 19, height: 19 }} strokeWidth={2} />
        </span>
        <span style={{ display: 'flex', flexDirection: 'column', minWidth: 0 }}>
          <span style={{ fontFamily: F, fontWeight: 800, fontSize: 13.5, lineHeight: 1.3, color: INK }}>{m.nama}</span>
          <span style={{ fontFamily: F, fontWeight: 600, fontSize: 11.5, lineHeight: 1.4, color: LEMBUT, marginTop: 2 }}>{m.ringkas}</span>
        </span>
      </button>
    );
  };

  return createPortal(
    <div role="dialog" aria-modal="true" aria-label={`Tambah kegiatan ${labelWaktu}`} onClick={onClose}
      style={{ position: 'fixed', inset: 0, zIndex: 90, display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'rgba(110,59,87,.28)', backdropFilter: 'blur(3px)', padding: '24px 16px' }}>
      <div onClick={e => e.stopPropagation()}
        style={{ background: '#fff', borderRadius: 22, width: '100%', maxWidth: 460, maxHeight: '84vh', display: 'flex', flexDirection: 'column', boxShadow: '0 30px 60px -30px rgba(90,50,70,.5)', overflow: 'hidden' }}>
        {/* Kepala */}
        <div style={{ padding: '16px 18px 12px', borderBottom: '1px solid rgba(110,59,87,.08)' }}>
          <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 10 }}>
            <div style={{ minWidth: 0 }}>
              <div style={{ fontFamily: F, fontWeight: 800, fontSize: 10.5, letterSpacing: '.6px', textTransform: 'uppercase', color: AKSEN }}>Kelola · {labelWaktu}</div>
              <h3 style={{ fontFamily: 'Fredoka, sans-serif', fontWeight: 600, fontSize: 18, color: INK, margin: '2px 0 0' }}>
                {momen ? momen.nama : 'Tambah kegiatan'}
              </h3>
            </div>
            <button ref={tutupRef} type="button" aria-label="Tutup" onClick={onClose}
              style={{ flexShrink: 0, background: '#FBF3F8', border: 'none', borderRadius: 10, width: 32, height: 32, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', color: '#8A5A74' }}>
              <X style={{ width: 16, height: 16 }} strokeWidth={2.4} />
            </button>
          </div>
          {!momen && (
            <div role="tablist" aria-label="Cara menambah" style={{ display: 'flex', gap: 6, marginTop: 12 }}>
              {([['momen', 'Momen sehari-hari'], ['sendiri', 'Isi sendiri']] as const).map(([id, label]) => {
                const on = tab === id;
                return (
                  <button key={id} type="button" role="tab" aria-selected={on} onClick={() => setTab(id)}
                    style={{ flex: 'none', border: `1.5px solid ${on ? AKSEN : '#EBD6E2'}`, borderRadius: 999, padding: '6px 13px', cursor: 'pointer', fontFamily: F, fontWeight: 800, fontSize: 12, background: on ? AKSEN : '#fff', color: on ? '#fff' : '#8A5A74' }}>{label}</button>
                );
              })}
            </div>
          )}
        </div>

        {/* Isi */}
        <div style={{ overflowY: 'auto', padding: '14px 16px 16px' }}>
          {tab === 'momen' && !momen && !adaMomen && (
            <p style={{ margin: '8px 0', fontFamily: F, fontWeight: 700, fontSize: 13, lineHeight: 1.5, color: '#8A5A74', textAlign: 'center' }}>
              Saran momen sehari-hari untuk usia ini sedang disiapkan. Untuk sekarang, kamu bisa mengisi kegiatan sendiri.
            </p>
          )}

          {tab === 'momen' && !momen && adaMomen && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <p style={{ margin: 0, fontFamily: F, fontWeight: 600, fontSize: 12.5, lineHeight: 1.5, color: '#8A5A74' }}>
                Kegiatan yang memang terjadi setiap hari bisa jadi waktu belajar. Pilih dan centang yang ingin dilakukan bersama anak.
              </p>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(190px, 1fr))', gap: 9 }}>
                {cocok.map(kartuMomen)}
              </div>
              {lain.length > 0 && (
                <>
                  <div style={{ fontFamily: F, fontWeight: 800, fontSize: 10.5, letterSpacing: '.6px', textTransform: 'uppercase', color: LEMBUT, marginTop: 6 }}>Momen lain</div>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(190px, 1fr))', gap: 9 }}>
                    {lain.map(kartuMomen)}
                  </div>
                </>
              )}
            </div>
          )}

          {tab === 'momen' && momen && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <button type="button" onClick={() => setMomen(null)}
                style={{ alignSelf: 'flex-start', display: 'inline-flex', alignItems: 'center', gap: 5, background: 'none', border: 'none', padding: 0, cursor: 'pointer', fontFamily: F, fontWeight: 800, fontSize: 12, color: '#8A5A74' }}>
                <ArrowLeft style={{ width: 14, height: 14 }} strokeWidth={2.4} /> Pilih momen lain
              </button>
              <div>
                <div style={{ fontFamily: F, fontWeight: 800, fontSize: 11, letterSpacing: '.5px', textTransform: 'uppercase', color: AKSEN, marginBottom: 7 }}>Yang bisa dilakukan</div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 7 }}>
                  {momen.ide.map(ide => {
                    const on = ideTerpilih.has(ide.t);
                    return (
                      <button key={ide.t} type="button" role="checkbox" aria-checked={on} onClick={() => toggleIde(ide.t)}
                        style={{ display: 'flex', alignItems: 'flex-start', gap: 10, textAlign: 'left', border: `1.5px solid ${on ? '#F4B4D2' : '#F1E3EA'}`, borderRadius: 12, padding: '10px 11px', background: on ? '#FFF4F9' : '#fff', cursor: 'pointer' }}>
                        <span aria-hidden="true" style={{ flexShrink: 0, marginTop: 1, width: 19, height: 19, borderRadius: 6, border: `1.8px solid ${on ? AKSEN : '#D9C3D0'}`, background: on ? AKSEN : '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                          {on && <Check style={{ width: 12, height: 12, color: '#fff' }} strokeWidth={3} />}
                        </span>
                        <span style={{ display: 'flex', flexDirection: 'column', gap: 4, minWidth: 0 }}>
                          <span style={{ fontFamily: F, fontWeight: 700, fontSize: 13, lineHeight: 1.4, color: INK }}>{ide.t}</span>
                          <span style={{ alignSelf: 'flex-start', fontFamily: F, fontWeight: 800, fontSize: 11, lineHeight: 1.3, color: INK, background: '#FBEFF5', borderRadius: 999, padding: '2px 9px' }}>Menanam: {ide.nilai}</span>
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
              <label style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <span style={{ fontFamily: F, fontWeight: 700, fontSize: 11.5, color: '#8A5A74', flexShrink: 0 }}>Waktu (opsional)</span>
                <input type="time" value={wk} onChange={e => setWk(e.target.value)} style={{ ...inputGaya, padding: '7px 10px' }} />
              </label>
              <button type="button" role="switch" aria-checked={rutin} onClick={() => setRutin(v => !v)}
                style={{ display: 'flex', alignItems: 'center', gap: 9, background: rutin ? '#FFF4F9' : 'none', border: `1.5px solid ${rutin ? '#F4B4D2' : '#F1E3EA'}`, borderRadius: 12, padding: '8px 10px', cursor: 'pointer', textAlign: 'left' }}>
                <span aria-hidden="true" style={{ position: 'relative', width: 34, height: 20, flex: 'none', borderRadius: 999, background: rutin ? AKSEN : '#E3D6DD', transition: 'background .16s' }}>
                  <span style={{ position: 'absolute', top: 3, left: rutin ? 17 : 3, width: 14, height: 14, borderRadius: '50%', background: '#fff', transition: 'left .16s' }} />
                </span>
                <span style={{ display: 'flex', flexDirection: 'column' }}>
                  <span style={{ fontFamily: F, fontWeight: 800, fontSize: 12.5, color: INK }}>Jadikan rutinitas setiap hari</span>
                  <span style={{ fontFamily: F, fontWeight: 600, fontSize: 11, color: LEMBUT }}>Muncul di semua hari.</span>
                </span>
              </button>
              <button type="button" onClick={simpanMomen}
                style={{ borderRadius: 12, border: 'none', padding: '11px 0', fontFamily: F, fontWeight: 800, fontSize: 13, color: '#fff', background: AKSEN, cursor: 'pointer' }}>
                Tambahkan ke {labelWaktu}
              </button>
            </div>
          )}

          {tab === 'sendiri' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 9 }}>
              <input autoFocus value={nm} onChange={e => setNm(e.target.value)} onKeyDown={e => { if (e.key === 'Enter') simpanSendiri(); }}
                placeholder="mis. Waktu cemilan sore" aria-label="Nama kegiatan" style={{ ...inputGaya, width: '100%' }} />
              <label style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <span style={{ fontFamily: F, fontWeight: 700, fontSize: 11.5, color: '#8A5A74', flexShrink: 0 }}>Waktu (opsional)</span>
                <input type="time" value={wk} onChange={e => setWk(e.target.value)} style={{ ...inputGaya, padding: '7px 10px' }} />
              </label>
              <button type="button" role="switch" aria-checked={rutin} onClick={() => setRutin(v => !v)}
                style={{ display: 'flex', alignItems: 'center', gap: 9, background: rutin ? '#FFF4F9' : 'none', border: `1.5px solid ${rutin ? '#F4B4D2' : '#F1E3EA'}`, borderRadius: 12, padding: '8px 10px', cursor: 'pointer', textAlign: 'left' }}>
                <span aria-hidden="true" style={{ position: 'relative', width: 34, height: 20, flex: 'none', borderRadius: 999, background: rutin ? AKSEN : '#E3D6DD', transition: 'background .16s' }}>
                  <span style={{ position: 'absolute', top: 3, left: rutin ? 17 : 3, width: 14, height: 14, borderRadius: '50%', background: '#fff', transition: 'left .16s' }} />
                </span>
                <span style={{ display: 'flex', flexDirection: 'column' }}>
                  <span style={{ fontFamily: F, fontWeight: 800, fontSize: 12.5, color: INK }}>Jadikan rutinitas setiap hari</span>
                  <span style={{ fontFamily: F, fontWeight: 600, fontSize: 11, color: LEMBUT }}>Muncul di semua hari.</span>
                </span>
              </button>
              <button type="button" onClick={simpanSendiri} disabled={!nm.trim()}
                style={{ borderRadius: 12, border: 'none', padding: '11px 0', fontFamily: F, fontWeight: 800, fontSize: 13, color: '#fff', background: nm.trim() ? AKSEN : '#E7C4D6', cursor: nm.trim() ? 'pointer' : 'default' }}>
                Tambahkan ke {labelWaktu}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>,
    document.body,
  );
}
