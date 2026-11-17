// REVIEW: copy menunggu approval Psikolog Fitri Effendy (BERANDA_HP di beranda-copy.ts).
// Beranda versi HP (Phase 38) — satu alur harian: sapaan → Bekal → Rencana hari ini → Jurnal → Bantu.
// Dipakai BerandaPage di bawah lg; tampilan desktop tidak berubah.
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import RekomendasiRekah from '../../irama-hari/RekomendasiRekah';
import { plant, Tanaman } from './plant';
import type { TanamanCfg } from './plant';
import RencanaHariIni from './RencanaHariIni';
import { BERANDA_HP as C } from '../../../content/beranda-copy';
import { getJurnalHariRentang, simpanJurnalHari } from '../../../lib/supabase/rekah';

type PropsRencana = React.ComponentProps<typeof RencanaHariIni>;

interface Props {
  baris1: string;
  namaAnak: string;
  usiaTeks: string;
  inisial: string;
  idAnak: string;
  /** Tanggal hari ini (YYYY-MM-DD), sama dengan yang dipakai papan Kelola. */
  tanggal: string;
  rencana: Pick<PropsRencana, 'items' | 'status' | 'agenda'>;
  /** Isi tambahan tepat di bawah Rencana hari ini (kartu Kebiasaan situasional). */
  bawahRencana?: React.ReactNode;
  /** Paling bawah (Phase 38): "Yang baru di Rekah", digeser mendatar seperti desktop. */
  bawah?: React.ReactNode;
  onKelola: () => void;
  onBekal: () => void;
  onRekomendasi: () => void;
  onJurnal: () => void;
  onBantu: () => void;
  hrefKonsultasi: string;
}

const NUNITO = 'Nunito, system-ui, sans-serif';
const FREDOKA = 'Fredoka, system-ui, sans-serif';
const BAYANG = '0 22px 48px -40px rgba(90,50,70,.55)';

const label = (warna: string): React.CSSProperties => ({ fontFamily: NUNITO, fontWeight: 800, fontSize: 11.5, letterSpacing: '1.2px', textTransform: 'uppercase', color: warna });
const judul: React.CSSProperties = { fontFamily: FREDOKA, fontWeight: 600, fontSize: 18, lineHeight: 1.2, color: '#6E3B57', margin: '2px 0 0' };
const pilUtama: React.CSSProperties = { display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 8, minHeight: 44, borderRadius: 999, padding: '8px 16px', background: '#F0479B', border: 'none', boxShadow: '0 18px 32px -20px rgba(240,71,155,.95)', fontFamily: NUNITO, fontWeight: 800, fontSize: 14, color: '#fff', cursor: 'pointer', textDecoration: 'none' };
const pilRingan = (bg: string, warna: string, garis?: string): React.CSSProperties => ({ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 8, minHeight: 44, borderRadius: 999, padding: '8px 14px', background: bg, border: garis ? `2px solid ${garis}` : 'none', fontFamily: NUNITO, fontWeight: 800, fontSize: 13.5, color: warna, cursor: 'pointer', textDecoration: 'none' });
const titik = (warna: string): React.CSSProperties => ({ width: 7, height: 7, flex: 'none', borderRadius: '50%', background: warna, display: 'block' });

function Kartu({ latar, garis, hiasan, bunga, children }: { latar: string; garis: string; hiasan: TanamanCfg['cfg']; bunga: TanamanCfg['cfg']; children: React.ReactNode }) {
  return (
    <section style={{ position: 'relative', overflow: 'hidden', borderRadius: 22, background: latar, border: `2px solid ${garis}`, boxShadow: BAYANG }}>
      <Tanaman w="60px" h="85px" dur="13s" op={0.28} cfg={hiasan} style={{ position: 'absolute', right: 18, bottom: -14, pointerEvents: 'none' }} />
      <div style={{ position: 'relative', display: 'flex', alignItems: 'flex-start', gap: 12, padding: '14px 14px 16px' }}>
        <Tanaman w="30px" h="45px" dur="10s" cfg={bunga} />
        <div style={{ minWidth: 0, flex: 1, display: 'flex', flexDirection: 'column', gap: 1 }}>{children}</div>
      </div>
    </section>
  );
}

