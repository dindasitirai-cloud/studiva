// =============================================================
// useNotifikasiTumbuh — "Yang mulai tumbuh" sebagai notifikasi malam (Phase 38).
// Sebelumnya kartu di Kelola › Perjalanan. Isinya sama: sorotan mingguan (Ajak Main,
// Wawasan Tumbuh) + "Yang kamu amati" dari Jurnal (3 minggu). Terbit tiap hari pukul 20.00
// waktu perangkat; sebelum pukul 20.00 yang tampil adalah terbitan kemarin.
// Ini notifikasi DI DALAM aplikasi (ikon lonceng), bukan push ke layar kunci HP.
// Status "sudah dibaca" disimpan per anak di perangkat dan ikut tersimpan di akun
// (awalan rekah_notif_tumbuh_ di lib/simpananKelola.ts).
// INVARIANT: tanpa angka capaian/streak.
// =============================================================
import { useCallback, useEffect, useMemo, useState } from 'react';
import { useLearningStrategies } from '../../context/LearningStrategiesContext';
import { useKnowledgeLibrary } from '../../context/KnowledgeLibraryContext';
import { localISO } from '../irama-hari/rencanaData';
import { hitungRekapMinggu } from '../irama-hari/rekapMinggu';
import { useTerlihat, terlihatDalam, JENDELA_PENYETIR_HARI, adalahTulis, labelTerlihat } from '../irama-hari/terlihatData';
import { NOTIFIKASI as C } from './copy';

export const JAM_NOTIF_TUMBUH = 20;
const kunci = (idAnak: string) => `rekah_notif_tumbuh_${idAnak}`;
const gabung = (xs: string[]) => (xs.length <= 1 ? (xs[0] ?? '') : `${xs.slice(0, -1).join(', ')} dan ${xs[xs.length - 1]}`);

export interface SorotanTumbuh { teks: string; src: string; soft: string; ink: string }
export interface AmatanTumbuh { id: string; label: string; how: string; tgl: string }

function bacaDibaca(idAnak: string): string {
  try { return localStorage.getItem(kunci(idAnak)) ?? ''; } catch { return ''; }
}

export function useNotifikasiTumbuh(idAnak: string, nama: string) {
  // Jam berjalan: diperiksa tiap menit supaya lonceng menyala pukul 20.00 tanpa memuat ulang.
  const [kini, setKini] = useState(() => new Date());
  useEffect(() => {
    const t = window.setInterval(() => setKini(new Date()), 60000);
    return () => window.clearInterval(t);
  }, []);
  const hariIni = localISO(kini);
  const sudahTerbitHariIni = kini.getHours() >= JAM_NOTIF_TUMBUH;
  const tanggalTerbit = useMemo(() => {
    if (sudahTerbitHariIni) return hariIni;
    const k = new Date(`${hariIni}T12:00:00`); k.setDate(k.getDate() - 1);
    return localISO(k);
  }, [hariIni, sudahTerbitHariIni]);

  const { publishedActivities } = useLearningStrategies();
  const { publishedCards } = useKnowledgeLibrary();
  const terlihat = useTerlihat(idAnak);

  const sorotan = useMemo<SorotanTumbuh[]>(() => {
    const rekap = hitungRekapMinggu({ idAnak, hariIni, nilaiFokus: [], centang: {}, kegiatan: publishedActivities, kartu: publishedCards });
    const domMain = rekap.main.domain.filter(d => d.label !== 'Lainnya').slice(0, 2).map(d => d.label);
    const domWawasan = rekap.wawasan.domain.filter(d => d.label !== 'Lainnya').slice(0, 2).map(d => d.label);
    const out: SorotanTumbuh[] = [];
    if (domMain.length) out.push({ teks: C.main(nama, gabung(domMain)), src: 'Ajak Main', soft: '#FDE9F2', ink: '#D2559A' });
    if (domWawasan.length) out.push({ teks: C.wawasan(gabung(domWawasan)), src: 'Wawasan Tumbuh', soft: '#F0EAFB', ink: '#7B5BB8' });
    return out;
  }, [idAnak, hariIni, nama, publishedActivities, publishedCards]);

  const amatan = useMemo<AmatanTumbuh[]>(() => Object.entries(terlihatDalam(terlihat.peta, hariIni, JENDELA_PENYETIR_HARI))
    .map(([id, tgl]) => {
      const label = labelTerlihat(id);
      return label ? { id, label, how: adalahTulis(id) ? 'ditulis' : 'dipilih', tgl: tgl[0] } : null;
    })
    .filter((x): x is AmatanTumbuh => !!x)
    .sort((a, b) => b.tgl.localeCompare(a.tgl)), [terlihat.peta, hariIni]);

  const [dibaca, setDibaca] = useState(() => bacaDibaca(idAnak));
  useEffect(() => { setDibaca(bacaDibaca(idAnak)); }, [idAnak]);
  const tandaiDibaca = useCallback(() => {
    try { localStorage.setItem(kunci(idAnak), tanggalTerbit); } catch { /* penyimpanan penuh/terkunci: abaikan */ }
    setDibaca(tanggalTerbit);
  }, [idAnak, tanggalTerbit]);

  return { sorotan, amatan, tanggalTerbit, terbitHariIni: sudahTerbitHariIni, belumDibaca: dibaca < tanggalTerbit, tandaiDibaca };
}
