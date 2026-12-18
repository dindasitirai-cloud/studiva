// Kelola › Jurnal — pop-up "Amati 5 menit" (Phase 48). Tiga langkah: pilih aspek → amati & catat
// → refleksi + Siapkan/Sesuaikan. Hasil tersimpan sebagai catatan Jurnal hari ini. Tanpa skor.
import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Check, Pause, Play, X } from 'lucide-react';
import { ASPEK_AMATI, CONTOH_CATATAN, DURASI_AMATI_DETIK, REFLEKSI_AMATI, bandAmati } from './amatiData';
import { getJurnalHariRentang, simpanJurnalHari } from '../../lib/supabase/rekah';
import { usePetaStore } from './kehidupanData';
import { tambahPanduanKePapan } from './dayPlanData';
import type { Waktu } from './dayPlanData';
import { localISO } from './rencanaData';
import { useTandaiFitur } from '../kenali/kenaliData';

const PLUM = '#6E3B57';
const PINK = '#E0418F';
const GARIS = '#F2DDE7';
const KUNCI_PERSIAPAN_KUSTOM = 'r_persiapan_kustom';
const LABEL_SLOT: Record<Waktu, string> = { pagi: 'Pagi', siang: 'Siang', malam: 'Malam' };

function slotBerikut(): Waktu {
  const h = new Date().getHours();
  return h < 11 ? 'pagi' : h < 17 ? 'siang' : 'malam';
}
const mmss = (d: number) => `${Math.floor(d / 60)}:${String(d % 60).padStart(2, '0')}`;

