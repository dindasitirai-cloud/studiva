// =============================================================
// useNotifikasiIbu — pengingat harian Lembar Nifas & Piring Ibu (Phase 38).
// Terbit tiap hari pukul 08.00 waktu perangkat, mengingatkan untuk mengisi nanti malam.
// Hanya muncul bila lembarnya berlaku untuk keluarga ini (aturan sama dengan kartu ibu di
// Kelola › Kehidupan Keluarga › Caregiver: nifas sampai 42 hari setelah persalinan atau
// "Sedang nifas" dipilih; Piring Ibu selama menyusui/memerah atau anak di bawah 2 tahun).
// Hilang dari lonceng setelah semua lembar yang berlaku sudah diisi hari ini.
// Notifikasi DI DALAM aplikasi (lonceng), bukan push ke layar kunci HP.
// =============================================================
import { useCallback, useEffect, useState } from 'react';
import { usePetaStore, lembarTerbuka, hariNifas } from '../irama-hari/kehidupanData';
import { localISO } from '../irama-hari/rencanaData';

export const JAM_NOTIF_IBU = 8;
export const HARI_NIFAS = 42;
const kunci = (idAnak: string) => `rekah_notif_ibu_${idAnak}`;

function bacaJSON<T>(k: string): T | null {
  try { const r = localStorage.getItem(k); return r ? (JSON.parse(r) as T) : null; } catch { return null; }
}

/** Lembar Nifas hari ini sudah diisi? (perasaan, tanda pemulihan, atau tanda bahaya dicatat) */
function nifasTerisi(idAnak: string, tgl: string): boolean {
  const s = bacaJSON<{ log?: Record<string, { mood?: string; checks?: string[]; danger?: string[] }> }>(`rekah_nifas_${idAnak}`);
  const h = s?.log?.[tgl];
  return !!h && (!!h.mood || (h.checks?.length ?? 0) > 0 || (h.danger?.length ?? 0) > 0);
}
/** Piring Ibu hari ini sudah diisi? (ada porsi atau air yang dicatat) */
function piringTerisi(idAnak: string, tgl: string): boolean {
  const s = bacaJSON<{ porsi?: Record<string, number>; water?: number }>(`rekah_piring_${idAnak}_${tgl}`);
  return !!s && ((s.water ?? 0) > 0 || Object.values(s.porsi ?? {}).some(n => n > 0));
}

export function useNotifikasiIbu(idAnak: string, tanggalLahir: string | null, usiaBulan: number | null) {
  const [kini, setKini] = useState(() => new Date());
  useEffect(() => {
    const t = window.setInterval(() => setKini(new Date()), 60000);
    return () => window.clearInterval(t);
  }, []);
  const peta = usePetaStore(idAnak);
  const hariIni = localISO(kini);
  const lembar = lembarTerbuka(peta.jawaban);
  const hN = hariNifas(tanggalLahir, kini);
  const nifas = lembar.nifas || (hN != null && hN <= HARI_NIFAS);
  const piring = lembar.piring || (usiaBulan != null && usiaBulan <= 24);
  // Dibaca ulang tiap render (lonceng dirender ulang saat dibuka), jadi isian baru langsung terlihat.
  const nifasSudah = nifas && nifasTerisi(idAnak, hariIni);
  const piringSudah = piring && piringTerisi(idAnak, hariIni);
  const semuaSudah = (!nifas || nifasSudah) && (!piring || piringSudah);
  const tampil = (nifas || piring) && kini.getHours() >= JAM_NOTIF_IBU && !semuaSudah;

  const [dibaca, setDibaca] = useState(() => { try { return localStorage.getItem(kunci(idAnak)) ?? ''; } catch { return ''; } });
  const tandaiDibaca = useCallback(() => {
    try { localStorage.setItem(kunci(idAnak), hariIni); } catch { /* abaikan */ }
    setDibaca(hariIni);
  }, [idAnak, hariIni]);

  return { tampil, nifas: nifas && !nifasSudah, piring: piring && !piringSudah, belumDibaca: tampil && dibaca < hariIni, tandaiDibaca };
}
