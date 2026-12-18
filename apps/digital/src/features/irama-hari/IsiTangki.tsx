// Kelola › Caregiver — kartu "Isi tangkimu dulu" (Phase 59). Copy DRAF untuk Psikolog Fitri Effendy.
// Cek diri harian (tanpa skor), catatan untuk diri ke Jurnal, ide tetap tenang → planner,
// jalan pintas ke panduan caregiver di Bantu, dan batas keselamatan.
import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Check, ChevronDown, LifeBuoy, Phone } from 'lucide-react';
import { CEK_DIRI, COPY_RAWAT_DIRI as C, IDE_TENANG, SUMBER_RAWAT_DIRI } from './rawatDiriData';
import type { IdeTenang, JawabCek } from './rawatDiriData';
import { tambahPanduanKePapan } from './dayPlanData';
import type { Waktu } from './dayPlanData';
import { localISO } from './rencanaData';
import { RUJUKAN_KESELAMATAN } from '../bantu/bantuSeed';
import { getJurnalHariRentang, simpanJurnalHari } from '../../lib/supabase/rekah';
import { useTandaiFitur } from '../kenali/kenaliData';

const PLUM = '#6E3B57';
const HIJAU = '#3F7A57';
const GARIS = 'rgba(110,59,87,.1)';
const LABEL_SLOT: Record<Waktu, string> = { pagi: 'Pagi', siang: 'Siang', malam: 'Malam' };
const teksS: React.CSSProperties = { fontFamily: 'Nunito, sans-serif', margin: 0 };
const JUMLAH_IDE = 5;

const kunciCek = (idAnak: string, tgl: string) => `rekah_cekdiri_${idAnak}_${tgl}`;
function bacaCek(idAnak: string, tgl: string): Record<string, JawabCek> {
  try { const r = localStorage.getItem(kunciCek(idAnak, tgl)); return r ? (JSON.parse(r) as Record<string, JawabCek>) : {}; } catch { return {}; }
}

/** Jalan pintas ke panduan caregiver di Bantu. */
const PANDUAN_BANTU: { slug: string; label: string; usiaMaks?: number }[] = [
  { slug: 'merasa_terkuras', label: 'Aku merasa terkuras' },
  { slug: 'saya_mudah_marah', label: 'Saya kehilangan sabar' },
  { slug: 'bayi_menangis_terus', label: 'Bayi menangis terus, aku kewalahan', usiaMaks: 5 },
];