export default function BerandaHP({ baris1, namaAnak, usiaTeks, inisial, idAnak, tanggal, rencana, bawahRencana, bawah, onKelola, onBekal, onJurnal, onBantu, hrefKonsultasi }: Props) {
  const navigate = useNavigate();
  const [teks, setTeks] = useState('');
  const [status, setStatus] = useState<'diam' | 'menyimpan' | 'tersimpan' | 'gagal'>('diam');

  // Simpan satu kalimat ke Jurnal hari ini (menambah di bawah cerita yang sudah ada, foto dipertahankan).
  // Isian kosong → buka tab Jurnal di Kelola.
  const simpanJurnal = async () => {
    const isi = teks.trim();
    if (!isi) { onJurnal(); return; }
    setStatus('menyimpan');
    try {
      const ada = await getJurnalHariRentang(idAnak, [tanggal]);
      const lama = ada[tanggal];
      await simpanJurnalHari(idAnak, tanggal, { cerita: lama?.cerita ? `${lama.cerita}\n\n${isi}` : isi, foto: lama?.foto ?? [] });
      setTeks('');
      setStatus('tersimpan');
    } catch {
      setStatus('gagal');
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 14, maxWidth: 720, margin: '0 auto' }}>
      {/* Sapaan + anak aktif */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10 }}>
        <div style={{ minWidth: 0 }}>
          <h1 style={{ margin: 0, fontFamily: FREDOKA, fontWeight: 600, fontSize: 22, lineHeight: 1.2, color: '#6E3B57' }}>{baris1}</h1>
        </div>
        <span style={{ flex: 'none', display: 'inline-flex', alignItems: 'center', gap: 8, borderRadius: 999, padding: '5px 12px 5px 5px', background: '#fff', boxShadow: '0 18px 40px -34px rgba(90,50,70,.55)' }}>
          <span aria-hidden style={{ width: 30, height: 30, borderRadius: '50%', background: '#FCE3EE', color: '#B4477F', fontFamily: FREDOKA, fontWeight: 600, fontSize: 13, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{inisial}</span>
          <span style={{ fontFamily: NUNITO, fontWeight: 800, fontSize: 12.5, lineHeight: 1.2, color: '#6E3B57' }}>{namaAnak}<br /><span style={{ color: '#8A5A74', fontWeight: 700 }}>{usiaTeks}</span></span>
        </span>
      </div>

      {/* Rekomendasi dari Rekah (Phase 38: pindah dari halaman Bekal, menggantikan kartu Bekal) */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        <RekomendasiRekah idAnak={idAnak} onBuka={to => navigate(to)} />
        <button type="button" onClick={onBekal} style={{ ...pilUtama, alignSelf: 'stretch', justifyContent: 'center' }}><span aria-hidden style={titik('#FFE29A')} />{C.bekal.telusuri}</button>
      </div>

      {/* Rencana hari ini — komponen yang sama dengan desktop; di HP tersusun 2 x 2 (styles/index.css) */}
      <RencanaHariIni items={rencana.items} status={rencana.status} agenda={rencana.agenda} onBuka={onKelola} />

      {bawahRencana}

      {/* Jurnal */}
      <Kartu latar="linear-gradient(135deg,#FFF6DC 0%,#FFEFC2 100%)" garis="#F6E2A8" hiasan={plant('foliage', {})} bunga={plant('daisy', { b: '#FFE29A', b2: '#FFF3E6', c: '#F0479B' })}>
        <div style={label('#8A5510')}>{C.jurnal.label}</div>
        <h2 style={judul}>{C.jurnal.judul(namaAnak)}</h2>
        <label htmlFor="beranda-hp-jurnal" className="sr-only">{C.jurnal.labelIsian}</label>
        <input
          id="beranda-hp-jurnal"
          type="text"
          value={teks}
          onChange={e => { setTeks(e.target.value); if (status !== 'diam') setStatus('diam'); }}
          placeholder={C.jurnal.placeholder}
          style={{ marginTop: 8, width: '100%', height: 44, boxSizing: 'border-box', border: '1.5px solid #F0DEC7', borderRadius: 16, padding: '0 14px', fontFamily: NUNITO, fontWeight: 700, fontSize: 14.5, color: '#6E3B57', background: '#FFFBF2' }}
        />
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginTop: 8, flexWrap: 'wrap' }}>
          <button type="button" onClick={simpanJurnal} disabled={status === 'menyimpan'} style={{ ...pilUtama, opacity: status === 'menyimpan' ? 0.7 : 1 }}><span aria-hidden style={titik('#FFE29A')} />{status === 'menyimpan' ? C.jurnal.menyimpan : C.jurnal.simpan}</button>
          <button type="button" onClick={onJurnal} style={{ minHeight: 44, background: 'none', border: 'none', padding: 0, fontFamily: NUNITO, fontWeight: 800, fontSize: 14, color: '#8A5510', cursor: 'pointer' }}>{C.jurnal.foto}</button>
        </div>
        <div role="status" aria-live="polite" style={{ fontFamily: NUNITO, fontWeight: 700, fontSize: 12.5, color: status === 'gagal' ? '#8A3A66' : '#3F7A57', marginTop: status === 'tersimpan' || status === 'gagal' ? 6 : 0 }}>
          {status === 'tersimpan' ? C.jurnal.tersimpan : status === 'gagal' ? C.jurnal.gagal : ''}
        </div>
      </Kartu>

      {/* Bantu */}
      <Kartu latar="linear-gradient(135deg,#EFE6FC 0%,#E8E4FB 46%,#DCEAFD 100%)" garis="#E4D8FA" hiasan={plant('foliage', {})} bunga={plant('bell', { b: '#8B6FD6', b2: '#EFE9FD' })}>
        <div style={label('#7B58C9')}>{C.bantu.label}</div>
        <h2 style={judul}>{C.bantu.judul}</h2>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 8 }}>
          <button type="button" onClick={onBantu} style={pilUtama}><span aria-hidden style={titik('#FFE29A')} />{C.bantu.sekarang}</button>
          <button type="button" onClick={onBantu} style={pilRingan('#FCE3EE', '#B4477F')}>{C.bantu.forum}</button>
          <a href={hrefKonsultasi} target="_blank" rel="noopener noreferrer" style={pilRingan('#E6DDFB', '#6244B8')}>{C.bantu.konsultasi}</a>
        </div>
      </Kartu>

      {bawah}
    </div>
  );
}
