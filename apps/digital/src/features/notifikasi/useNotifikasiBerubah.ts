// =============================================================
// useNotifikasiBerubah — "Yang sedang berubah" sebagai notifikasi masuk (Phase 38).
// Sebelumnya kartu di Kelola › Kehidupan Keluarga. Ajakan bercerita terbit tiap hari Senin
// pukul 08.00 waktu perangkat (awal minggu) dan tetap ada di lonceng sepanjang minggu.
// CATATAN: jadwal Senin 08.00 adalah pilihan awal, belum diputuskan Raisha — ubah di konstanta di bawah.
// Notifikasi DI DALAM aplikasi (lonceng), bukan push ke layar kunci HP.
// =============================================================
import { useCallback, useEffect, useMemo, useState } from 'react';
import { localISO } from '../irama-hari/rencanaData';

export const HARI_NOTIF_BERUBAH = 1; // 0 = Minggu, 1 = Senin
export const JAM_NOTIF_BERUBAH = 8;
const kunci = (idAnak: string) => `rekah_notif_berubah_${idAnak}`;

const kunciIsi = (idAnak: string) => `rekah_notif_berubah_${idAnak}_isi`;
function bacaDiisi(idAnak: string): string {
  try { return localStorage.getItem(kunciIsi(idAnak)) ?? ''; } catch { return ''; }
}

function bacaDibaca(idAnak: string): string {
  try { return localStorage.getItem(kunci(idAnak)) ?? ''; } catch { return ''; }
}

function terbitTerakhir(kini: Date): string {
  const d = new Date(kini.getFullYear(), kini.getMonth(), kini.getDate(), 12);
  let mundur = (kini.getDay() - HARI_NOTIF_BERUBAH + 7) % 7;
  if (mundur === 0 && kini.getHours() < JAM_NOTIF_BERUBAH) mundur = 7;
  d.setDate(d.getDate() - mundur);
  return localISO(d);
}

export function useNotifikasiBerubah(idAnak: string) {
  const [kini, setKini] = useState(() => new Date());
  useEffect(() => {
    const t = window.setInterval(() => setKini(new Date()), 60000);
    return () => window.clearInterval(t);
  }, []);
  const tanggalTerbit = useMemo(() => terbitTerakhir(kini), [kini]);
  const [dibaca, setDibaca] = useState(() => bacaDibaca(idAnak));
  useEffect(() => { setDibaca(bacaDibaca(idAnak)); }, [idAnak]);
  const tandaiDibaca = useCallback(() => {
    try { localStorage.setItem(kunci(idAnak), tanggalTerbit); } catch { /* abaikan */ }
    setDibaca(tanggalTerbit);
  }, [idAnak, tanggalTerbit]);
  // Sudah diisi untuk terbitan ini → kartunya hilang dari lonceng sampai terbitan berikutnya.
  const [diisi, setDiisi] = useState(() => bacaDiisi(idAnak));
  useEffect(() => { setDiisi(bacaDiisi(idAnak)); }, [idAnak]);
  const tandaiDiisi = useCallback(() => {
    try { localStorage.setItem(kunciIsi(idAnak), tanggalTerbit); } catch { /* abaikan */ }
    setDiisi(tanggalTerbit);
  }, [idAnak, tanggalTerbit]);
  const tampil = diisi < tanggalTerbit;

  return { tanggalTerbit, tampil, belumDibaca: tampil && dibaca < tanggalTerbit, tandaiDibaca, tandaiDiisi };
}
