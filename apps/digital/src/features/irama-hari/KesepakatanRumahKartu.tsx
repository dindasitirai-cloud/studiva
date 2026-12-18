// Kelola › Rumah — kartu "Kesepakatan di rumah" (Phase 45). Copy DRAF untuk Fitri.
import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { Users, X } from 'lucide-react';
import {
  PILIHAN_KESEPAKATAN, MAKS_KESEPAKATAN, USIA_IKUT_MENYUSUN, SUMBER_KESEPAKATAN,
  bacaKesepakatan, kodeSendiri,
} from './kesepakatanRumahData';
import { useTandaiFitur } from '../kenali/kenaliData';

const PLUM = '#6E3B57';
const HIJAU = '#3F6A39';
const GARIS = 'rgba(110,59,87,.1)';
const t: React.CSSProperties = { fontFamily: 'Nunito, sans-serif', margin: 0 };
const isian: React.CSSProperties = { minHeight: 44, border: '1px solid rgba(110,59,87,.2)', borderRadius: 12, padding: '0 12px', fontFamily: 'Nunito, sans-serif', fontWeight: 700, fontSize: 13.5, color: PLUM, outline: 'none' };

export default function KesepakatanRumahKartu({ nama, usiaBulan, nilai, onAtur }: {
  nama: string; usiaBulan: number | null; nilai: string[] | undefined; onAtur: (v: string[]) => void;
}) {
  useTandaiFitur('kesepakatan'); // Phase 65: Kenali Rekah
  const daftar = bacaKesepakatan(nilai);
  const kode = daftar.map(k => k.id);
  const [popup, setPopup] = useState(false);
  const [judul, setJudul] = useState('');
  const [artinya, setArtinya] = useState('');
  const penuh = daftar.length >= MAKS_KESEPAKATAN;
  const ikutMenyusun = usiaBulan === null || usiaBulan >= USIA_IKUT_MENYUSUN;
  const pilihan = PILIHAN_KESEPAKATAN.filter(p => !kode.includes(p.id));

  useEffect(() => {
    if (!popup) return;
    const esc = (e: KeyboardEvent) => { if (e.key === 'Escape') setPopup(false); };
    window.addEventListener('keydown', esc);
    return () => window.removeEventListener('keydown', esc);
  }, [popup]);

  const tambah = (k: string) => { if (!penuh && !kode.includes(k)) onAtur([...kode, k]); setPopup(false); };
  const simpanSendiri = () => {
    if (!judul.trim()) return;
    tambah(kodeSendiri(judul, artinya));
    setJudul(''); setArtinya('');
  };

  return (
    <section aria-labelledby="judul-kesepakatan" data-sorot="kesepakatan" style={{ background: '#fff', border: `1px solid ${GARIS}`, borderRadius: 22, padding: 18, display: 'flex', flexDirection: 'column', gap: 12 }}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
        <p style={{ ...t, fontWeight: 800, fontSize: 11, letterSpacing: '1px', textTransform: 'uppercase', color: '#4F7A48' }}>Untuk seluruh keluarga</p>
        <h3 id="judul-kesepakatan" style={{ fontFamily: 'Fredoka, sans-serif', fontWeight: 600, fontSize: 19, color: PLUM, margin: 0 }}>Kesepakatan di rumah</h3>
        <p style={{ ...t, fontWeight: 600, fontSize: 13, lineHeight: 1.45, color: '#8A5A74' }}>Aturan kecil yang semua tahu. Cukup 3–5 supaya mudah diingat.</p>
      </div>

      <p style={{ ...t, display: 'flex', alignItems: 'flex-start', gap: 8, fontWeight: 700, fontSize: 12.5, lineHeight: 1.45, color: HIJAU, background: '#F1F8EE', borderRadius: 12, padding: '9px 11px' }}>
        <Users size={15} color="#4F7A48" style={{ flex: 'none', marginTop: 2 }} aria-hidden />
        <span>{ikutMenyusun
          ? `Susun bersama ${nama}. Anak lebih mau menepati kesepakatan yang ikut ia buat.`
          : 'Untuk sekarang, kesepakatan dibuat orang dewasa, lalu dicontohkan setiap hari.'}</span>
      </p>

      {daftar.length > 0 && (
        <ol style={{ listStyle: 'none', margin: 0, padding: 0, display: 'flex', flexDirection: 'column', gap: 8 }}>
          {daftar.map((k, i) => (
            <li key={k.id} style={{ border: '1px solid #E7EFE3', borderRadius: 16, padding: '12px 6px 12px 14px', display: 'flex', gap: 10, alignItems: 'flex-start' }}>
              <span aria-hidden style={{ flex: 'none', width: 26, height: 26, borderRadius: 999, background: '#E7F2E4', color: HIJAU, fontFamily: 'Nunito, sans-serif', fontWeight: 800, fontSize: 13, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{i + 1}</span>
              <span style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column', gap: 3 }}>
                <span style={{ ...t, fontWeight: 800, fontSize: 14, lineHeight: 1.35, color: PLUM }}>{k.judul}</span>
                {k.artinya && <span style={{ ...t, fontWeight: 600, fontSize: 12.5, lineHeight: 1.45, color: '#8A5A74' }}>Artinya: {k.artinya}</span>}
              </span>
              <button type="button" onClick={() => onAtur(kode.filter(x => x !== k.id))} aria-label={`Hapus: ${k.judul}`}
                style={{ flex: 'none', width: 40, height: 40, border: 'none', background: 'none', color: '#9B6F88', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <X size={16} aria-hidden />
              </button>
            </li>
          ))}
        </ol>
      )}

      {penuh ? (
        <p style={{ ...t, fontWeight: 700, fontSize: 12.5, color: '#8A5A74', textAlign: 'center' }}>Sudah {MAKS_KESEPAKATAN} kesepakatan. Hapus satu untuk menggantinya.</p>
      ) : (
        <button type="button" onClick={() => setPopup(true)}
          style={{ minHeight: 48, borderRadius: 14, border: '1.5px dashed #C9DEC2', background: '#F7FBF5', color: HIJAU, fontFamily: 'Nunito, sans-serif', fontWeight: 800, fontSize: 13.5, cursor: 'pointer' }}>
          + Tambah kesepakatan ({daftar.length}/{MAKS_KESEPAKATAN})
        </button>
      )}

      <p style={{ ...t, fontWeight: 600, fontSize: 12, lineHeight: 1.45, color: '#9B6F88' }}>Ubah di momen tenang, misalnya saat rapat keluarga, bukan saat sedang ribut.</p>
      <p style={{ ...t, fontWeight: 600, fontSize: 11.5, color: '#9B6F88' }}>Sumber: {SUMBER_KESEPAKATAN}</p>

      {popup && createPortal(
        <div onClick={() => setPopup(false)} style={{ position: 'fixed', inset: 0, zIndex: 60, background: 'rgba(62,30,48,.45)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 12 }}>
          <div role="dialog" aria-modal="true" aria-labelledby="judul-pilih-kesepakatan" onClick={e => e.stopPropagation()}
            style={{ width: '100%', maxWidth: 520, maxHeight: '88vh', overflowY: 'auto', background: '#fff', borderRadius: 24, boxShadow: '0 24px 60px -30px rgba(62,30,48,.6)', padding: 18, boxSizing: 'border-box', display: 'flex', flexDirection: 'column', gap: 10 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <h3 id="judul-pilih-kesepakatan" style={{ flex: 1, margin: 0, fontFamily: 'Fredoka, sans-serif', fontWeight: 600, fontSize: 19, color: PLUM }}>Pilih kesepakatan</h3>
              <button type="button" onClick={() => setPopup(false)} aria-label="Tutup"
                style={{ flex: 'none', width: 44, height: 44, borderRadius: 999, border: 'none', background: '#FBEAF2', color: PLUM, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <X size={18} aria-hidden />
              </button>
            </div>
            {pilihan.length > 0 && (
              <>
                <p style={{ ...t, fontWeight: 600, fontSize: 13, color: '#8A5A74' }}>Contoh dari keluarga Montessori. Ketuk untuk menambahkan.</p>
                <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'flex', flexDirection: 'column', gap: 8 }}>
                  {pilihan.map(p => (
                    <li key={p.id}>
                      <button type="button" onClick={() => tambah(p.id)}
                        style={{ width: '100%', textAlign: 'left', border: '1px solid #EDE5F7', background: '#fff', borderRadius: 16, padding: '12px 14px', cursor: 'pointer', display: 'flex', gap: 10, alignItems: 'flex-start' }}>
                        <span style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column', gap: 3 }}>
                          <span style={{ ...t, fontWeight: 800, fontSize: 14, lineHeight: 1.35, color: PLUM }}>{p.judul}</span>
                          <span style={{ ...t, fontWeight: 600, fontSize: 12.5, lineHeight: 1.45, color: '#8A5A74' }}>Artinya: {p.artinya}</span>
                        </span>
                        <span style={{ ...t, flex: 'none', fontWeight: 800, fontSize: 13, color: HIJAU, paddingTop: 2 }}>+ Tambah</span>
                      </button>
                    </li>
                  ))}
                </ul>
              </>
            )}
            <div style={{ borderTop: pilihan.length ? `1px solid ${GARIS}` : 'none', paddingTop: pilihan.length ? 12 : 0, display: 'flex', flexDirection: 'column', gap: 8 }}>
              <label htmlFor="kesepakatan-sendiri" style={{ ...t, fontWeight: 800, fontSize: 13, color: PLUM }}>Tulis sendiri</label>
              <input id="kesepakatan-sendiri" value={judul} onChange={e => setJudul(e.target.value)} maxLength={80}
                placeholder="Mis. Kita membereskan mainan sebelum tidur" style={isian} />
              <input aria-label="Artinya" value={artinya} onChange={e => setArtinya(e.target.value)} maxLength={140}
                placeholder="Artinya: … (contoh perilaku yang jelas)" style={{ ...isian, fontWeight: 600, fontSize: 13 }} />
              <button type="button" onClick={simpanSendiri} disabled={!judul.trim()}
                style={{ alignSelf: 'flex-start', minHeight: 44, borderRadius: 999, padding: '8px 18px', border: 'none', background: '#C6407F', color: '#fff', fontFamily: 'Nunito, sans-serif', fontWeight: 800, fontSize: 13, cursor: judul.trim() ? 'pointer' : 'default', opacity: judul.trim() ? 1 : 0.5 }}>
                Simpan
              </button>
            </div>
          </div>
        </div>,
        document.body,
      )}
    </section>
  );
}