function BarisIde({ ide, buka, onBuka, idAnak }: { ide: IdeTenang; buka: boolean; onBuka: () => void; idAnak: string }) {
  const [slot, setSlot] = useState<Waktu>('pagi');
  const [rutin, setRutin] = useState(false);
  const [masuk, setMasuk] = useState<string | null>(null);
  return (
    <li style={{ borderTop: `1px solid ${GARIS}` }}>
      <button type="button" onClick={onBuka} aria-expanded={buka}
        style={{ width: '100%', display: 'flex', alignItems: 'flex-start', gap: 10, padding: '11px 2px', background: 'none', border: 'none', cursor: 'pointer', textAlign: 'left' }}>
        <span style={{ flex: 1, minWidth: 0 }}>
          <span style={{ ...teksS, display: 'block', fontWeight: 800, fontSize: 14, color: PLUM, lineHeight: 1.35 }}>{ide.judul}</span>
          <span style={{ ...teksS, display: 'block', fontWeight: 600, fontSize: 12.5, color: '#8A5A74', marginTop: 2, lineHeight: 1.4 }}>{ide.ket}</span>
        </span>
        <ChevronDown size={18} color="#B48AA3" style={{ flex: 'none', marginTop: 2, transform: buka ? 'rotate(180deg)' : undefined, transition: 'transform .18s' }} aria-hidden />
      </button>
      {buka && (
        <div style={{ margin: '0 2px 12px', display: 'flex', flexDirection: 'column', gap: 8, background: '#F3F9F4', borderRadius: 14, padding: 12 }}>
          <p style={{ ...teksS, fontWeight: 800, fontSize: 12.5, color: PLUM }}>Ingatkan aku di planner</p>
          <div role="radiogroup" aria-label="Waktu di planner" style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
            {(['pagi', 'siang', 'malam'] as Waktu[]).map(w => (
              <button key={w} type="button" role="radio" aria-checked={slot === w} onClick={() => setSlot(w)}
                style={{ minHeight: 36, borderRadius: 999, padding: '6px 14px', fontFamily: 'Nunito, sans-serif', fontWeight: 800, fontSize: 13, cursor: 'pointer', border: slot === w ? 'none' : '1.5px solid #CFE3D4', background: slot === w ? HIJAU : '#fff', color: slot === w ? '#fff' : HIJAU }}>
                {LABEL_SLOT[w]}
              </button>
            ))}
          </div>
          <label style={{ ...teksS, display: 'flex', alignItems: 'center', gap: 8, fontWeight: 700, fontSize: 13, color: PLUM }}>
            <input type="checkbox" checked={rutin} onChange={e => setRutin(e.target.checked)} style={{ width: 18, height: 18, accentColor: HIJAU }} />
            Jadikan rutinitas setiap hari
          </label>
          {masuk ? (
            <p role="status" style={{ ...teksS, display: 'flex', alignItems: 'center', gap: 6, fontWeight: 800, fontSize: 13, color: HIJAU }}><Check size={15} aria-hidden /> {masuk}</p>
          ) : (
            <button type="button"
              onClick={() => { tambahPanduanKePapan(idAnak, localISO(new Date()), { slot, nm: ide.judul, langkah: [], rutin, label: 'Untuk diriku' }); setMasuk(`Sudah masuk ke ${LABEL_SLOT[slot]} ${rutin ? 'setiap hari' : 'hari ini'}.`); }}
              style={{ alignSelf: 'flex-start', minHeight: 40, borderRadius: 999, padding: '8px 16px', border: 'none', background: '#C6407F', color: '#fff', fontFamily: 'Nunito, sans-serif', fontWeight: 800, fontSize: 13, cursor: 'pointer' }}>
              Masukkan ke {LABEL_SLOT[slot]}
            </button>
          )}
        </div>
      )}
    </li>
  );
}

