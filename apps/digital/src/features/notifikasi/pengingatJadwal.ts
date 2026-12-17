// =============================================================
// Pengingat jadwal (Phase 62) — dari "Jadwalkan" di Rekomendasi dari Rekah.
// Disimpan per anak di perangkat. Muncul di lonceng mulai 15 menit sebelum jamnya
// pada tanggal itu, sampai ditandai selesai. Notifikasi di dalam aplikasi, bukan push.
// =============================================================
import { useCallback, useEffect, useMemo, useState } from 'react';
import { localISO } from '../irama-hari/rencanaData';

export interface PengingatJadwal { id: string; tanggal: string; jam: string; judul: string; sumber: string }

export const MENIT_SEBELUM = 15;
const kunci = (idAnak: string) => `rekah_pengingat_${idAnak}`;
const kunciDibaca = (idAnak: string) => `rekah_pengingat_${idAnak}_dibaca`;
const PERISTIWA = 'rekah-pengingat-berubah';

function baca(idAnak: string): PengingatJadwal[] {
  try { const r = localStorage.getItem(kunci(idAnak)); const a = r ? (JSON.parse(r) as unknown) : []; return Array.isArray(a) ? (a as PengingatJadwal[]) : []; } catch { return []; }
}
function tulis(idAnak: string, daftar: PengingatJadwal[]) {
  try { localStorage.setItem(kunci(idAnak), JSON.stringify(daftar.slice(-40))); } catch { /* abaikan */ }
  window.dispatchEvent(new Event(PERISTIWA));
}

export function tambahPengingat(idAnak: string, p: Omit<PengingatJadwal, 'id'>): void {
  const hariIni = localISO(new Date());
  // Buang yang sudah lewat tanggalnya.
  const lama = baca(idAnak).filter(x => x.tanggal >= hariIni);
  tulis(idAnak, [...lama, { ...p, id: `pg-${Date.now().toString(36)}` }]);
}

const menitDari = (jam: string) => { const [h, m] = jam.split(':').map(Number); return (h || 0) * 60 + (m || 0); };

export function useNotifikasiPengingat(idAnak: string) {
  const [kini, setKini] = useState(() => new Date());
  const [versi, setVersi] = useState(0);
  useEffect(() => {
    const t = window.setInterval(() => setKini(new Date()), 60000);
    const ubah = () => setVersi(v => v + 1);
    window.addEventListener(PERISTIWA, ubah);
    return () => { window.clearInterval(t); window.removeEventListener(PERISTIWA, ubah); };
  }, []);
  const tampil = useMemo(() => {
    const hariIni = localISO(kini);
    const menitKini = kini.getHours() * 60 + kini.getMinutes();
    return baca(idAnak).filter(p => p.tanggal < hariIni ? false : p.tanggal === hariIni && menitKini >= menitDari(p.jam) - MENIT_SEBELUM)
      .sort((a, b) => a.jam.localeCompare(b.jam));
  }, [idAnak, kini, versi]); // eslint-disable-line react-hooks/exhaustive-deps

  const [dibaca, setDibaca] = useState<string[]>(() => { try { return JSON.parse(localStorage.getItem(kunciDibaca(idAnak)) ?? '[]') as string[]; } catch { return []; } });
  const tandaiDibaca = useCallback(() => {
    const ids = tampil.map(p => p.id);
    try { localStorage.setItem(kunciDibaca(idAnak), JSON.stringify(ids)); } catch { /* abaikan */ }
    setDibaca(ids);
  }, [idAnak, tampil]);
  const selesai = useCallback((id: string) => { tulis(idAnak, baca(idAnak).filter(p => p.id !== id)); }, [idAnak]);

  return { tampil, belumDibaca: tampil.some(p => !dibaca.includes(p.id)), tandaiDibaca, selesai };
}
