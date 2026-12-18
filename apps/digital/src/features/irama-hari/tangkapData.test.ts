import { analisisTangkap, KAMUS_TANGKAP, SETELAN_AWAL, kalimatBukti, terapkanKamusAdmin } from './tangkapData';

const dasar = {
  hariIni: '2026-12-17', kamus: KAMUS_TANGKAP, setelan: SETELAN_AWAL,
  jurnal: [], irama: [], forum: [], bantu: [],
  labelBantu: (s: string) => ({ sulit_tidur: 'Sulit tidur', merasa_terkuras: 'Aku merasa terkuras' } as Record<string, string>)[s] ?? null,
};

test('tidur: Jurnal 3 hari + Bantu dibuka', () => {
  const h = analisisTangkap({ ...dasar,
    jurnal: [{ tgl: '2026-12-16', teks: 'Aira bangun malam lagi.' }, { tgl: '2026-12-14', teks: 'Semalam bangun malam 3x' }, { tgl: '2026-12-12', teks: 'Bangun malam, capek.' }],
    bantu: [{ slug: 'sulit_tidur', tgl: '2026-12-15' }] });
  expect(h.keadaan[0].tema.id).toBe('tidur');
  expect(h.keadaan[0].bukti.map(b => b.chip)).toEqual(['Jurnal · 3×', 'Bantu · Sulit tidur']);
  // "capek" hanya sekali → energi belum tertangkap
  expect(h.keadaan.find(t => t.tema.id === 'energi')).toBeUndefined();
});

test('satu kali di Jurnal tidak cukup; Jurnal lama (>14 hari) diabaikan', () => {
  const h = analisisTangkap({ ...dasar, jurnal: [{ tgl: '2026-12-16', teks: 'bangun malam' }, { tgl: '2026-11-20', teks: 'bangun malam' }] });
  expect(h.keadaan).toHaveLength(0);
});

test('Forum GTM → panduan makan; kata di dalam kata lain tidak cocok', () => {
  const h = analisisTangkap({ ...dasar, forum: [{ tgl: '2026-12-15', teks: 'Anak GTM sudah seminggu, gimana ya?' }],
    jurnal: [{ tgl: '2026-12-16', teks: 'Dia menggigitnya pelan' }, { tgl: '2026-12-15', teks: 'Menggigit-gigit buku' }] });
  expect(h.panduan.map(t => t.tema.id)).toEqual(['makan']);
  expect(kalimatBukti(h.panduan[0].bukti)).toBe('Kamu bertanya soal "GTM" di Forum.');
});

test('Irama butuh ≥3 hari dan mati secara bawaan', () => {
  const irama = ['2026-12-16', '2026-12-15', '2026-12-14'].map(tgl => ({ tgl, teks: 'Main balok' }));
  expect(analisisTangkap({ ...dasar, irama }).minat).toEqual([]);
  expect(analisisTangkap({ ...dasar, irama, setelan: { ...SETELAN_AWAL, irama: true } }).minat).toEqual(['Menyusun']);
});

test('sakelar utama mati → tidak ada apa pun', () => {
  const h = analisisTangkap({ ...dasar, setelan: { ...SETELAN_AWAL, aktif: false }, forum: [{ tgl: '2026-12-16', teks: 'gtm' }] });
  expect(h.panduan).toHaveLength(0);
});

test('kata keselamatan di Jurnal 7 hari terakhir', () => {
  const h = analisisTangkap({ ...dasar, jurnal: [{ tgl: '2026-12-16', teks: 'rasanya ingin mati saja' }] });
  expect(h.aman).toBe('2026-12-16');
  expect(h.keadaan).toHaveLength(0);
});

test('kamus admin menggantikan kata bawaan', () => {
  const k = terapkanKamusAdmin([{ kunci: 'makan', judul: 'mogok makan, tutup mulut' }]);
  const h = analisisTangkap({ ...dasar, kamus: k, forum: [{ tgl: '2026-12-16', teks: 'anak mogok makan' }] });
  expect(h.panduan[0].tema.id).toBe('makan');
  expect(analisisTangkap({ ...dasar, kamus: k, forum: [{ tgl: '2026-12-16', teks: 'gtm' }] }).panduan).toHaveLength(0);
});
