// =============================================================
// useNotifikasiTinjau — "Tinjau minggu ini" sebagai notifikasi mingguan (Phase 38).
// Sebelumnya kartu di Kelola › Perjalanan. Terbit tiap hari Minggu pukul 20.00 waktu
// perangkat dan tetap ada di lonceng sampai terbitan Minggu berikutnya.
// `tanggalTerbit` = tanggal hari Minggu terbitan terakhir; tinjauan dibuka untuk minggu itu
// (Senin–Minggu), jadi tetap benar walau baru dibuka hari Senin atau Selasa.
// Notifikasi DI DALAM aplikasi (lonceng), bukan push ke layar kunci HP.
// =============================================================
import { useCallback, useEffect, useMemo, useState } from 'react';
import { localISO } from '../irama-hari/rencanaData';

export const JAM_NOTIF_TINJAU = 20;
const kunci = (idAnak: string) => `rekah_notif_tinjau_${idAnak}`;

const kunciIsi = (idAnak: string) => `rekah_notif_tinjau_${idAnak}_isi`;
function bacaDiisi(idAnak: string): string {
  try { return localStorage.getItem(kunciIsi(idAnak)) ?? ''; } catch { return ''; }
}

function bacaDibaca(idAnak: string): string {
  try { return localStorage.getItem(kunci(idAnak)) ?? ''; } catch { return ''; }
}

/** Tanggal (ISO) hari Minggu terakhir yang pukul 20.00-nya sudah lewat. */
export function mingguTerbitTerakhir(kini: Date): string {
  const d = new Date(kini.getFullYear(), kini.getMonth(), kini.getDate(), 12);
  const hari = kini.getDay(); // 0 = Minggu
  const mundur = hari === 0 ? (kini.getHours() >= JAM_NOTIF_TINJAU ? 0 : 7) : hari;
  d.setDate(d.getDate() - mundur);
  return localISO(d);
}

export function useNotifikasiTinjau(idAnak: string) {
  const [kini, setKini] = useState(() => new Date());
  useEffect(() => {
    const t = window.setInterval(() => setKini(new Date()), 60000);
    return () => window.clearInterval(t);
  }, []);
  const tanggalTerbit = useMemo(() => mingguTerbitTerakhir(kini), [kini]);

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
