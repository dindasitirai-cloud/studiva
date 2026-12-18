// Kelola › Caregiver — bekerja bersama (Phase 60). Copy DRAF untuk Psikolog Fitri Effendy.
// NgobrolMingguan: bahan obrolan + urutan obrolan pengasuhan mingguan.
// PilihPengasuh: daftar periksa memilih pengasuh / tempat penitipan (bisa dibuka-tutup).
// MengasuhSendiri: kartu kecil, hanya bila "Mengasuh sendiri / LDM" dipilih.
import React, { useState } from 'react';
import { Check, ChevronDown, ClipboardCheck, Heart, MessagesSquare, Plus, Trash2 } from 'lucide-react';
import {
  CEK_PENGASUH, COPY_NGOBROL as N, COPY_PILIH_PENGASUH as P, COPY_SENDIRI as S, MAKS_BAHAN_OBROLAN, SUMBER_KERJA_BERSAMA,
} from './kerjaBersamaData';
import { useTandaiFitur } from '../kenali/kenaliData';

const PLUM = '#6E3B57';
const BIRU = '#3F6FA8';
const GARIS = 'rgba(110,59,87,.1)';
const teksS: React.CSSProperties = { fontFamily: 'Nunito, sans-serif', margin: 0 };
const kartu: React.CSSProperties = { background: '#fff', border: `1px solid ${GARIS}`, borderRadius: 22, padding: '18px 18px 12px' };

