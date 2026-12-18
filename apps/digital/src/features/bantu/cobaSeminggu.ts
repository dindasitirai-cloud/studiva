// Bantu — "Coba seminggu" (Phase 38). Pengganti halaman Temani: strategi dari panduan Bantu
// ditaruh di "Untuk dikelola" selama 7 hari (store Rencana yang dipakai Kelola & Beranda),
// lalu di hari ke-7 Beranda menanyakan "Bagaimana rasanya minggu ini?".
// Catatan percobaan disimpan per anak di perangkat (ikut tersimpan di akun lewat simpananKelola).
import { dariISO, localISO, tambahRencanaTanggal } from '../irama-hari/rencanaData';
import { tandaiFitur } from '../kenali/kenaliData';

export type RasaSeminggu = 'ringan' | 'sama' | 'berat';

export interface CobaSeminggu {
  slug: string;
  label: string;
  /** Tanggal hari pertama (YYYY-MM-DD). */
  mulai: string;
  rasa?: RasaSeminggu;
  dijawabPada?: string;
}

export const LAMA_HARI = 7;
const kunci = (idAnak: string) => `rekah_bantu_coba_${idAnak}`;

function geser(tanggal: string, hari: number): string {
  const d = dariISO(tanggal);
  d.setDate(d.getDate() + hari);
  return localISO(d);
}

export function bacaCoba(idAnak: string): CobaSeminggu[] {
  try {
    const r = localStorage.getItem(kunci(idAnak));
    const a = r ? (JSON.parse(r) as unknown) : [];
    return Array.isArray(a) ? (a as CobaSeminggu[]).filter(c => c && typeof c.slug === 'string' && typeof c.mulai === 'string') : [];
  } catch { return []; }
}

function tulisCoba(idAnak: string, daftar: CobaSeminggu[]): void {
  localStorage.setItem(kunci(idAnak), JSON.stringify(daftar.slice(0, 30)));
}

/** Mulai (atau mulai ulang) percobaan seminggu: 7 pengingat di "Untuk dikelola" + satu catatan percobaan. */
export function mulaiCoba(idAnak: string, slug: string, label: string, mulai: string): void {
  tandaiFitur(idAnak, 'coba-seminggu'); // Phase 65: Kenali Rekah
  for (let h = 0; h < LAMA_HARI; h += 1) {
    const tgl = geser(mulai, h);
    tambahRencanaTanggal(idAnak, tgl, 'kelola', `Dari Bantu · ${label} (hari ke-${h + 1} dari ${LAMA_HARI})`, `r-bantu-${slug}-${tgl}`);
  }
  tulisCoba(idAnak, [{ slug, label, mulai }, ...bacaCoba(idAnak).filter(c => c.slug !== slug)]);
}

/** Phase 43b: catat percobaan saja (panduan sudah masuk planner sebagai rutinitas). */
export function catatCoba(idAnak: string, slug: string, label: string, mulai: string): void {
  tulisCoba(idAnak, [{ slug, label, mulai }, ...bacaCoba(idAnak).filter(c => c.slug !== slug)]);
}

/** Percobaan yang sudah sampai hari ke-7 dan belum ditanya kabarnya. */
export function cobaPerluDitanya(idAnak: string, hariIni: string): CobaSeminggu | null {
  const batas = dariISO(hariIni).getTime();
  for (const c of bacaCoba(idAnak)) {
    if (c.rasa) continue;
    if (batas >= dariISO(geser(c.mulai, LAMA_HARI - 1)).getTime()) return c;
  }
  return null;
}

export function jawabCoba(idAnak: string, c: CobaSeminggu, rasa: RasaSeminggu): void {
  tulisCoba(idAnak, bacaCoba(idAnak).map(x => (x.slug === c.slug && x.mulai === c.mulai ? { ...x, rasa, dijawabPada: new Date().toISOString() } : x)));
}