export default function IsiTangki({ idAnak, usiaBulan }: { idAnak: string; usiaBulan: number | null }) {
  useTandaiFitur('isi-tangki'); // Phase 65: Kenali Rekah
  const navigate = useNavigate();
  const tanggal = localISO(new Date());
  const [cek, setCek] = useState<Record<string, JawabCek>>(() => bacaCek(idAnak, tanggal));
  useEffect(() => { setCek(bacaCek(idAnak, tanggal)); }, [idAnak, tanggal]);
  const jawab = (id: string, v: JawabCek) => {
    const baru = { ...cek, [id]: v };
    setCek(baru);
    try { localStorage.setItem(kunciCek(idAnak, tanggal), JSON.stringify(baru)); } catch { /* abaikan */ }
  };
  const saran = CEK_DIRI.filter(c => cek[c.id] === 'belum');

  const [baik, setBaik] = useState('');
  const [syukur, setSyukur] = useState('');
  const [status, setStatus] = useState<'isi' | 'menyimpan' | 'tersimpan' | 'gagal'>('isi');
  const simpan = async () => {
    const blok = C.kalimatJurnal(baik.trim(), syukur.trim());
    if (!blok) return;
    setStatus('menyimpan');
    try {
      const ada = await getJurnalHariRentang(idAnak, [tanggal]);
      const lama = ada[tanggal];
      await simpanJurnalHari(idAnak, tanggal, { cerita: lama?.cerita ? `${lama.cerita}\n\n${blok}` : blok, foto: lama?.foto ?? [] });
      setStatus('tersimpan'); setBaik(''); setSyukur('');
    } catch { setStatus('gagal'); }
  };

  const [ideBuka, setIdeBuka] = useState<string | null>(null);
  const [semuaIde, setSemuaIde] = useState(false);
  const ideTampil = semuaIde ? IDE_TENANG : IDE_TENANG.slice(0, JUMLAH_IDE);
  const panduan = PANDUAN_BANTU.filter(p => p.usiaMaks == null || (usiaBulan != null && usiaBulan <= p.usiaMaks));

  const sub = (t: string) => <p style={{ ...teksS, fontWeight: 800, fontSize: 14.5, color: PLUM, fontFamily: 'Fredoka, sans-serif' }}>{t}</p>;
  const kotakTeks: React.CSSProperties = { width: '100%', boxSizing: 'border-box', marginTop: 4, border: '1.5px solid #F0DEC7', borderRadius: 14, padding: '9px 11px', fontFamily: 'Nunito, sans-serif', fontSize: 14, color: PLUM, background: '#FFFBF2', resize: 'none' };

  return (
    <section aria-labelledby="judul-isi-tangki" data-sorot="isi-tangki" style={{ background: '#fff', border: `1px solid ${GARIS}`, borderRadius: 22, padding: '18px 18px 10px', display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div>
        <p style={{ ...teksS, fontWeight: 800, fontSize: 11, letterSpacing: '1px', textTransform: 'uppercase', color: HIJAU }}>{C.label}</p>
        <h3 id="judul-isi-tangki" style={{ fontFamily: 'Fredoka, sans-serif', fontWeight: 600, fontSize: 18, color: PLUM, margin: '4px 0 4px' }}>{C.judul}</h3>
        <p style={{ ...teksS, fontWeight: 600, fontSize: 13, color: '#8A5A74', lineHeight: 1.45 }}>{C.pembuka}</p>
      </div>

      {/* Cek diri sebentar */}
      <div style={{ background: '#F3F9F4', borderRadius: 16, padding: 14 }}>
        {sub(C.cekJudul)}
        <p style={{ ...teksS, fontWeight: 600, fontSize: 12, color: '#6d8a72', marginTop: 2 }}>{C.cekSub}</p>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginTop: 10 }}>
          {CEK_DIRI.map(c => (
            <div key={c.id} style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
              <span style={{ ...teksS, flex: '1 1 160px', fontWeight: 800, fontSize: 13.5, color: PLUM }}>{c.tanya}</span>
              <div role="radiogroup" aria-label={c.tanya} style={{ display: 'flex', gap: 6 }}>
                {(['sudah', 'belum'] as JawabCek[]).map(v => {
                  const on = cek[c.id] === v;
                  return (
                    <button key={v} type="button" role="radio" aria-checked={on} onClick={() => jawab(c.id, v)}
                      style={{ minHeight: 36, minWidth: 70, borderRadius: 999, padding: '6px 12px', fontFamily: 'Nunito, sans-serif', fontWeight: 800, fontSize: 13, cursor: 'pointer', border: on ? 'none' : '1.5px solid #CFE3D4', background: on ? (v === 'sudah' ? HIJAU : '#E9A23B') : '#fff', color: on ? '#fff' : HIJAU }}>
                      {v === 'sudah' ? C.sudah : C.belum}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
        {saran.length > 0 && (
          <div role="status" style={{ marginTop: 12, background: '#fff', borderRadius: 12, padding: '10px 12px' }}>
            <p style={{ ...teksS, fontWeight: 800, fontSize: 12.5, color: '#B07A1E' }}>{C.saranJudul}</p>
            {saran.map(c => <p key={c.id} style={{ ...teksS, fontWeight: 700, fontSize: 13, color: PLUM, lineHeight: 1.45, marginTop: 4 }}>{c.saran}</p>)}
          </div>
        )}
      </div>

      {/* Catatan untuk diriku */}
      <div>
        {sub(C.catatanJudul)}
        <label htmlFor="isi-tangki-baik" style={{ ...teksS, display: 'block', marginTop: 8, fontWeight: 700, fontSize: 13, color: '#8A5A74' }}>{C.catatanTanya[0]}</label>
        <textarea id="isi-tangki-baik" rows={2} value={baik} onChange={e => { setBaik(e.target.value); setStatus('isi'); }} style={kotakTeks} />
        <label htmlFor="isi-tangki-syukur" style={{ ...teksS, display: 'block', marginTop: 8, fontWeight: 700, fontSize: 13, color: '#8A5A74' }}>{C.catatanTanya[1]}</label>
        <textarea id="isi-tangki-syukur" rows={2} value={syukur} onChange={e => { setSyukur(e.target.value); setStatus('isi'); }} style={kotakTeks} />
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginTop: 10, flexWrap: 'wrap' }}>
          <button type="button" onClick={() => { void simpan(); }} disabled={(!baik.trim() && !syukur.trim()) || status === 'menyimpan'}
            style={{ minHeight: 42, borderRadius: 999, padding: '8px 18px', border: 'none', background: '#F0479B', color: '#fff', fontFamily: 'Nunito, sans-serif', fontWeight: 800, fontSize: 13.5, cursor: 'pointer', opacity: (!baik.trim() && !syukur.trim()) || status === 'menyimpan' ? 0.55 : 1 }}>
            {status === 'menyimpan' ? C.menyimpan : C.simpan}
          </button>
          {status === 'tersimpan' && <span role="status" style={{ ...teksS, display: 'inline-flex', alignItems: 'center', gap: 5, fontWeight: 800, fontSize: 13, color: HIJAU }}><Check size={15} aria-hidden /> {C.tersimpan}</span>}
          {status === 'gagal' && <span role="alert" style={{ ...teksS, fontWeight: 700, fontSize: 13, color: '#8A3A66' }}>{C.gagal}</span>}
        </div>
      </div>

      {/* Ide untuk tetap tenang */}
      <div>
        {sub(C.ideJudul)}
        <p style={{ ...teksS, fontWeight: 600, fontSize: 12.5, color: '#8A5A74', marginTop: 2 }}>{C.ideSub}</p>
        <ul style={{ listStyle: 'none', margin: '8px 0 0', padding: 0 }}>
          {ideTampil.map(i => <BarisIde key={i.id} ide={i} idAnak={idAnak} buka={ideBuka === i.id} onBuka={() => setIdeBuka(b => (b === i.id ? null : i.id))} />)}
        </ul>
        {!semuaIde && (
          <button type="button" onClick={() => setSemuaIde(true)}
            style={{ width: '100%', minHeight: 46, marginTop: 4, borderRadius: 14, border: '1.5px dashed #CFE3D4', background: '#F7FBF8', color: HIJAU, fontFamily: 'Nunito, sans-serif', fontWeight: 800, fontSize: 13.5, cursor: 'pointer' }}>
            {C.lihatSemuaIde(IDE_TENANG.length)}
          </button>
        )}
      </div>

      {/* Jalan pintas ke Bantu */}
      <div style={{ background: '#FDF2F7', borderRadius: 16, padding: 14 }}>
        <p style={{ ...teksS, display: 'flex', alignItems: 'center', gap: 7, fontWeight: 800, fontSize: 13.5, color: '#8A3A66' }}><LifeBuoy size={16} aria-hidden /> {C.bantuJudul}</p>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 10 }}>
          {panduan.map(p => (
            <button key={p.slug} type="button" onClick={() => navigate(`/dashboard/tier2/bantu?situasi=${p.slug}`)}
              style={{ minHeight: 40, borderRadius: 999, padding: '8px 14px', border: '1.5px solid #F2C9DC', background: '#fff', color: '#B4477F', fontFamily: 'Nunito, sans-serif', fontWeight: 800, fontSize: 13, cursor: 'pointer' }}>
              {p.label}
            </button>
          ))}
        </div>
      </div>

      {/* Batas keselamatan */}
      <div style={{ border: '1.5px solid #F2DDE7', borderRadius: 16, padding: 14 }}>
        <p style={{ ...teksS, fontWeight: 800, fontSize: 13.5, color: PLUM }}>{C.amanJudul}</p>
        <p style={{ ...teksS, fontWeight: 600, fontSize: 13, color: '#6E3B57', lineHeight: 1.5, marginTop: 4 }}>{C.amanIsi}</p>
        <p style={{ ...teksS, fontWeight: 800, fontSize: 12, color: '#8A5A74', marginTop: 10 }}>{C.amanNomor}</p>
        <ul style={{ listStyle: 'none', margin: '4px 0 0', padding: 0, display: 'flex', flexDirection: 'column', gap: 4 }}>
          {RUJUKAN_KESELAMATAN.map(r => (
            <li key={r.nama} style={{ ...teksS, display: 'flex', alignItems: 'baseline', gap: 6, fontWeight: 700, fontSize: 12.5, color: PLUM }}>
              <Phone size={12} aria-hidden style={{ flex: 'none' }} /> <span><strong>{r.nama}</strong> · {r.untuk} · {r.kontak}</span>
            </li>
          ))}
        </ul>
      </div>

      <p style={{ ...teksS, fontWeight: 600, fontSize: 11.5, color: '#9B6F88' }}>Sumber: {SUMBER_RAWAT_DIRI}</p>
    </section>
  );
}