export function NgobrolMingguan({ bahan, onAtur }: { bahan: string[] | undefined; onAtur: (v: string[]) => void }) {
  useTandaiFitur('ngobrol'); // Phase 65: Kenali Rekah
  const daftar = bahan ?? [];
  const [teks, setTeks] = useState('');
  const penuh = daftar.length >= MAKS_BAHAN_OBROLAN;
  const tambah = () => {
    const t = teks.trim();
    if (!t || penuh) return;
    onAtur([...daftar, t]);
    setTeks('');
  };
  return (
    <section aria-labelledby="judul-ngobrol" style={kartu}>
      <p style={{ ...teksS, fontWeight: 800, fontSize: 11, letterSpacing: '1px', textTransform: 'uppercase', color: BIRU }}>{N.label}</p>
      <h3 id="judul-ngobrol" style={{ display: 'flex', alignItems: 'center', gap: 8, fontFamily: 'Fredoka, sans-serif', fontWeight: 600, fontSize: 18, color: PLUM, margin: '4px 0 4px' }}>
        <MessagesSquare size={19} color={BIRU} aria-hidden /> {N.judul}
      </h3>
      <p style={{ ...teksS, fontWeight: 600, fontSize: 13, color: '#8A5A74', lineHeight: 1.45 }}>{N.pembuka}</p>

      <div style={{ marginTop: 14, background: '#EEF4FB', borderRadius: 16, padding: 14 }}>
        <p style={{ ...teksS, fontFamily: 'Fredoka, sans-serif', fontWeight: 600, fontSize: 14.5, color: PLUM }}>{N.bahanJudul}</p>
        <p style={{ ...teksS, fontWeight: 600, fontSize: 12, color: '#6A7F99', marginTop: 2 }}>{N.bahanSub}</p>
        {daftar.length === 0 ? (
          <p style={{ ...teksS, fontWeight: 700, fontSize: 13, color: '#8A9AB0', marginTop: 10 }}>{N.bahanKosong}</p>
        ) : (
          <ul style={{ listStyle: 'none', margin: '10px 0 0', padding: 0, display: 'flex', flexDirection: 'column', gap: 6 }}>
            {daftar.map((b, i) => (
              <li key={`${i}-${b}`} style={{ display: 'flex', alignItems: 'center', gap: 8, background: '#fff', borderRadius: 12, padding: '8px 10px' }}>
                <span style={{ ...teksS, flex: 1, minWidth: 0, fontWeight: 700, fontSize: 13.5, color: PLUM, lineHeight: 1.4 }}>{b}</span>
                <button type="button" onClick={() => onAtur(daftar.filter((_, k) => k !== i))} aria-label={`${N.hapus}: ${b}`}
                  style={{ flex: 'none', width: 36, height: 36, borderRadius: 999, border: 'none', background: '#F4F7FB', color: '#8A9AB0', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Trash2 size={15} aria-hidden />
                </button>
              </li>
            ))}
          </ul>
        )}
        <form onSubmit={e => { e.preventDefault(); tambah(); }} style={{ display: 'flex', gap: 8, marginTop: 10 }}>
          <label htmlFor="bahan-obrolan" style={{ position: 'absolute', width: 1, height: 1, overflow: 'hidden', clip: 'rect(0 0 0 0)' }}>{N.bahanJudul}</label>
          <input id="bahan-obrolan" value={teks} onChange={e => setTeks(e.target.value)} placeholder={N.bahanPlaceholder} disabled={penuh} maxLength={120}
            style={{ flex: 1, minWidth: 0, minHeight: 42, border: '1.5px solid #D6E3F2', borderRadius: 12, padding: '8px 11px', fontFamily: 'Nunito, sans-serif', fontSize: 14, color: PLUM, background: '#fff' }} />
          <button type="submit" disabled={!teks.trim() || penuh}
            style={{ flex: 'none', minHeight: 42, display: 'inline-flex', alignItems: 'center', gap: 5, borderRadius: 999, padding: '8px 14px', border: 'none', background: BIRU, color: '#fff', fontFamily: 'Nunito, sans-serif', fontWeight: 800, fontSize: 13, cursor: 'pointer', opacity: !teks.trim() || penuh ? 0.55 : 1 }}>
            <Plus size={15} aria-hidden /> {N.tambah}
          </button>
        </form>
        {penuh && <p role="status" style={{ ...teksS, fontWeight: 700, fontSize: 12, color: '#8A3A66', marginTop: 6 }}>{N.penuh}</p>}
        {daftar.length > 0 && (
          <button type="button" onClick={() => onAtur([])}
            style={{ marginTop: 10, background: 'none', border: 'none', padding: 0, fontFamily: 'Nunito, sans-serif', fontWeight: 800, fontSize: 13, color: BIRU, cursor: 'pointer' }}>
            {N.selesai}
          </button>
        )}
      </div>

      <div style={{ marginTop: 14 }}>
        <p style={{ ...teksS, fontFamily: 'Fredoka, sans-serif', fontWeight: 600, fontSize: 14.5, color: PLUM }}>{N.urutanJudul}</p>
        <ol style={{ margin: '8px 0 0', paddingLeft: 20, display: 'flex', flexDirection: 'column', gap: 6 }}>
          {N.urutan.map(u => <li key={u} style={{ ...teksS, fontWeight: 600, fontSize: 13.5, color: '#5E3A4D', lineHeight: 1.5 }}>{u}</li>)}
        </ol>
        <p style={{ ...teksS, fontWeight: 600, fontSize: 13, color: '#8A5A74', lineHeight: 1.5, marginTop: 10 }}>{N.kakekNenek}</p>
        <p style={{ ...teksS, fontWeight: 600, fontSize: 13, color: '#8A5A74', lineHeight: 1.5, marginTop: 6 }}>{N.belumSiap}</p>
      </div>
      <p style={{ ...teksS, fontWeight: 600, fontSize: 11.5, color: '#9B6F88', marginTop: 10 }}>Sumber: {SUMBER_KERJA_BERSAMA}</p>
    </section>
  );
}

export function PilihPengasuh({ centang, onAtur }: { centang: string[] | undefined; onAtur: (v: string[]) => void }) {
  useTandaiFitur('pilih-pengasuh'); // Phase 65: Kenali Rekah
  const [buka, setBuka] = useState(false);
  const pilih = centang ?? [];
  const ubah = (id: string) => onAtur(pilih.includes(id) ? pilih.filter(x => x !== id) : [...pilih, id]);
  const jumlah = CEK_PENGASUH.filter(c => pilih.includes(c.id)).length;
  return (
    <section aria-labelledby="judul-pilih-pengasuh" style={{ ...kartu, padding: '16px 18px' }}>
      <button type="button" onClick={() => setBuka(b => !b)} aria-expanded={buka}
        style={{ width: '100%', display: 'flex', alignItems: 'center', gap: 12, background: 'none', border: 'none', padding: 0, cursor: 'pointer', textAlign: 'left' }}>
        <span aria-hidden style={{ width: 40, height: 40, flex: 'none', borderRadius: 12, background: '#FFF4E6', color: '#B07A1E', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><ClipboardCheck size={19} /></span>
        <span style={{ flex: 1, minWidth: 0 }}>
          <span id="judul-pilih-pengasuh" style={{ display: 'block', fontFamily: 'Fredoka, sans-serif', fontWeight: 600, fontSize: 17, color: PLUM }}>{P.judul}</span>
          <span style={{ ...teksS, display: 'block', fontWeight: 600, fontSize: 12.5, color: '#8A5A74' }}>{jumlah > 0 ? P.tercentang(jumlah, CEK_PENGASUH.length) : P.sub}</span>
        </span>
        <span style={{ ...teksS, flex: 'none', display: 'inline-flex', alignItems: 'center', gap: 4, fontWeight: 800, fontSize: 13, color: '#B07A1E' }}>
          {buka ? P.tutup : P.buka}
          <ChevronDown size={17} aria-hidden style={{ transform: buka ? 'rotate(180deg)' : undefined, transition: 'transform .18s' }} />
        </span>
      </button>

      {buka && (
        <div style={{ marginTop: 14, display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div>
            <p style={{ ...teksS, fontWeight: 800, fontSize: 13.5, color: PLUM }}>{P.cekJudul}</p>
            <ul style={{ listStyle: 'none', margin: '8px 0 0', padding: 0, display: 'flex', flexDirection: 'column', gap: 6 }}>
              {CEK_PENGASUH.map(c => {
                const on = pilih.includes(c.id);
                return (
                  <li key={c.id}>
                    <button type="button" role="checkbox" aria-checked={on} onClick={() => ubah(c.id)}
                      style={{ width: '100%', display: 'flex', alignItems: 'flex-start', gap: 10, textAlign: 'left', padding: '10px 12px', borderRadius: 14, border: `1.5px solid ${on ? '#E9C37A' : '#F2E6D2'}`, background: on ? '#FFF7E8' : '#fff', cursor: 'pointer' }}>
                      <span aria-hidden style={{ flex: 'none', width: 22, height: 22, marginTop: 1, borderRadius: 7, border: on ? 'none' : '2px solid #E4CDB4', background: on ? '#B07A1E' : '#fff', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        {on && <Check size={14} strokeWidth={3} />}
                      </span>
                      <span style={{ ...teksS, fontWeight: 700, fontSize: 13.5, color: PLUM, lineHeight: 1.45 }}>{c.teks}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
          <div style={{ background: '#FDF2F7', borderRadius: 14, padding: 12 }}>
            <p style={{ ...teksS, fontWeight: 800, fontSize: 13.5, color: PLUM }}>{P.bedaJudul}</p>
            <ul style={{ margin: '6px 0 0', paddingLeft: 18, display: 'flex', flexDirection: 'column', gap: 5 }}>
              {P.bedaIsi.map(t => <li key={t} style={{ ...teksS, fontWeight: 600, fontSize: 13, color: '#5E3A4D', lineHeight: 1.5 }}>{t}</li>)}
            </ul>
          </div>
          <p style={{ ...teksS, fontWeight: 600, fontSize: 11.5, color: '#9B6F88' }}>Sumber: {SUMBER_KERJA_BERSAMA}; tempat tidur mengikuti pedoman tidur aman AAP (2022).</p>
        </div>
      )}
    </section>
  );
}

export function MengasuhSendiri() {
  useTandaiFitur('mengasuh-sendiri'); // Phase 65: Kenali Rekah
  return (
    <section aria-label={S.judul} style={{ display: 'flex', gap: 10, alignItems: 'flex-start', background: '#FFF8FB', border: '1px solid #F6E1EC', borderRadius: 16, padding: '10px 12px' }}>
      <Heart size={16} color="#C6407F" aria-hidden style={{ flex: 'none', marginTop: 2 }} />
      <div style={{ minWidth: 0 }}>
        <p style={{ ...teksS, fontWeight: 800, fontSize: 13, color: PLUM }}>{S.judul}</p>
        <ul style={{ margin: '3px 0 0', paddingLeft: 16, display: 'flex', flexDirection: 'column', gap: 2 }}>
          {S.isi.map(t => <li key={t} style={{ ...teksS, fontWeight: 600, fontSize: 12.5, color: '#6E4A5E', lineHeight: 1.45 }}>{t}</li>)}
        </ul>
      </div>
    </section>
  );
}