export default function AmatiModal({ idAnak, nama, usiaBulan, onTutup, onTersimpan }: {
  idAnak: string; nama: string; usiaBulan: number | null; onTutup: () => void; onTersimpan?: () => void;
}) {
  useTandaiFitur('amati'); // Phase 65: Kenali Rekah
  const band = bandAmati(usiaBulan);
  const peta = usePetaStore(idAnak);
  const [langkah, setLangkah] = useState<1 | 2 | 3>(1);
  const [aspekId, setAspekId] = useState('minat');
  const [catatan, setCatatan] = useState('');
  const [refleksi, setRefleksi] = useState<string[]>(['', '', '']);
  const [sisa, setSisa] = useState(DURASI_AMATI_DETIK);
  const [jalan, setJalan] = useState(false);
  const [aksi, setAksi] = useState<{ rumah?: boolean; planner?: Waktu }>({});
  const [status, setStatus] = useState<'idle' | 'menyimpan' | 'gagal'>('idle');
  const timer = useRef<number | null>(null);
  const aspek = ASPEK_AMATI.find(a => a.id === aspekId) ?? ASPEK_AMATI[0];
  const tanyaRefleksi = REFLEKSI_AMATI(nama);
  const siapkan = refleksi[1].trim();

  useEffect(() => {
    const esc = (e: KeyboardEvent) => { if (e.key === 'Escape') onTutup(); };
    window.addEventListener('keydown', esc);
    return () => window.removeEventListener('keydown', esc);
  }, [onTutup]);

  useEffect(() => {
    if (!jalan) return;
    timer.current = window.setInterval(() => setSisa(s => { if (s <= 1) { setJalan(false); return 0; } return s - 1; }), 1000);
    return () => { if (timer.current) window.clearInterval(timer.current); };
  }, [jalan]);

  const mulai = () => { setLangkah(2); setSisa(DURASI_AMATI_DETIK); setJalan(true); };

  const keRumah = () => {
    if (!siapkan) return;
    const lama = peta.jawaban[KUNCI_PERSIAPAN_KUSTOM] ?? [];
    if (!lama.some(x => x.toLowerCase() === siapkan.toLowerCase())) peta.atur(KUNCI_PERSIAPAN_KUSTOM, [...lama, siapkan]);
    setAksi(a => ({ ...a, rumah: true }));
  };
  const kePlanner = () => {
    if (!siapkan) return;
    const slot = slotBerikut();
    tambahPanduanKePapan(idAnak, localISO(new Date()), { slot, nm: siapkan, langkah: [], label: 'Dari Amati 5 menit' });
    setAksi(a => ({ ...a, planner: slot }));
  };

  const simpan = async () => {
    const baris = [
      `Amati 5 menit · ${aspek.label}`,
      catatan.trim(),
      ...refleksi.map((r, i) => (r.trim() ? `— ${tanyaRefleksi[i]} ${r.trim()}` : '')),
    ].filter(Boolean);
    if (baris.length <= 1) { onTutup(); return; }
    setStatus('menyimpan');
    try {
      const hari = localISO(new Date());
      const ada = await getJurnalHariRentang(idAnak, [hari]);
      const lama = ada[hari];
      const blok = baris.join('\n');
      await simpanJurnalHari(idAnak, hari, { cerita: lama?.cerita ? `${lama.cerita}\n\n${blok}` : blok, foto: lama?.foto ?? [] });
      onTersimpan?.();
      onTutup();
    } catch {
      setStatus('gagal');
    }
  };

  const tombolUtama = 'min-h-[48px] w-full rounded-full font-nunito text-[14.5px] font-extrabold text-white';

  return createPortal(
    <div onClick={onTutup} style={{ position: 'fixed', inset: 0, zIndex: 60, background: 'rgba(62,30,48,.45)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 12 }}>
      <div role="dialog" aria-modal="true" aria-labelledby="judul-amati" onClick={e => e.stopPropagation()}
        className="flex w-full max-w-[520px] flex-col gap-3.5 overflow-y-auto rounded-[24px] bg-[#FFF7FA] p-[18px]" style={{ maxHeight: '90vh', color: PLUM }}>
        <div className="flex items-start gap-2.5">
          <div className="min-w-0 flex-1">
            <p className="font-nunito text-[11.5px] font-extrabold uppercase" style={{ letterSpacing: '1px', color: '#8A5A74' }}>Jurnal · langkah {langkah} dari 3</p>
            <h2 id="judul-amati" className="mt-0.5 font-fredoka text-[22px] font-semibold">Amati {nama} 5 menit</h2>
          </div>
          <button type="button" onClick={onTutup} aria-label="Tutup" className="flex h-11 w-11 flex-none items-center justify-center rounded-full" style={{ background: '#FBEAF2' }}><X className="h-[18px] w-[18px]" aria-hidden /></button>
        </div>
        <div className="flex gap-1.5" aria-hidden>
          {[1, 2, 3].map(n => <span key={n} className="h-[5px] flex-1 rounded-full" style={{ background: n <= langkah ? PINK : GARIS }} />)}
        </div>

        {langkah === 1 && (
          <>
            <p className="font-nunito text-[14px] font-bold leading-snug" style={{ color: '#7A4A64' }}>Pilih satu hal yang ingin kamu amati. Catat seperti kamera: apa yang terlihat, tanpa menilai.</p>
            <div role="radiogroup" aria-label="Yang ingin diamati" className="grid grid-cols-2 gap-2">
              {ASPEK_AMATI.map(a => {
                const on = a.id === aspekId;
                return (
                  <button key={a.id} type="button" role="radio" aria-checked={on} onClick={() => setAspekId(a.id)}
                    className="min-h-[52px] rounded-[16px] px-3 py-2.5 text-left font-nunito text-[13.5px] font-extrabold leading-tight"
                    style={{ border: `1.5px solid ${on ? PINK : GARIS}`, background: on ? '#FDE9F2' : '#fff' }}>{a.label}</button>
                );
              })}
            </div>
            <div className="rounded-[18px] border bg-white p-3.5" style={{ borderColor: GARIS }}>
              <p className="font-nunito text-[12px] font-extrabold uppercase" style={{ letterSpacing: '.8px', color: '#9E3A6E' }}>Pertanyaan pemandu · {aspek.label}</p>
              <ul className="mt-1.5 space-y-1">
                {aspek.tanya[band].map(q => <li key={q} className="font-nunito text-[13.5px] font-bold leading-snug">• {q}</li>)}
              </ul>
            </div>
            <button type="button" onClick={mulai} className={tombolUtama} style={{ background: PINK }}>Mulai amati</button>
          </>
        )}

        {langkah === 2 && (
          <>
            <div className="flex items-center gap-3.5 rounded-[20px] border bg-white px-4 py-3.5" style={{ borderColor: GARIS }}>
              <div role="timer" aria-live="off" className="flex h-[74px] w-[74px] flex-none items-center justify-center rounded-full font-fredoka text-[20px] font-semibold" style={{ border: '6px solid #F8C9DE', color: '#B23A73' }}>{mmss(sisa)}</div>
              <div className="min-w-0 flex-1">
                <p className="font-nunito text-[14px] font-extrabold">{aspek.label}</p>
                <p className="mt-0.5 font-nunito text-[12.5px] font-semibold leading-snug" style={{ color: '#8A5A74' }}>
                  {sisa === 0 ? 'Waktunya selesai. Lanjutkan menulis bila perlu.' : 'Amati dari tempat yang tidak mengganggu, tetap dalam jangkauan aman.'}
                </p>
              </div>
              {sisa > 0 && (
                <button type="button" onClick={() => setJalan(j => !j)} aria-label={jalan ? 'Jeda' : 'Lanjutkan'} className="flex h-11 w-11 flex-none items-center justify-center rounded-full" style={{ background: '#FBEAF2' }}>
                  {jalan ? <Pause className="h-4 w-4" aria-hidden /> : <Play className="h-4 w-4" aria-hidden />}
                </button>
              )}
            </div>
            <ul className="space-y-1 px-1">
              {aspek.tanya[band].map(q => <li key={q} className="font-nunito text-[12.5px] font-semibold leading-snug" style={{ color: '#8A5A74' }}>• {q}</li>)}
            </ul>
            <label htmlFor="amati-catat" className="font-nunito text-[13.5px] font-extrabold">Apa yang kulihat</label>
            <textarea id="amati-catat" value={catatan} onChange={e => setCatatan(e.target.value)} rows={6} placeholder={CONTOH_CATATAN[band]}
              className="w-full resize-y rounded-[18px] border-[1.5px] bg-[#FFFCF6] p-3.5 font-shantell text-[15px] leading-normal placeholder:text-pekat/35 focus:outline-none focus-visible:ring-2 focus-visible:ring-rekah/40" style={{ borderColor: GARIS }} />
            <p className="font-nunito text-[12px] font-semibold" style={{ color: '#8A5A74' }}>Tulis yang terlihat, misalnya "menyusun balok", bukan "pintar menyusun balok".</p>
            <button type="button" onClick={() => { setJalan(false); setLangkah(3); }} className={tombolUtama} style={{ background: PINK }}>Selesai mengamati</button>
          </>
        )}

        {langkah === 3 && (
          <>
            <p className="font-nunito text-[14px] font-bold" style={{ color: '#7A4A64' }}>Sebentar saja. Boleh dilewati.</p>
            {tanyaRefleksi.map((q, i) => (
              <div key={q} className="rounded-[16px] border bg-white px-3.5 py-3" style={{ borderColor: GARIS }}>
                <label htmlFor={`amati-ref-${i}`} className="font-nunito text-[13.5px] font-extrabold">{q}</label>
                <textarea id={`amati-ref-${i}`} rows={2} value={refleksi[i]} onChange={e => setRefleksi(r => r.map((x, j) => (j === i ? e.target.value : x)))}
                  className="mt-1.5 w-full resize-y rounded-[12px] border bg-[#FFFCF6] px-3 py-2 font-shantell text-[14px] focus:outline-none focus-visible:ring-2 focus-visible:ring-rekah/40" style={{ borderColor: GARIS }} />
              </div>
            ))}
            <div className="rounded-[18px] px-3.5 py-3" style={{ background: '#F1F8EE' }}>
              <p className="font-nunito text-[12px] font-extrabold uppercase" style={{ letterSpacing: '.8px', color: '#3F6A39' }}>Siapkan → Sesuaikan</p>
              {siapkan ? (
                <div className="mt-2 flex flex-wrap gap-2">
                  {aksi.rumah ? <span role="status" className="inline-flex min-h-[44px] items-center gap-1 font-nunito text-[13px] font-extrabold" style={{ color: '#2F6B4A' }}><Check className="h-4 w-4" aria-hidden /> Masuk Persiapan rumah</span>
                    : <button type="button" onClick={keRumah} className="min-h-[44px] rounded-full border-[1.5px] bg-white px-3.5 font-nunito text-[13px] font-extrabold" style={{ borderColor: '#8DB884', color: '#3F6A39' }}>+ Persiapan rumah</button>}
                  {aksi.planner ? <span role="status" className="inline-flex min-h-[44px] items-center gap-1 font-nunito text-[13px] font-extrabold" style={{ color: '#2F6B4A' }}><Check className="h-4 w-4" aria-hidden /> Masuk {LABEL_SLOT[aksi.planner]} hari ini</span>
                    : <button type="button" onClick={kePlanner} className="min-h-[44px] rounded-full border-[1.5px] bg-white px-3.5 font-nunito text-[13px] font-extrabold" style={{ borderColor: '#8DB884', color: '#3F6A39' }}>+ Planner</button>}
                </div>
              ) : (
                <p className="mt-1 font-nunito text-[12.5px] font-semibold" style={{ color: '#5E7A58' }}>Isi "Apa yang bisa kusiapkan atau kuubah" untuk memasukkannya ke Persiapan rumah atau planner.</p>
              )}
            </div>
            {status === 'gagal' && <p role="alert" className="font-nunito text-[13px] font-bold" style={{ color: '#9E3A6E' }}>Catatan belum tersimpan. Coba lagi ya.</p>}
            <button type="button" onClick={() => { void simpan(); }} disabled={status === 'menyimpan'} className={tombolUtama} style={{ background: PINK, opacity: status === 'menyimpan' ? 0.7 : 1 }}>
              {status === 'menyimpan' ? 'Menyimpan…' : 'Simpan ke Jurnal'}
            </button>
          </>
        )}
      </div>
    </div>,
    document.body,
  );
}
