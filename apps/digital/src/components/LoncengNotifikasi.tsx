// Lonceng notifikasi di header HP (Phase 38), di samping tombol akun/profil anak.
// Memuat beberapa notifikasi di dalam aplikasi, mis. "Yang mulai tumbuh" (tiap malam pukul 20.00)
// (lihat features/notifikasi/useNotifikasiTumbuh.ts). Copy DRAFT → Fitri.
import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { useNavigate } from 'react-router-dom';
import { Bell, Sprout, NotebookPen, CalendarCheck, Wind, Heart, Utensils, LifeBuoy, AlarmClock } from 'lucide-react';
import { useAnak } from '../context/AnakContext';
import { useChildProfile } from '../features/beranda-usia/useChildProfile';
import { waktuRelatif } from '../features/akar-keluarga/bandUsia';
import { useNotifikasiTumbuh } from '../features/notifikasi/useNotifikasiTumbuh';
import { useNotifikasiTinjau } from '../features/notifikasi/useNotifikasiTinjau';
import ModalTinjauMinggu from '../features/notifikasi/ModalTinjauMinggu';
import { useNotifikasiBerubah } from '../features/notifikasi/useNotifikasiBerubah';
import ModalYangBerubah from '../features/notifikasi/ModalYangBerubah';
import { useNotifikasiCoba } from '../features/notifikasi/useNotifikasiCoba';
import ModalCekSeminggu from '../features/notifikasi/ModalCekSeminggu';
import { useNotifikasiPengingat } from '../features/notifikasi/pengingatJadwal';
import type { CobaSeminggu } from '../features/bantu/cobaSeminggu';
import { useNotifikasiIbu } from '../features/notifikasi/useNotifikasiIbu';
import { ModalLembarIbu } from '../features/irama-hari/KehidupanKeluarga';
import { NOTIFIKASI as C } from '../features/notifikasi/copy';
import { useTangkapLengkap, COPY_TANGKAP } from '../features/irama-hari/tangkapData';
import { KartuTangkap, KartuTercatat, LembarDukungan } from '../features/irama-hari/TangkapRekah';
import { useKenaliLengkap } from '../features/kenali/useKenaliLengkap';
import { COPY_KENALI, tandaiFitur } from '../features/kenali/kenaliData';
import { TutorialFitur, alamatCoba } from '../features/kenali/TutorialFitur';
import type { FiturRekah } from '../features/kenali/kenaliKatalog';

const NUNITO = 'Nunito, system-ui, sans-serif';
const FREDOKA = 'Fredoka, system-ui, sans-serif';

/** Tombol pengganti (mis. baris di sidebar desktop). Tanpa ini: tombol bulat untuk header HP. */
export type TombolLonceng = (p: { onClick: () => void; buka: boolean; belumDibaca: boolean; label: string }) => React.ReactNode;

export default function LoncengNotifikasi({ tombol }: { tombol?: TombolLonceng }) {
  const { anakAktif } = useAnak();
  if (!anakAktif) return null;
  return <Lonceng key={anakAktif.id} idAnak={anakAktif.id} nama={anakAktif.namaAnak || 'si kecil'} tanggalLahir={anakAktif.tanggalLahir ?? null} tombol={tombol} />;
}

const BULAN = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];

