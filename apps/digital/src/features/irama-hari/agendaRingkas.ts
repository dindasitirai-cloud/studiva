// Ringkasan agenda terdekat (agenda keluarga + imunisasi) untuk kartu "Untuk dikelola" di Beranda,
// kategori Agenda (Phase 38). Hanya membaca; mengatur agenda tetap di Kelola.
import { useMemo } from 'react';
import { useChildProfile } from '../beranda-usia/useChildProfile';
import { usePeristiwaStore, useImunisasiStore, jadwalImunisasi } from './kehidupanData';
import { localISO } from './rencanaData';

const BULAN = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
const tglPendek = (iso: string) => { const [, m, d] = iso.split('-').map(Number); return `${d} ${BULAN[(m || 1) - 1]}`; };

/** Paling banyak `maks` agenda ke depan, terdekat dulu. Bentuk: "17 Nov · Kontrol dokter". */
export function useAgendaRingkas(idAnak: string, maks = 3): string[] {
  const { profile, usiaBulan } = useChildProfile();
  const peristiwa = usePeristiwaStore(idAnak);
  const imun = useImunisasiStore(idAnak);
  return useMemo(() => {
    const hariIni = localISO(new Date());
    const a = peristiwa.items.map(p => ({ tgl: p.tanggal, judul: p.judul }));
    const b = jadwalImunisasi(profile.tanggalLahir, usiaBulan).map(x => ({ tgl: imun.jadwal[x.key]?.tgl ?? x.due, judul: `Imunisasi ${x.label}` }));
    return [...a, ...b].filter(x => x.tgl >= hariIni).sort((x, y) => x.tgl.localeCompare(y.tgl)).slice(0, maks).map(x => `${tglPendek(x.tgl)} · ${x.judul}`);
  }, [peristiwa.items, imun.jadwal, profile.tanggalLahir, usiaBulan, maks]);
}
