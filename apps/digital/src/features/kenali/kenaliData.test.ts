import { urutanKenali, alasanKenali, fiturDariAlamat, terapkanKenaliAdmin } from './kenaliData';
import { KATALOG_FITUR } from './kenaliKatalog';
import type { KonteksKenali } from './kenaliKatalog';

const konteks = (j: Record<string, string[]> = {}, extra: Partial<KonteksKenali> = {}): KonteksKenali => ({
  usiaBulan: 8, tags: [], nilaiFokus: [], peta: (id, v) => (j[id] ?? []).includes(v), jawaban: id => j[id] ?? [], ...extra,
});
const dasar = { katalog: KATALOG_FITUR, dicoba: {}, status: { nanti: {}, tahu: [] }, butuh: [], konteks: konteks(), hariKe: 30, hariIni: '2026-12-18' };

test('katalog: 44 fitur, id unik, tiap fitur punya 2–3 langkah', () => {
  expect(KATALOG_FITUR).toHaveLength(44);
  expect(new Set(KATALOG_FITUR.map(f => f.id)).size).toBe(44);
  for (const f of KATALOG_FITUR) expect(f.langkah.length).toBeGreaterThanOrEqual(2);
});

test('fitur bersyarat tidak disarankan bila syaratnya tidak cocok', () => {
  const ids = urutanKenali(dasar).map(f => f.id);
  expect(ids).not.toContain('nifas');
  expect(ids).not.toContain('mengasuh-sendiri');
  expect(ids).not.toContain('kesepakatan'); // usia 8 bln
  const ldm = urutanKenali({ ...dasar, konteks: konteks({ c_dukungan: ['Mengasuh sendiri / LDM'] }) }).map(f => f.id);
  expect(ldm).toContain('mengasuh-sendiri');
});

test('yang sudah dibuka, sudah tahu, atau ditunda tidak muncul; minHari dihormati', () => {
  const ids = urutanKenali({ ...dasar, dicoba: { amati: '2026-12-01' }, status: { nanti: { jurnal: '2026-12-20' }, tahu: ['ajak-main'] } }).map(f => f.id);
  expect(ids).not.toContain('amati');
  expect(ids).not.toContain('jurnal');
  expect(ids).not.toContain('ajak-main');
  expect(urutanKenali({ ...dasar, hariKe: 3 }).map(f => f.id)).not.toContain('forum'); // minHari 14
});

test('pilihan butuh didahulukan, lalu keadaan', () => {
  const u = urutanKenali({ ...dasar, butuh: ['jurnal'] });
  expect(u[0].butuh).toContain('jurnal');
  const e = urutanKenali({ ...dasar, konteks: konteks({}, { tags: ['energi_caregiver'], usiaBulan: 30 }) });
  expect(e[0].id).toBe('isi-tangki');
  expect(alasanKenali(u[0], { butuh: ['jurnal'], konteks: konteks() }, () => 'Tracker dan jurnaling')).toContain('Tracker dan jurnaling');
});

test('alamat → fitur yang dibuka', () => {
  expect(fiturDariAlamat('/dashboard/tier2/bekal', '?tab=wawasan-tumbuh')).toEqual(['wawasan']);
  expect(fiturDariAlamat('/dashboard/tier2/kelola', '?tab=jurnal')).toEqual(['jurnal']);
  expect(fiturDariAlamat('/dashboard/tier2', '')).toEqual(['rencana-hari-ini']);
  expect(fiturDariAlamat('/dashboard/tier2/kelola', '?tab=keluarga&bagian=caregiver')).toEqual(['peta']);
});

test('teks admin menggantikan penjelasan & langkah', () => {
  const k = terapkanKenaliAdmin([{ kunci: 'amati', judul: 'Teks baru', detail: 'Satu\nDua' }]);
  const a = k.find(f => f.id === 'amati')!;
  expect(a.ringkas).toBe('Teks baru');
  expect(a.langkah).toEqual(['Satu', 'Dua']);
});
