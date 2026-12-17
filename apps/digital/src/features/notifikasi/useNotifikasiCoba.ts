// =============================================================
// useNotifikasiCoba — hari ke-7 "coba seminggu" dari Bantu sebagai notifikasi lonceng (Phase 57).
// Sebelumnya kartu "Bagaimana rasanya minggu ini?" di Beranda. Tampil selama ada percobaan
// yang sudah sampai hari ke-7 dan belum dijawab; hilang setelah disimpan ke Jurnal atau dilanjutkan.
// =============================================================
import { useCallback, useEffect, useState } from 'react';
import { cobaPerluDitanya } from '../bantu/cobaSeminggu';
import type { CobaSeminggu } from '../bantu/cobaSeminggu';
import { localISO } from '../irama-hari/rencanaData';

const kunci = (idAnak: string) => `rekah_notif_coba_${idAnak}`;
const tanda = (c: CobaSeminggu) => `${c.slug}|${c.mulai}`;

function bacaDibaca(idAnak: string): string {
  try { return localStorage.getItem(kunci(idAnak)) ?? ''; } catch { return ''; }
}

export function useNotifikasiCoba(idAnak: string) {
  const [hariIni, setHariIni] = useState(() => localISO(new Date()));
  const [versi, setVersi] = useState(0);
  useEffect(() => {
    const t = window.setInterval(() => setHariIni(localISO(new Date())), 60000);
    return () => window.clearInterval(t);
  }, []);
  const [coba, setCoba] = useState<CobaSeminggu | null>(() => cobaPerluDitanya(idAnak, hariIni));
  useEffect(() => { setCoba(cobaPerluDitanya(idAnak, hariIni)); }, [idAnak, hariIni, versi]);

  const [dibaca, setDibaca] = useState(() => bacaDibaca(idAnak));
  useEffect(() => { setDibaca(bacaDibaca(idAnak)); }, [idAnak]);
  const tandaiDibaca = useCallback(() => {
    if (!coba) return;
    try { localStorage.setItem(kunci(idAnak), tanda(coba)); } catch { /* abaikan */ }
    setDibaca(tanda(coba));
  }, [idAnak, coba]);

  /** Dipanggil setelah dijawab atau dilanjutkan: baca ulang percobaan yang perlu ditanya. */
  const segarkan = useCallback(() => setVersi(v => v + 1), []);

  return { coba, hariIni, tampil: !!coba, belumDibaca: !!coba && dibaca !== tanda(coba), tandaiDibaca, segarkan };
}