function Lonceng({ idAnak, nama, tanggalLahir, tombol }: { idAnak: string; nama: string; tanggalLahir: string | null; tombol?: TombolLonceng }) {
  const { usiaBulan } = useChildProfile();
  const ib = useNotifikasiIbu(idAnak, tanggalLahir, usiaBulan ?? null);
  const [lembarIbu, setLembarIbu] = useState<null | 'nifas' | 'piring'>(null);
  const navigate = useNavigate();
  const n = useNotifikasiTumbuh(idAnak, nama);
  const t = useNotifikasiTinjau(idAnak);
  const [buka, setBuka] = useState(false);
  const u = useNotifikasiBerubah(idAnak);
  const [tinjauBuka, setTinjauBuka] = useState(false);
  const [tanggalTinjau, setTanggalTinjau] = useState(t.tanggalTerbit);
  const [berubahBuka, setBerubahBuka] = useState(false);
  const c = useNotifikasiCoba(idAnak);
  const [cobaBuka, setCobaBuka] = useState<CobaSeminggu | null>(null);
  const pg = useNotifikasiPengingat(idAnak);
  // Phase 64: Rekah menangkap… (maks. satu pertanyaan per hari) + dukungan bila Jurnal memuat kata keselamatan.
  const tg = useTangkapLengkap(idAnak);
  const [amanBuka, setAmanBuka] = useState(false);
  const tercatatHariIni = tg.jawabanHariIni?.jawab === 'ya' ? tg.jawabanHariIni.tema : null;
  // Phase 65: Kenali Rekah — Senin, rangkuman maks. 3 fitur yang belum pernah dibuka.
  const kn = useKenaliLengkap(idAnak);
  const [tutorial, setTutorial] = useState<FiturRekah | null>(null);
  const belumDibaca = n.belumDibaca || t.belumDibaca || u.belumDibaca || ib.belumDibaca || c.belumDibaca || pg.belumDibaca || !!tg.tanya || !!tg.aman || kn.seninTampil;
  const [, blnU, tglU] = u.tanggalTerbit.split('-').map(Number);
  const [, blnT, tglT] = t.tanggalTerbit.split('-').map(Number);

  useEffect(() => {
    if (!buka) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setBuka(false); };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [buka]);

  const bukaTutup = () => {
    if (!buka) tandaiFitur(idAnak, 'lonceng');
    setBuka(b => !b);
    if (!buka && n.belumDibaca) n.tandaiDibaca();
    if (!buka && t.belumDibaca) t.tandaiDibaca();
    if (!buka && u.belumDibaca) u.tandaiDibaca();
    if (!buka && ib.belumDibaca) ib.tandaiDibaca();
    if (!buka && c.belumDibaca) c.tandaiDibaca();
    if (!buka && pg.belumDibaca) pg.tandaiDibaca();
  };
  const adaIsi = n.sorotan.length > 0 || n.amatan.length > 0;

  return (
    <div style={{ position: 'relative' }}>
      {tombol ? tombol({ onClick: bukaTutup, buka, belumDibaca, label: C.judulPanel }) : (
      <button type="button" onClick={bukaTutup} aria-expanded={buka} aria-haspopup="dialog"
        aria-label={belumDibaca ? `${C.buka} (ada yang baru)` : C.buka}
        style={{ position: 'relative', width: 40, height: 40, borderRadius: '50%', background: buka ? '#FCE3EE' : '#fff', border: '1.5px solid #F2DDE7', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#B4477F' }}>
        <Bell aria-hidden="true" style={{ width: 19, height: 19 }} strokeWidth={2} />
        {belumDibaca && <span aria-hidden="true" style={{ position: 'absolute', top: 7, right: 8, width: 9, height: 9, borderRadius: '50%', background: '#F0479B', border: '2px solid #fff' }} />}
      </button>
      )}

      {/* Panel dan jendela ditempel ke <body> lewat portal. Header HP memakai backdrop-blur, yang membuat
          elemen position:fixed di dalamnya terkurung setinggi header (jendela jadi terpotong). */}
      {buka && createPortal(
        <>
          <div style={{ position: 'fixed', inset: 0, zIndex: 40, background: tombol ? 'rgba(58,37,48,.25)' : 'transparent' }} onClick={() => setBuka(false)} />
          <div role="dialog" aria-label={C.judulPanel}
            style={{ position: 'fixed', ...(tombol ? { top: '50%', left: '50%', transform: 'translate(-50%,-50%)' } : { top: 62, right: 12 }), zIndex: 50, width: 'min(360px, calc(100vw - 24px))', maxHeight: 'calc(100vh - 150px)', overflowY: 'auto', background: '#fff', borderRadius: 20, border: '1px solid #F6E6EE', boxShadow: '0 24px 48px -20px rgba(90,50,70,.4)', padding: '14px 14px 12px' }}>
            <div style={{ fontFamily: FREDOKA, fontWeight: 600, fontSize: 17, color: '#6E3B57', padding: '0 2px 10px' }}>{C.judulPanel}</div>

            {/* Phase 64: dukungan (kata keselamatan di Jurnal) — tidak disimpan sebagai keadaan */}
            {tg.aman && (
              <div style={{ marginBottom: 10, background: '#FDF2F7', borderRadius: 16, padding: '12px 13px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 9 }}>
                  <span aria-hidden="true" style={{ width: 32, height: 32, flex: 'none', borderRadius: 10, background: '#fff', color: '#C6407F', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Heart style={{ width: 17, height: 17 }} strokeWidth={2} /></span>
                  <div style={{ fontFamily: FREDOKA, fontWeight: 600, fontSize: 15.5, color: '#8A3A66', lineHeight: 1.2 }}>{COPY_TANGKAP.aman.lonceng}</div>
                </div>
                <p style={{ margin: '10px 0 0', fontFamily: NUNITO, fontWeight: 700, fontSize: 13, lineHeight: 1.45, color: '#3A2530' }}>{COPY_TANGKAP.aman.loncengIsi}</p>
                <button type="button" onClick={() => { setBuka(false); setAmanBuka(true); }}
                  style={{ marginTop: 10, display: 'inline-flex', alignItems: 'center', gap: 7, background: '#C6407F', color: '#fff', border: 'none', borderRadius: 999, padding: '9px 16px', fontFamily: NUNITO, fontWeight: 800, fontSize: 13, cursor: 'pointer' }}>
                  {COPY_TANGKAP.aman.lihat}
                </button>
              </div>
            )}

            {/* Phase 65: Kenali Rekah — Senin, fitur yang belum pernah dibuka */}
            {kn.seninTampil && (
              <div style={{ marginBottom: 10, background: '#F1ECFB', borderRadius: 16, padding: '12px 13px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 9 }}>
                  <span aria-hidden="true" style={{ width: 32, height: 32, flex: 'none', borderRadius: 10, background: '#fff', color: '#7B5BB8', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Sprout style={{ width: 17, height: 17 }} strokeWidth={2} /></span>
                  <div style={{ minWidth: 0 }}>
                    <div style={{ fontFamily: FREDOKA, fontWeight: 600, fontSize: 15.5, color: '#4E3A7A', lineHeight: 1.2 }}>{COPY_KENALI.lonceng.judul}</div>
                    <div style={{ fontFamily: NUNITO, fontWeight: 700, fontSize: 11.5, color: '#8C7AA8' }}>{COPY_KENALI.lonceng.waktu}</div>
                  </div>
                </div>
                <p style={{ margin: '10px 0 4px', fontFamily: NUNITO, fontWeight: 700, fontSize: 13, lineHeight: 1.45, color: '#3A2530' }}>{COPY_KENALI.lonceng.isi(kn.mingguan.length)}</p>
                {kn.mingguan.map(f => (
                  <button key={f.id} type="button" onClick={() => { setBuka(false); setTutorial(f); }}
                    style={{ width: '100%', display: 'flex', alignItems: 'center', gap: 10, textAlign: 'left', background: '#fff', border: 'none', borderRadius: 12, padding: '9px 11px', marginTop: 6, cursor: 'pointer' }}>
                    <span style={{ flex: 1, minWidth: 0 }}>
                      <span style={{ display: 'block', fontFamily: NUNITO, fontWeight: 800, fontSize: 13.5, color: '#6E3B57' }}>{f.judul}</span>
                      <span style={{ display: 'block', fontFamily: NUNITO, fontWeight: 600, fontSize: 11.5, lineHeight: 1.35, color: '#8A5A74' }}>{f.ringkas}</span>
                    </span>
                    <span style={{ flex: 'none', fontFamily: NUNITO, fontWeight: 800, fontSize: 12, color: '#7B5BB8' }}>{COPY_KENALI.lihatCaranya} ›</span>
                  </button>
                ))}
                <button type="button" onClick={kn.tutupSenin} style={{ marginTop: 8, minHeight: 32, border: 'none', background: 'none', padding: 0, fontFamily: NUNITO, fontWeight: 800, fontSize: 12, color: '#9B7FB8', cursor: 'pointer' }}>Tutup</button>
              </div>
            )}

            {/* Phase 64: Rekah menangkap… — Ya, catat / Bukan */}
            {tg.tanya && (
              <div style={{ marginBottom: 10 }}>
                <KartuTangkap tangkapan={tg.tanya} judul={tg.tanya.tema.tanya!(nama)} onYa={() => { tg.jawabYa(); }} onBukan={tg.jawabBukan} />
              </div>
            )}
            {!tg.tanya && tercatatHariIni && (
              <div style={{ marginBottom: 10 }}>
                <KartuTercatat idAnak={idAnak} tema={tercatatHariIni} judul={COPY_TANGKAP.tercatat(tercatatHariIni.judulKeadaan ?? tercatatHariIni.label)}
                  onUbah={() => { setBuka(false); navigate(`/dashboard/tier2/kelola?tab=keluarga&bagian=${tercatatHariIni.bidang === 'rumah' || tercatatHariIni.bidang === 'caregiver' ? tercatatHariIni.bidang : 'anak'}`); }} />
              </div>
            )}

            {/* Phase 62: pengingat dari "Jadwalkan" di Rekomendasi dari Rekah — mulai 15 menit sebelumnya */}
            {pg.tampil.map(p => (
              <div key={p.id} style={{ marginBottom: 10, background: '#EEF4FB', borderRadius: 16, padding: '12px 13px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 9 }}>
                  <span aria-hidden="true" style={{ width: 32, height: 32, flex: 'none', borderRadius: 10, background: '#fff', color: '#5F84E6', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><AlarmClock style={{ width: 17, height: 17 }} strokeWidth={2} /></span>
                  <div style={{ minWidth: 0 }}>
                    <div style={{ fontFamily: FREDOKA, fontWeight: 600, fontSize: 15.5, color: '#2F4F86', lineHeight: 1.2 }}>{p.judul}</div>
                    <div style={{ fontFamily: NUNITO, fontWeight: 700, fontSize: 11.5, color: '#6A7F99' }}>{C.pengingatWaktu(p.sumber, p.jam.replace(':', '.'))}</div>
                  </div>
                </div>
                <button type="button" onClick={() => pg.selesai(p.id)}
                  style={{ marginTop: 10, display: 'inline-flex', alignItems: 'center', gap: 7, background: '#5F84E6', color: '#fff', border: 'none', borderRadius: 999, padding: '9px 16px', fontFamily: NUNITO, fontWeight: 800, fontSize: 13, cursor: 'pointer' }}>
                  {C.pengingatSelesai}
                </button>
              </div>
            ))}

            {/* Lembar Nifas & Piring Ibu — tiap pagi 08.00; hilang setelah semua lembar yang berlaku diisi hari ini */}
            {ib.tampil && (
              <div style={{ marginBottom: 10, background: '#FFF4E6', borderRadius: 16, padding: '12px 13px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 9 }}>
                  <span aria-hidden="true" style={{ width: 32, height: 32, flex: 'none', borderRadius: 10, background: '#fff', color: '#D2559A', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Heart style={{ width: 17, height: 17 }} strokeWidth={2} /></span>
                  <div style={{ minWidth: 0 }}>
                    <div style={{ fontFamily: FREDOKA, fontWeight: 600, fontSize: 15.5, color: '#8A3A66', lineHeight: 1.2 }}>{ib.nifas && ib.piring ? C.ibu : ib.nifas ? 'Lembar Nifas' : 'Piring Ibu'}</div>
                    <div style={{ fontFamily: NUNITO, fontWeight: 700, fontSize: 11.5, color: '#B0708E' }}>{C.ibuWaktu}</div>
                  </div>
                </div>
                <p style={{ margin: '10px 0 0', fontFamily: NUNITO, fontWeight: 700, fontSize: 13, lineHeight: 1.45, color: '#3A2530' }}>{C.ibuIsi}</p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 12 }}>
                  {ib.nifas && (
                    <button type="button" onClick={() => { setBuka(false); setLembarIbu('nifas'); }}
                      style={{ display: 'inline-flex', alignItems: 'center', gap: 7, background: '#D2559A', color: '#fff', border: 'none', borderRadius: 999, padding: '9px 14px', fontFamily: NUNITO, fontWeight: 800, fontSize: 13, cursor: 'pointer' }}>
                      <Heart aria-hidden="true" style={{ width: 14, height: 14 }} strokeWidth={2.2} /> {C.isiNifas}
                    </button>
                  )}
                  {ib.piring && (
                    <button type="button" onClick={() => { setBuka(false); setLembarIbu('piring'); }}
                      style={{ display: 'inline-flex', alignItems: 'center', gap: 7, background: '#fff', color: '#B07A1E', border: '1.5px solid #F1DDB0', borderRadius: 999, padding: '8px 14px', fontFamily: NUNITO, fontWeight: 800, fontSize: 13, cursor: 'pointer' }}>
                      <Utensils aria-hidden="true" style={{ width: 14, height: 14 }} strokeWidth={2.2} /> {C.isiPiring}
                    </button>
                  )}
                </div>
              </div>
            )}

            <div style={{ background: '#F1F8F2', borderRadius: 16, padding: '12px 13px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 9 }}>
                <span aria-hidden="true" style={{ width: 32, height: 32, flex: 'none', borderRadius: 10, background: '#fff', color: '#4E9A6A', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Sprout style={{ width: 17, height: 17 }} strokeWidth={2} /></span>
                <div style={{ minWidth: 0 }}>
                  <div style={{ fontFamily: FREDOKA, fontWeight: 600, fontSize: 15.5, color: '#2F5E40', lineHeight: 1.2 }}>{C.tumbuh}</div>
                  <div style={{ fontFamily: NUNITO, fontWeight: 700, fontSize: 11.5, color: '#6d8a72' }}>{n.terbitHariIni ? C.hariIni : C.kemarin}</div>
                </div>
              </div>

              {n.sorotan.map(s => (
                <div key={s.src} style={{ display: 'flex', alignItems: 'flex-start', gap: 8, marginTop: 10 }}>
                  <span aria-hidden="true" style={{ width: 7, height: 7, flex: 'none', borderRadius: '50%', background: s.ink, marginTop: 6 }} />
                  <div style={{ fontFamily: NUNITO, fontWeight: 700, fontSize: 13, lineHeight: 1.45, color: '#3A2530' }}>{s.teks}</div>
                </div>
              ))}

              {n.amatan.length > 0 && (
                <div style={{ marginTop: 12 }}>
                  <div style={{ fontFamily: NUNITO, fontWeight: 800, fontSize: 10.5, letterSpacing: '1px', textTransform: 'uppercase', color: '#4E9A6A' }}>{C.amati}</div>
                  <div style={{ fontFamily: NUNITO, fontWeight: 700, fontSize: 11.5, color: '#8A9A8E', marginBottom: 6 }}>{C.amatiKet}</div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                    {n.amatan.slice(0, 5).map(a => (
                      <div key={a.id} style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', gap: 10, background: '#fff', borderRadius: 12, padding: '8px 10px' }}>
                        <span style={{ minWidth: 0, fontFamily: NUNITO, fontWeight: 800, fontSize: 13, color: '#3A2530' }}>{a.label}</span>
                        <span style={{ flex: 'none', fontFamily: NUNITO, fontWeight: 700, fontSize: 11, color: '#B48DA3' }}>{waktuRelatif(`${a.tgl}T00:00:00`)}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {!adaIsi && (
                <p style={{ margin: '10px 0 0', fontFamily: NUNITO, fontWeight: 700, fontSize: 13, lineHeight: 1.5, color: '#4E7A5C' }}>{C.kosong(nama)}</p>
              )}

              <button type="button" onClick={() => { setBuka(false); navigate('/dashboard/tier2/kelola?tab=jurnal'); }}
                style={{ marginTop: 12, display: 'inline-flex', alignItems: 'center', gap: 7, background: '#4E9C6E', color: '#fff', border: 'none', borderRadius: 999, padding: '9px 16px', fontFamily: NUNITO, fontWeight: 800, fontSize: 13, cursor: 'pointer' }}>
                <NotebookPen aria-hidden="true" style={{ width: 15, height: 15 }} strokeWidth={2.2} /> {C.catat}
              </button>
            </div>

            {/* Tinjau minggu ini — terbit tiap Minggu 20.00; hilang setelah diisi sampai terbitan berikutnya */}
            {t.tampil && <div style={{ marginTop: 10, background: '#F3EEFC', borderRadius: 16, padding: '12px 13px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 9 }}>
                <span aria-hidden="true" style={{ width: 32, height: 32, flex: 'none', borderRadius: 10, background: '#fff', color: '#7B5BB8', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><CalendarCheck style={{ width: 17, height: 17 }} strokeWidth={2} /></span>
                <div style={{ minWidth: 0 }}>
                  <div style={{ fontFamily: FREDOKA, fontWeight: 600, fontSize: 15.5, color: '#4A2F94', lineHeight: 1.2 }}>{C.tinjau}</div>
                  <div style={{ fontFamily: NUNITO, fontWeight: 700, fontSize: 11.5, color: '#8573B0' }}>{C.tinjauWaktu(`${tglT} ${BULAN[blnT - 1]}`)}</div>
                </div>
              </div>
              <p style={{ margin: '10px 0 0', fontFamily: NUNITO, fontWeight: 700, fontSize: 13, lineHeight: 1.45, color: '#3A2530' }}>{C.tinjauIsi}</p>
              <button type="button" onClick={() => { setBuka(false); setTanggalTinjau(t.tanggalTerbit); setTinjauBuka(true); }}
                style={{ marginTop: 12, display: 'inline-flex', alignItems: 'center', gap: 7, background: '#7B5BB8', color: '#fff', border: 'none', borderRadius: 999, padding: '9px 16px', fontFamily: NUNITO, fontWeight: 800, fontSize: 13, cursor: 'pointer' }}>
                <CalendarCheck aria-hidden="true" style={{ width: 15, height: 15 }} strokeWidth={2.2} /> {C.tinjauMulai}
              </button>
            </div>}

            {/* Hari ke-7 "coba seminggu" dari Bantu (Phase 57) — hilang setelah dijawab atau dilanjutkan */}
            {c.coba && <div style={{ marginTop: 10, background: '#FFF4E6', borderRadius: 16, padding: '12px 13px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 9 }}>
                <span aria-hidden="true" style={{ width: 32, height: 32, flex: 'none', borderRadius: 10, background: '#fff', color: '#C6407F', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><LifeBuoy style={{ width: 17, height: 17 }} strokeWidth={2} /></span>
                <div style={{ minWidth: 0 }}>
                  <div style={{ fontFamily: FREDOKA, fontWeight: 600, fontSize: 15.5, color: '#8A3A66', lineHeight: 1.2 }}>{C.coba}</div>
                  <div style={{ fontFamily: NUNITO, fontWeight: 700, fontSize: 11.5, color: '#B0708E' }}>{C.cobaWaktu(c.coba.label)}</div>
                </div>
              </div>
              <p style={{ margin: '10px 0 0', fontFamily: NUNITO, fontWeight: 700, fontSize: 13, lineHeight: 1.45, color: '#3A2530' }}>{C.cobaIsi(c.coba.label)}</p>
              <button type="button" onClick={() => { setBuka(false); setCobaBuka(c.coba); }}
                style={{ marginTop: 12, display: 'inline-flex', alignItems: 'center', gap: 7, background: '#F0479B', color: '#fff', border: 'none', borderRadius: 999, padding: '9px 16px', fontFamily: NUNITO, fontWeight: 800, fontSize: 13, cursor: 'pointer' }}>
                <NotebookPen aria-hidden="true" style={{ width: 15, height: 15 }} strokeWidth={2.2} /> {C.cobaMulai}
              </button>
            </div>}

            {/* Yang sedang berubah — terbit tiap Senin 08.00; hilang setelah diisi sampai terbitan berikutnya */}
            {u.tampil && <div style={{ marginTop: 10, background: '#FDE9F2', borderRadius: 16, padding: '12px 13px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 9 }}>
                <span aria-hidden="true" style={{ width: 32, height: 32, flex: 'none', borderRadius: 10, background: '#fff', color: '#D2559A', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Wind style={{ width: 17, height: 17 }} strokeWidth={2} /></span>
                <div style={{ minWidth: 0 }}>
                  <div style={{ fontFamily: FREDOKA, fontWeight: 600, fontSize: 15.5, color: '#8A3A66', lineHeight: 1.2 }}>{C.berubah}</div>
                  <div style={{ fontFamily: NUNITO, fontWeight: 700, fontSize: 11.5, color: '#B0708E' }}>{C.berubahWaktu(`${tglU} ${BULAN[blnU - 1]}`)}</div>
                </div>
              </div>
              <p style={{ margin: '10px 0 0', fontFamily: NUNITO, fontWeight: 700, fontSize: 13, lineHeight: 1.45, color: '#3A2530' }}>{C.berubahIsi}</p>
              <button type="button" onClick={() => { setBuka(false); setBerubahBuka(true); }}
                style={{ marginTop: 12, display: 'inline-flex', alignItems: 'center', gap: 7, background: '#C6407F', color: '#fff', border: 'none', borderRadius: 999, padding: '9px 16px', fontFamily: NUNITO, fontWeight: 800, fontSize: 13, cursor: 'pointer' }}>
                {C.berubahMulai}
              </button>
            </div>}

            <p style={{ margin: '10px 2px 0', fontFamily: NUNITO, fontWeight: 600, fontSize: 11.5, color: '#A98BA0' }}>{C.jadwal}</p>
          </div>
        </>,
        document.body,
      )}

      {lembarIbu && createPortal(<ModalLembarIbu idAnak={idAnak} jenis={lembarIbu} onTutup={() => setLembarIbu(null)} />, document.body)}
      {tutorial && <TutorialFitur f={tutorial} onTutup={() => setTutorial(null)} onCoba={() => { const f = tutorial; setTutorial(null); navigate(alamatCoba(f)); }} />}
      {amanBuka && <LembarDukungan onTutup={() => { tg.tutupAman(); setAmanBuka(false); }} onBukaPanduan={() => { setAmanBuka(false); navigate('/dashboard/tier2/bantu?situasi=saya_mudah_marah'); }} />}
      {berubahBuka && createPortal(<ModalYangBerubah idAnak={idAnak} onTutup={() => setBerubahBuka(false)} onDiisi={u.tandaiDiisi} />, document.body)}
      {cobaBuka && createPortal(<ModalCekSeminggu idAnak={idAnak} tanggal={c.hariIni} coba={cobaBuka} onTutup={() => setCobaBuka(null)} onSelesai={c.segarkan} />, document.body)}
      {tinjauBuka && createPortal(<ModalTinjauMinggu idAnak={idAnak} nama={nama} tanggal={tanggalTinjau} onTutup={() => setTinjauBuka(false)} onDiisi={t.tandaiDiisi} />, document.body)}
    </div>
  );
}
