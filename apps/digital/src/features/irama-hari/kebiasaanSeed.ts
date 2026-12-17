// =============================================================
// Seed katalog Kebiasaan Baik + kegiatan template Irama Hari (Phase 19).
// Dipakai saat tabel Supabase (migrasi 026) belum ada / belum login / masih kosong.
// • Butir kb-### diturunkan dari MATERI (frozen) + klasifikasi di bawah.
// • kbd-* = kebiasaan bawaan Irama Hari (dulu di DEFAULT_KOLOM), msh-* = dari Momen
//   Sehari-hari, sit-* = situasional lama. ID dipertahankan agar centang lama tetap cocok.
// Kategori:
//   rutin        → menempel di satu kegiatan template (template_key)
//   situasional  → muncul "kapan saja" dengan keterangan kapan
// STATUS: DRAFT — klasifikasi menunggu review Psikolog Fitri Effendy.
// =============================================================
import { MATERI } from '../akar-keluarga/content';
import type { NilaiAkar } from '../akar-keluarga/content';
import type { IkonKey } from './susunanDefault';
import { MOMEN_SEHARI_HARI } from './momenSehariHari';
import { SEMUA_ID_KELOMPOK, rentangDariKelompok } from '../../lib/kelompokUsia';

export type Waktu = 'pagi' | 'siang' | 'malam';
export type KategoriKebiasaan = 'rutin' | 'situasional';

export interface SaranTemplate { id: string; tipe: 'main' | 'buku'; t: string }

export interface TemplateIrama {
  key: string;
  waktu: Waktu;
  nama: string;
  jam: string;
  ikon: IkonKey;
  urutan: number;
  aktif: boolean;
  saran: SaranTemplate[];
}

export interface KebiasaanKatalog {
  id: string;
  judul: string;
  deskripsi: string;
  nilai: NilaiAkar[];
  usia_min_bulan: number;
  usia_max_bulan: number;
  /** Kelompok usia (b03…u56), boleh tidak bersambung. Kosong → pakai rentang usia_min/max. */
  kelompok_usia?: string[];
  kategori: KategoriKebiasaan;
  template_key: string | null;
  kapan: string | null;
  urutan: number;
  /** Rujukan ilmiah/pedoman; beberapa sumber dipisah "; ". Tampil sebagai tautan (TautanSumber). */
  sumber: string;
  status: 'tayang' | 'diarsipkan';
}

export const LABEL_WAKTU: Record<Waktu, string> = { pagi: 'Pagi', siang: 'Siang', malam: 'Malam' };
export const LABEL_KATEGORI_KEB: Record<KategoriKebiasaan, string> = { rutin: 'Rutin (menempel di kegiatan)', situasional: 'Situasional (kapan saja)' };

/** Rentang usia 10 band MATERI, dalam bulan (inklusif). */
export const BAND_USIA: { label: string; min: number; max: number }[] = [
  { label: '0–3 bl', min: 0, max: 2 }, { label: '3–6 bl', min: 3, max: 5 }, { label: '6–9 bl', min: 6, max: 8 },
  { label: '9–12 bl', min: 9, max: 11 }, { label: '12–18 bl', min: 12, max: 17 }, { label: '18–24 bl', min: 18, max: 23 },
  { label: '2–3 th', min: 24, max: 35 }, { label: '3–4 th', min: 36, max: 47 }, { label: '4–5 th', min: 48, max: 59 },
  { label: '5–6 th', min: 60, max: 71 },
];
export const USIA_MAKS = 71;

/** Ikon yang bisa dipilih admin untuk kegiatan template (IlustrasiKegiatan). */
export const IKON_TEMPLATE: { key: IkonKey; label: string }[] = [
  { key: 'bangun', label: 'Bangun' }, { key: 'makan', label: 'Makan' }, { key: 'sup', label: 'Makan (mangkuk)' },
  { key: 'mandi', label: 'Mandi' }, { key: 'main', label: 'Main' }, { key: 'buku', label: 'Buku' },
  { key: 'luar', label: 'Di luar' }, { key: 'beres', label: 'Beres-beres' }, { key: 'gigi', label: 'Sikat gigi' },
  { key: 'cerita', label: 'Cerita' }, { key: 'tidurSiang', label: 'Tidur siang' }, { key: 'tidur', label: 'Tidur' },
  { key: 'kopi', label: 'Waktu orang tua' },
];

export function labelUsia(min: number, max: number): string {
  if (min <= 0 && max >= USIA_MAKS) return 'Semua usia';
  const band = BAND_USIA.find(b => b.min === min && b.max === max);
  if (band) return band.label;
  const f = (b: number) => (b < 24 ? `${b} bl` : `${Math.floor(b / 12)} th${b % 12 ? ` ${b % 12} bl` : ''}`);
  return `${f(min)} – ${f(max + 1)}`;
}

export const TEMPLATE_SEED: TemplateIrama[] = [
  { key: 'bangun',     waktu: 'pagi',  nama: 'Bangun tidur',            jam: '06:30', ikon: 'bangun',     urutan: 10, aktif: true, saran: [] },
  { key: 'sarapan',    waktu: 'pagi',  nama: 'Sarapan',                 jam: '07:30', ikon: 'makan',      urutan: 20, aktif: true, saran: [] },
  { key: 'mandipagi',  waktu: 'pagi',  nama: 'Mandi pagi',              jam: '08:30', ikon: 'mandi',      urutan: 30, aktif: true, saran: [] },
  { key: 'main',       waktu: 'siang', nama: 'Main bersama',            jam: '10:00', ikon: 'main',       urutan: 10, aktif: true, saran: [{ id: 'md-main-1', tipe: 'main', t: 'Tumpuk balok warna' }] },
  { key: 'makansiang', waktu: 'siang', nama: 'Makan siang',             jam: '12:00', ikon: 'sup',        urutan: 20, aktif: true, saran: [] },
  { key: 'tidursiang', waktu: 'siang', nama: 'Tidur siang',             jam: '13:00', ikon: 'tidurSiang', urutan: 30, aktif: true, saran: [] },
  { key: 'makanmalam', waktu: 'malam', nama: 'Makan malam',             jam: '18:00', ikon: 'sup',        urutan: 10, aktif: true, saran: [] },
  { key: 'beres',      waktu: 'malam', nama: 'Beres-beres',             jam: '18:45', ikon: 'beres',      urutan: 20, aktif: true, saran: [] },
  { key: 'tidur',      waktu: 'malam', nama: 'Rutinitas sebelum tidur', jam: '19:30', ikon: 'tidur',      urutan: 30, aktif: true, saran: [{ id: 'bk-tidur-1', tipe: 'buku', t: 'Baca buku bersama' }] },
];

/** Klasifikasi butir MATERI: string = template_key (rutin), { kapan } = situasional. */
export const KLASIFIKASI_MATERI: Record<string, string | { kapan: string }> = {
  'kb-001': 'bangun', 'kb-002': { kapan: 'saat bayi menangis' }, 'kb-003': 'mandipagi', 'kb-004': 'main', 'kb-005': { kapan: 'saat menggendong' },
  'kb-006': 'tidur', 'kb-007': 'main', 'kb-008': 'main', 'kb-009': { kapan: 'saat bayi mengoceh' }, 'kb-010': 'main',
  'kb-011': { kapan: 'saat keluarga saling menolong' }, 'kb-012': 'makanmalam', 'kb-013': 'main', 'kb-014': 'main', 'kb-015': 'main',
  'kb-016': { kapan: 'saat anak menunjuk sesuatu' }, 'kb-017': { kapan: 'saat anak memberi benda' }, 'kb-018': 'sarapan', 'kb-019': { kapan: 'saat di luar rumah' }, 'kb-020': 'main',
  'kb-021': { kapan: 'saat ada yang datang atau pergi' }, 'kb-022': 'beres', 'kb-023': { kapan: 'saat anak berbuat baik' }, 'kb-024': 'tidur', 'kb-025': { kapan: 'saat ada camilan' },
  'kb-026': { kapan: 'saat bertemu orang' }, 'kb-027': { kapan: 'saat perlu menunggu' }, 'kb-028': { kapan: 'di setiap interaksi' }, 'kb-029': 'beres', 'kb-030': 'mandipagi',
  'kb-031': 'tidur', 'kb-032': 'main', 'kb-033': 'main', 'kb-034': 'mandipagi', 'kb-035': { kapan: 'saat anak mengaku salah' },
  'kb-036': { kapan: 'saat anak kesal' }, 'kb-037': 'sarapan', 'kb-038': { kapan: 'saat di taman bermain' }, 'kb-039': 'makanmalam', 'kb-040': 'tidur',
  'kb-041': 'tidur', 'kb-042': { kapan: 'sepekan sekali' }, 'kb-043': 'main', 'kb-044': 'main', 'kb-045': { kapan: 'saat santai bersama' },
  'kb-046': 'main', 'kb-047': 'main', 'kb-048': 'main', 'kb-049': { kapan: 'sekali sepekan' }, 'kb-050': 'main',
  'kb-051': { kapan: 'saat ada kesempatan baru' }, 'kb-052': 'beres', 'kb-053': { kapan: 'saat ingin membeli sesuatu' }, 'kb-054': { kapan: 'saat ada kesempatan berbagi' }, 'kb-055': 'tidur',
  'kb-056': 'tidur', 'kb-057': { kapan: 'saat kumpul keluarga' },
};

// ─── Sumber rujukan (diverifikasi September 2026) ──────────────────────────────
// Pedoman lembaga (AAP, CDC, WHO, Harvard, ZERO TO THREE) dan riset yang ditelaah sejawat.
// Setiap butir memakai 1–2 rujukan yang paling dekat dengan praktiknya. DRAFT — review Fitri.
export const SUMBER_RUJUKAN = {
  serve: 'Center on the Developing Child, Harvard University — Serve and Return. https://developingchild.harvard.edu/key-concepts/serve-and-return/',
  tangis: "AAP HealthyChildren.org — Responding to Your Baby's Cries. https://www.healthychildren.org/English/ages-stages/baby/crying-colic/Pages/Responding-to-Your-Babys-Cries.aspx",
  pijat: 'Field, T. (2019). Pediatric Massage Therapy Research: A Narrative Review. Children, 6(6), 78. https://doi.org/10.3390/children6060078',
  main: 'Yogman, M. dkk. (2018). The Power of Play: A Pediatric Role in Enhancing Development in Young Children. Pediatrics, 142(3). https://doi.org/10.1542/peds.2018-2058',
  baca: 'AAP (2014). Literacy Promotion: An Essential Component of Primary Care Pediatric Practice. Pediatrics, 134(2). https://pubmed.ncbi.nlm.nih.gov/24962987/',
  tidur: 'Mindell, J. A. & Williamson, A. A. (2018). Benefits of a bedtime routine in young children. Sleep Medicine Reviews, 40. https://pubmed.ncbi.nlm.nih.gov/29195725/',
  tummy: 'AAP HealthyChildren.org — Back to Sleep, Tummy to Play. https://www.healthychildren.org/English/ages-stages/baby/sleep/Pages/back-to-sleep-tummy-to-play.aspx',
  menolong: 'Warneken, F. & Tomasello, M. (2006). Altruistic Helping in Human Infants and Young Chimpanzees. Science, 311. https://doi.org/10.1126/science.1121448',
  memberi: 'Aknin, L. B., Hamlin, J. K. & Dunn, E. W. (2012). Giving Leads to Happiness in Young Children. PLoS ONE, 7(6). https://doi.org/10.1371/journal.pone.0039211',
  cerita: 'Lee, K. dkk. (2014). Can Classic Moral Stories Promote Honesty in Children? Psychological Science, 25(8). https://pubmed.ncbi.nlm.nih.gov/24928424/',
  jujur: "Talwar, V., Arruda, C. & Yachison, S. (2015). The effects of punishment and appeals for honesty on children's truth-telling behavior. Journal of Experimental Child Psychology, 130. https://pubmed.ncbi.nlm.nih.gov/25447716/",
  pujian: 'CDC — Tips for Praise, Imitation, and Description (Essentials for Parenting Toddlers). https://www.cdc.gov/parenting-toddlers/communication/praise.html',
  usaha: "Mueller, C. M. & Dweck, C. S. (1998). Praise for intelligence can undermine children's motivation and performance. Journal of Personality and Social Psychology, 75(1). https://pubmed.ncbi.nlm.nih.gov/9686450/",
  makan: 'AAP HealthyChildren.org — Benefits of Family Meals: Eat Together, Thrive Together. https://www.healthychildren.org/English/family-life/family-dynamics/Pages/family-meals-eat-together-thrive-together.aspx',
  makanSendiri: 'AAP HealthyChildren.org — Self-Feeding. https://www.healthychildren.org/English/ages-stages/toddler/nutrition/Pages/Self-Feeding.aspx',
  gigi: 'AAP HealthyChildren.org — Toothbrushing Tips for Young Children. https://www.healthychildren.org/English/healthy-living/oral-health/Pages/Toothbrushing-Tips-for-Young-Children.aspx',
  cuciTangan: 'CDC — About Handwashing (Clean Hands). https://www.cdc.gov/clean-hands/about/index.html',
  syukur: "Hussong, A. M. dkk. (2021). Parenting and the development of children's gratitude. Child Development Perspectives. https://doi.org/10.1111/cdep.12434",
  emosi: 'ZERO TO THREE — Tips for Promoting Social-Emotional Development in Infants and Toddlers. https://www.zerotothree.org/resource/tips-for-promoting-social-emotional-development/',
  empati: 'ZERO TO THREE — How to Help Your Child Develop Empathy. https://www.zerotothree.org/resource/how-to-help-your-child-develop-empathy/',
  berbagi: 'ZERO TO THREE — Helping Young Children With Sharing. https://www.zerotothree.org/resource/helping-young-children-with-sharing/',
  kendali: 'ZERO TO THREE — How to Help Children Develop Self-Control. https://www.zerotothree.org/resource/help-your-child-develop-self-control/',
  ef: 'Center on the Developing Child, Harvard University — Executive Function & Self-Regulation. https://developingchild.harvard.edu/key-concept/executive-function/',
  tugas: 'Tepper dkk. (2022). Executive functions and household chores: Does engagement in chores predict children\'s cognition? Australian Occupational Therapy Journal. https://doi.org/10.1111/1440-1630.12822',
  alam: 'Kuo, M., Barnes, M. & Jordan, C. (2019). Do Experiences With Nature Promote Learning? Frontiers in Psychology, 10. https://doi.org/10.3389/fpsyg.2019.00305',
  berani: 'Brussoni, M. dkk. (2015). What is the Relationship between Risky Outdoor Play and Health in Children? A Systematic Review. IJERPH, 12(6). https://doi.org/10.3390/ijerph120606423',
  perhatian: 'Tomasello, M. & Farrar, M. J. (1986). Joint attention and early language. Child Development, 57(6). https://pubmed.ncbi.nlm.nih.gov/3802971/',
  uang: 'CFPB (2016). Building Blocks to Help Youth Achieve Financial Capability. https://files.consumerfinance.gov/f/documents/092016_cfpb_BuildingBlocksReport_ModelAndRecommendations_web.pdf',
  tahap: 'CDC — Learn the Signs. Act Early. (tahapan perkembangan). https://www.cdc.gov/act-early/',
  // Phase 49 — The Montessori Child bab kemandirian & rasa ingin tahu (diverifikasi Desember 2026)
  tanya: 'Chouinard, M. M. (2007). Children\'s Questions: A Mechanism for Cognitive Development. Monographs of the Society for Research in Child Development, 72(1). https://doi.org/10.1111/j.1540-5834.2007.00412.x',
  dialogik: 'Whitehurst, G. J. dkk. (1988). Accelerating Language Development Through Picture Book Reading. Developmental Psychology, 24(4). https://doi.org/10.1037/0012-1649.24.4.552',
  pujianProses: 'Gunderson, E. A. dkk. (2013). Parent Praise to 1- to 3-Year-Olds Predicts Children\'s Motivational Frameworks 5 Years Later. Child Development, 84(5). https://doi.org/10.1111/cdev.12064',
  kenangan: 'Reese, E. & Newcombe, R. (2007). Training Mothers in Elaborative Reminiscing Enhances Children\'s Autobiographical Memory and Narrative. Child Development, 78(4). https://doi.org/10.1111/j.1467-8624.2007.01058.x',
  sejarahKeluarga: 'Duke, M. P., Lazarus, A. & Fivush, R. (2008). Knowledge of family history as a clinically useful index of psychological well-being and prognosis. Psychotherapy, 45(2). https://doi.org/10.1037/0033-3204.45.2.268',
  otonomi: 'Bernier, A., Carlson, S. M. & Whipple, N. (2010). From External Regulation to Self-Regulation: Early Parenting Precursors of Young Children\'s Executive Functioning. Child Development, 81(1). https://doi.org/10.1111/j.1467-8624.2009.01397.x',
  montessoriChild: 'Davies, S. & Uzodike, J. (2024). The Montessori Child — bab memupuk kemandirian dan rasa ingin tahu.',
  // Phase 54 — The Montessori Baby bab aktivitas untuk bayi
  montessoriBaby: 'Davies, S. & Uzodike, J. (2021). The Montessori Baby — bab aktivitas Montessori untuk bayi.',
  // Phase 57 — The Montessori Baby bab 7 (menerapkan dalam keseharian)
  montessoriBabyHarian: 'Davies, S. & Uzodike, J. (2021). The Montessori Baby — bab menerapkan dalam keseharian.',
} as const;
type KunciSumber = keyof typeof SUMBER_RUJUKAN;

/** Rujukan per butir Kebiasaan Baik. */
export const SUMBER_KEBIASAAN: Record<string, KunciSumber[]> = {
  'kb-001': ['serve'], 'kb-002': ['tangis', 'serve'], 'kb-003': ['pijat'], 'kb-004': ['serve'], 'kb-005': ['serve'],
  'kb-006': ['tidur'], 'kb-007': ['baca'], 'kb-008': ['main'], 'kb-009': ['serve'], 'kb-010': ['tummy'],
  'kb-011': ['menolong'], 'kb-012': ['makan'], 'kb-013': ['main'], 'kb-014': ['memberi'], 'kb-015': ['main'],
  'kb-016': ['perhatian'], 'kb-017': ['memberi'], 'kb-018': ['makanSendiri', 'tugas'], 'kb-019': ['alam'], 'kb-020': ['berbagi'],
  'kb-021': ['tahap'], 'kb-022': ['menolong', 'tugas'], 'kb-023': ['pujian'], 'kb-024': ['baca'], 'kb-025': ['memberi'],
  'kb-026': ['tahap'], 'kb-027': ['kendali'], 'kb-028': ['pujian'], 'kb-029': ['tugas'], 'kb-030': ['kendali'],
  'kb-031': ['syukur', 'tidur'], 'kb-032': ['tugas', 'alam'], 'kb-033': ['empati', 'main'], 'kb-034': ['ef'], 'kb-035': ['jujur'],
  'kb-036': ['emosi'], 'kb-037': ['syukur', 'makan'], 'kb-038': ['berbagi'], 'kb-039': ['tugas'], 'kb-040': ['cerita'],
  'kb-041': ['syukur'], 'kb-042': ['memberi'], 'kb-043': ['alam', 'tugas'], 'kb-044': ['main', 'empati'], 'kb-045': ['emosi'],
  'kb-046': ['ef', 'main'], 'kb-047': ['main'], 'kb-048': ['main'], 'kb-049': ['memberi'], 'kb-050': ['ef'],
  'kb-051': ['berani'], 'kb-052': ['tugas'], 'kb-053': ['uang'], 'kb-054': ['memberi'], 'kb-055': ['jujur'],
  'kb-056': ['ef', 'tugas'], 'kb-057': ['usaha'],
  'kbd-bangun-1': ['serve'], 'kbd-sarap-1': ['cuciTangan'], 'kbd-sarap-2': ['syukur'], 'kbd-mandi-1': ['ef'],
  'kbd-main-1': ['berbagi'], 'kbd-main-2': ['empati'], 'kbd-msiang-1': ['makanSendiri'], 'kbd-mmalam-1': ['tugas'],
  'kbd-beres-1': ['tugas'], 'kbd-tidur-1': ['gigi'], 'kbd-tidur-2': ['tidur'],
  'msh-001': ['serve'], 'msh-002': ['empati'], 'msh-003': ['jujur'], 'msh-004': ['main'], 'msh-005': ['perhatian'],
  'sit-1': ['kendali'], 'sit-2': ['berbagi'], 'sit-3': ['jujur'], 'sit-4': ['berani'],
  'kbm-001': ['tanya', 'montessoriChild'], 'kbm-002': ['dialogik'], 'kbm-003': ['pujianProses'],
  'kbm-004': ['montessoriChild', 'tanya'], 'kbm-005': ['kenangan', 'sejarahKeluarga'], 'kbm-006': ['otonomi'],
  'kbm-007': ['montessoriChild'],
  'kbm-008': ['montessoriChild'], 'kbm-009': ['otonomi', 'montessoriChild'], 'kbm-010': ['montessoriChild'],
  'kbm-011': ['otonomi', 'montessoriChild'], 'kbm-012': ['montessoriChild'],
  'kbb-001': ['serve', 'montessoriBaby'], 'kbb-002': ['otonomi', 'montessoriBaby'], 'kbb-003': ['otonomi', 'montessoriBaby'],
  'kbb-004': ['montessoriBaby'], 'kbb-005': ['montessoriBaby'],
  'kbb-006': ['serve', 'montessoriBabyHarian'], 'kbb-007': ['montessoriBabyHarian'], 'kbb-008': ['otonomi', 'montessoriBabyHarian'],
  'kbb-009': ['makanSendiri', 'montessoriBabyHarian'], 'kbb-010': ['tugas', 'menolong', 'montessoriBabyHarian'],
  'kbb-011': ['perhatian', 'montessoriBabyHarian'], 'kbb-012': ['berbagi', 'montessoriBabyHarian'],
};

export function sumberUntuk(id: string): string {
  return (SUMBER_KEBIASAAN[id] ?? []).map(k => SUMBER_RUJUKAN[k]).join('; ');
}

type Baris = Omit<KebiasaanKatalog, 'status' | 'deskripsi' | 'usia_min_bulan' | 'usia_max_bulan' | 'sumber'> & { deskripsi?: string; usia_min_bulan?: number; usia_max_bulan?: number };

const BAWAAN: Baris[] = [
  { id: 'kbd-bangun-1',  judul: 'Sapa hangat & kontak mata', nilai: ['Kasih Sayang'],   kategori: 'rutin', template_key: 'bangun',     kapan: null, urutan: 10 },
  { id: 'kbd-sarap-1',   judul: 'Cuci tangan sebelum makan', nilai: ['Kemandirian'],    kategori: 'rutin', template_key: 'sarapan',    kapan: null, urutan: 10 },
  { id: 'kbd-sarap-2',   judul: 'Ucap terima kasih',         nilai: ['Syukur'],         kategori: 'rutin', template_key: 'sarapan',    kapan: null, urutan: 20 },
  { id: 'kbd-mandi-1',   judul: 'Coba pakai baju sendiri',   nilai: ['Kemandirian'],    kategori: 'rutin', template_key: 'mandipagi',  kapan: null, urutan: 10 },
  { id: 'kbd-main-1',    judul: 'Bermain bergiliran',        nilai: ['Berbagi'],        kategori: 'rutin', template_key: 'main',       kapan: null, urutan: 10 },
  { id: 'kbd-main-2',    judul: 'Tunjukkan perasaan teman',  nilai: ['Empati'],         kategori: 'rutin', template_key: 'main',       kapan: null, urutan: 20 },
  { id: 'kbd-msiang-1',  judul: 'Makan sendiri',             nilai: ['Kemandirian'],    kategori: 'rutin', template_key: 'makansiang', kapan: null, urutan: 10 },
  { id: 'kbd-mmalam-1',  judul: 'Bantu siapkan meja',        nilai: ['Tanggung Jawab'], kategori: 'rutin', template_key: 'makanmalam', kapan: null, urutan: 10 },
  { id: 'kbd-beres-1',   judul: 'Rapikan mainan sendiri',    nilai: ['Tanggung Jawab'], kategori: 'rutin', template_key: 'beres',      kapan: null, urutan: 10 },
  { id: 'kbd-tidur-1',   judul: 'Sikat gigi sendiri',        nilai: ['Kemandirian'],    kategori: 'rutin', template_key: 'tidur',      kapan: null, urutan: 10 },
  { id: 'kbd-tidur-2',   judul: 'Cerita & doa',              nilai: ['Kasih Sayang'],   kategori: 'rutin', template_key: 'tidur',      kapan: null, urutan: 20 },
  { id: 'msh-001', judul: 'Peluk & sapa hangat saat bangun', deskripsi: 'Sambut anak dengan hangat begitu ia bangun.', nilai: ['Kasih Sayang'], kategori: 'rutin', template_key: 'bangun', kapan: null, urutan: 20 },
  { id: 'msh-002', judul: 'Tunjukkan perasaan orang lain', deskripsi: '"Lihat, temanmu sedih." — melatih membaca perasaan.', nilai: ['Empati'], kategori: 'situasional', template_key: null, kapan: 'saat bermain dengan teman', urutan: 20 },
  { id: 'msh-003', judul: 'Hargai saat ia bercerita apa adanya', deskripsi: 'Sambut cerita jujurnya dengan tenang.', nilai: ['Kejujuran'], kategori: 'situasional', template_key: null, kapan: 'saat anak bercerita', urutan: 20 },
  { id: 'msh-004', judul: 'Nikmati permainan sederhana bersama', deskripsi: 'Main dengan barang sederhana, tanpa perlu mainan mahal.', nilai: ['Kesederhanaan'], kategori: 'rutin', template_key: 'main', kapan: null, urutan: 30 },
  { id: 'msh-005', judul: 'Ceritakan apa yang sedang kalian lakukan', deskripsi: 'Narasikan aktivitas sehari-hari sebagai percakapan.', nilai: ['Cinta Ilmu'], kategori: 'situasional', template_key: null, kapan: 'saat beraktivitas bersama', urutan: 20 },
  { id: 'sit-1', judul: 'Tetap tenang saat anak rewel',  nilai: ['Sabar'],      kategori: 'situasional', template_key: null, kapan: 'saat rewel',          urutan: 10 },
  { id: 'sit-2', judul: 'Berbagi mainan saat ada teman', nilai: ['Berbagi'],    kategori: 'situasional', template_key: null, kapan: 'saat main dgn teman', urutan: 10 },
  { id: 'sit-3', judul: 'Minta maaf saat berbuat salah', nilai: ['Kejujuran'],  kategori: 'situasional', template_key: null, kapan: 'saat ada masalah',    urutan: 10 },
  { id: 'sit-4', judul: 'Berani coba hal baru',          nilai: ['Keberanian'], kategori: 'situasional', template_key: null, kapan: 'saat ragu',           urutan: 10 },
  // Phase 49 — dari The Montessori Child (kemandirian & rasa ingin tahu). DRAFT, review Fitri.
  { id: 'kbm-001', judul: 'Ayo kita cari tahu bersama', deskripsi: 'Saat anak bertanya, ajak mencari jawabannya bersama: lihat langsung, buka buku, atau tanya orang yang tahu. Kalau kita tidak tahu jawabannya, tidak apa-apa.', nilai: ['Cinta Ilmu'], kategori: 'situasional', template_key: null, kapan: 'saat anak bertanya', urutan: 30 },
  { id: 'kbm-002', judul: 'Tanya "Menurutmu…?" saat membaca', deskripsi: 'Berhenti sejenak dan tanya: "Menurutmu tokoh ini memikirkan apa?" atau "Apa yang terjadi selanjutnya?" Tidak ada jawaban yang salah.', nilai: ['Cinta Ilmu'], kategori: 'rutin', template_key: 'tidur', kapan: null, urutan: 40 },
  { id: 'kbm-003', judul: 'Tanggapi karyanya dengan penasaran', deskripsi: 'Ganti "bagus" dengan "Oooh. Ceritakan, ini apa?" Anak merasa usahanya dilihat dan senang bercerita.', nilai: ['Cinta Ilmu'], kategori: 'situasional', template_key: null, kapan: 'saat anak menunjukkan karyanya', urutan: 30 },
  { id: 'kbm-004', judul: 'Tembok tanya keluarga', deskripsi: 'Tulis pertanyaan anak yang belum terjawab di kertas, tempel di dinding, lalu cari jawabannya bersama di akhir pekan.', nilai: ['Cinta Ilmu'], kategori: 'situasional', template_key: null, kapan: 'sepekan sekali', urutan: 30 },
  { id: 'kbm-005', judul: 'Cerita masa kecil Ayah dan Ibu', deskripsi: 'Ceritakan masa kecil Ayah atau Ibu, atau kisah kakek dan nenek. Anak mengenal asal-usulnya dan belajar bercerita.', nilai: ['Cinta Ilmu', 'Kasih Sayang'], kategori: 'rutin', template_key: 'tidur', kapan: null, urutan: 50 },
  { id: 'kbm-006', judul: 'Tanya dulu: "Mau dibantu?"', deskripsi: 'Saat anak kesulitan, tunggu sejenak. Tawarkan bantuan sekecil mungkin, lalu biarkan ia melanjutkan sendiri.', nilai: ['Kemandirian'], kategori: 'situasional', template_key: null, kapan: 'saat anak kesulitan', urutan: 30 },
  { id: 'kbm-007', judul: 'Tunjukkan pelan, tanpa kata', deskripsi: 'Saat mengajari hal baru, peragakan gerakannya pelan-pelan sambil diam, baru bicara setelahnya. Anak bisa fokus pada tangan kita.', nilai: ['Kemandirian'], kategori: 'situasional', template_key: null, kapan: 'saat mengajari hal baru', urutan: 30 },
  // Phase 49c — "Cara mendorong kemandirian" (hlm. 203–204). DRAFT, review Fitri.
  { id: 'kbm-008', judul: 'Beri waktu anak bermain sendiri', deskripsi: 'Biarkan anak memimpin permainannya. Awalnya kita mengerjakan hal lain di ruangan yang sama, lalu lama-lama bisa ke ruangan sebelah sebentar dan kembali lagi.', nilai: ['Kemandirian'], kategori: 'situasional', template_key: null, kapan: 'saat anak asyik bermain', urutan: 30 },
  { id: 'kbm-009', judul: 'Bantu di awal, lalu biarkan ia melanjutkan', deskripsi: 'Kalau sesuatu terasa sulit, kerjakan bersama dulu. Kali berikutnya, bantu langkah pertamanya saja, lalu biarkan ia melanjutkan sendiri.', nilai: ['Kemandirian'], kategori: 'situasional', template_key: null, kapan: 'saat anak belajar hal yang sulit', urutan: 30 },
  { id: 'kbm-010', judul: 'Cari tahu kenapa anak bilang "tidak bisa"', deskripsi: 'Sebelum mengambil alih, cari tahu apa yang menghalanginya, misalnya baju terlalu sempit atau gantungan terlalu tinggi, lalu singkirkan.', nilai: ['Kemandirian'], kategori: 'situasional', template_key: null, kapan: 'saat anak bilang "tidak bisa"', urutan: 30 },
  { id: 'kbm-011', judul: 'Ajak anak mencari caranya sendiri', deskripsi: 'Beri anak kendali atas hal kecil dengan bertanya, "Menurutmu bagaimana supaya kita sampai tepat waktu?" Dengarkan idenya dulu.', nilai: ['Kemandirian'], kategori: 'situasional', template_key: null, kapan: 'saat menyusun rencana bersama', urutan: 30 },
  { id: 'kbm-012', judul: 'Biarkan ia merasakan akibat yang wajar', deskripsi: 'Kalau pilihannya aman, biarkan anak merasakan akibatnya tanpa kita selamatkan. Misalnya lupa membawa mainan, jadi tidak bisa memainkannya di rumah nenek.', nilai: ['Tanggung Jawab'], kategori: 'situasional', template_key: null, kapan: 'saat anak memilih sendiri', urutan: 30 },  // Phase 54: The Montessori Baby — kebiasaan orang tua yang menanam nilai sejak bayi.
  { id: 'kbb-001', judul: 'Ceritakan dulu sebelum menggendong atau mengganti popok', deskripsi: "Sebut namanya dan katakan apa yang akan dilakukan, misalnya \"Sekarang kita angkat, ya.\" Tunggu sebentar sampai ia menanggapi dengan tatapan atau gerakan, baru mulai.", nilai: ['Hormat pada Sesama'], kategori: 'situasional', template_key: null, kapan: 'saat menggendong atau mengganti popok', urutan: 25 },
  { id: 'kbb-002', judul: 'Ajak ia ikut membantu saat berpakaian dan mandi', deskripsi: "Sebutkan tiap langkah dan beri kesempatan ikut serta, misalnya \"Ulurkan tanganmu.\" Lama-lama ia mengulurkan tangan atau mengangkat kaki sendiri.", nilai: ['Kemandirian'], kategori: 'rutin', template_key: 'mandipagi', kapan: null, urutan: 15 },
  { id: 'kbb-003', judul: 'Amati dulu sebelum menolong', deskripsi: "Saat ia berusaha meraih atau berguling, tunggu dan amati. Bantu bila ia mulai frustrasi, secukupnya saja, misalnya membebaskan tangannya yang tertindih, lalu biarkan ia menyelesaikan sendiri.", nilai: ['Kemandirian'], kategori: 'situasional', template_key: null, kapan: 'saat bayi berusaha melakukan sesuatu', urutan: 25 },
  { id: 'kbb-004', judul: 'Tetap tenang saat ia jatuh', deskripsi: "Tarik napas, pasang wajah tenang, dan tunggu reaksinya. Sering kali ia bangkit dan lanjut bermain. Bila ia menangis, peluk dan sebut perasaannya: \"Kamu kaget, ya.\"", nilai: ['Keberanian'], kategori: 'situasional', template_key: null, kapan: 'saat anak jatuh', urutan: 25 },
  { id: 'kbb-005', judul: 'Biarkan ia asyik tanpa disela', deskripsi: "Saat ia sedang menatap, meraih, atau mencoba sesuatu, tahan dulu pujian dan ajakan bicara. Rayakan dalam hati, atau ceritakan nanti kepada keluarga.", nilai: ['Cinta Ilmu'], kategori: 'situasional', template_key: null, kapan: 'saat bayi asyik bermain', urutan: 25 },
  // Phase 57 — The Montessori Baby bab 7 (keseharian: menyusui, popok, berpakaian, makan). DRAFT, review Psikolog Fitri Effendy.
  { id: 'kbb-006', judul: 'Tatap matanya saat menyusui atau memberi susu', deskripsi: "Simpan dulu ponsel dan matikan layar. Tatap wajahnya dan ajak bicara pelan. Waktu menyusu adalah waktu berdua yang datang beberapa kali sehari.", nilai: ['Kasih Sayang'], kategori: 'situasional', template_key: null, kapan: 'saat menyusui atau memberi susu', urutan: 25 },
  { id: 'kbb-007', judul: 'Sebut bagian tubuhnya dengan nama yang benar saat ganti popok', deskripsi: "Sebut \"penis\", \"vulva\", atau \"bokong\" dengan nada biasa, sama seperti menyebut \"tangan\". Hindari komentar \"ih, bau\" agar ia tidak merasa tubuhnya memalukan.", nilai: ['Hormat pada Sesama'], kategori: 'situasional', template_key: null, kapan: 'saat mengganti popok', urutan: 26 },
  { id: 'kbb-008', judul: 'Tawarkan dua pilihan baju', deskripsi: "Angkat dua baju dan tanya, \"Mau yang merah atau yang biru?\" Perhatikan baju mana yang ia lirik atau raih, lalu pakaikan yang itu.", nilai: ['Kemandirian'], kategori: 'rutin', template_key: 'mandipagi', kapan: null, urutan: 16 },
  { id: 'kbb-009', judul: 'Sediakan lap kecil untuk menyeka tangan dan mulutnya', deskripsi: "Letakkan lap kecil yang lembap di dekat piringnya. Setelah makan, contohkan cara menyeka, lalu biarkan ia mencoba sendiri. Sisanya boleh kita rapikan.", nilai: ['Kemandirian'], kategori: 'situasional', template_key: null, kapan: 'setelah makan', urutan: 26 },
  { id: 'kbb-010', judul: 'Ajak ia ikut mengelap meja setelah makan', deskripsi: "Beri ia lap kecil dan ajak mengelap meja bersama. Hasilnya tidak perlu bersih. Yang penting ia merasa ikut membantu keluarga.", nilai: ['Tanggung Jawab'], kategori: 'situasional', template_key: null, kapan: 'setelah makan', urutan: 26 },
  { id: 'kbb-011', judul: 'Saat ia bosan di luar rumah, ajak melihat sekeliling', deskripsi: "Ganti layar dengan jalan-jalan kecil: lihat orang lewat, kendaraan, atau pohon dari jendela. Bawa juga kantong kecil berisi beberapa benda favoritnya.", nilai: ['Cinta Ilmu'], kategori: 'situasional', template_key: null, kapan: 'saat menunggu di luar rumah', urutan: 26 },
  { id: 'kbb-012', judul: 'Contohkan bertanya sebelum mengambil mainan teman', deskripsi: "Saat ia meraih mainan anak lain, katakan, \"Kita tanya dulu, ya, sudah selesai belum?\" Bila temannya masih bermain: \"Dia masih memakainya. Nanti giliranmu.\"", nilai: ['Hormat pada Sesama'], kategori: 'situasional', template_key: null, kapan: 'saat bermain dengan anak lain', urutan: 26 },
];

/**
 * Kelompok usia kebiasaan bawaan (Phase 43, menunggu persetujuan). Sebelumnya semuanya 0–71.
 * Tidak tercantum = semua usia. Sama persis dengan UPDATE di migrasi 037.
 */
const DARI = (id: string) => SEMUA_ID_KELOMPOK.slice(SEMUA_ID_KELOMPOK.indexOf(id));
const RENTANG = (dari: string, sampai: string) => SEMUA_ID_KELOMPOK.slice(SEMUA_ID_KELOMPOK.indexOf(dari), SEMUA_ID_KELOMPOK.indexOf(sampai) + 1);
export const KELOMPOK_BAWAAN: Record<string, string[]> = {
  'kbd-sarap-1': DARI('b69'),   // cuci tangan sebelum makan — mulai MPASI, dicucikan dulu
  'kbd-sarap-2': DARI('t1218'), // ucap terima kasih — dicontohkan sejak kata pertama
  'kbd-mandi-1': DARI('t1824'), // coba pakai baju sendiri
  'kbd-main-1':  DARI('t1824'), // bermain bergiliran
  'kbd-main-2':  DARI('t1824'), // tunjukkan perasaan teman
  'kbd-msiang-1': DARI('b69'),  // makan sendiri — finger food
  'kbd-mmalam-1': DARI('t1824'),// bantu siapkan meja
  'kbd-beres-1': DARI('t1218'), // rapikan mainan sendiri
  'kbd-tidur-1': DARI('t1824'), // sikat gigi sendiri (orang tua menuntaskan)
  'msh-002': DARI('t1824'),     // tunjukkan perasaan orang lain
  'msh-003': DARI('u23'),       // hargai saat ia bercerita
  'msh-004': DARI('b36'),       // permainan sederhana bersama
  'sit-2': DARI('u34'),         // berbagi mainan (di bawah 3 thn: bergiliran)
  'sit-3': DARI('u23'),         // minta maaf saat berbuat salah (2 thn: dicontohkan)
  'sit-4': DARI('t1218'),       // berani coba hal baru
  'kbm-001': DARI('u23'),       // ayo kita cari tahu bersama
  'kbm-002': DARI('u34'),       // tanya "menurutmu" saat membaca
  'kbm-003': DARI('u23'),       // tanggapi karya dengan penasaran
  'kbm-004': DARI('u34'),       // tembok tanya keluarga
  'kbm-005': DARI('u23'),       // cerita masa kecil ayah dan ibu
  'kbm-006': DARI('t1218'),     // tanya dulu "mau dibantu?"
  'kbm-007': DARI('t1218'),     // tunjukkan pelan, tanpa kata
  'kbm-008': DARI('t1218'),     // beri waktu anak bermain sendiri
  'kbm-009': DARI('t1218'),     // bantu di awal, lalu biarkan ia melanjutkan
  'kbm-010': DARI('t1824'),     // cari tahu kenapa anak bilang "tidak bisa"
  'kbm-011': DARI('u34'),       // ajak anak mencari caranya sendiri
  'kbm-012': DARI('u34'),       // biarkan ia merasakan akibat yang wajar
  'kbb-001': RENTANG('b03', 't1824'), // ceritakan dulu sebelum menggendong
  'kbb-002': RENTANG('b36', 't1824'), // ajak ikut membantu berpakaian & mandi
  'kbb-003': RENTANG('b36', 'b912'),  // amati dulu sebelum menolong (12 bln+: kbm-006/009)
  'kbb-004': RENTANG('b69', 'u23'),   // tetap tenang saat ia jatuh
  'kbb-005': RENTANG('b03', 'b912'),  // biarkan ia asyik (12 bln+: kbm-008)
  'kbb-006': RENTANG('b03', 'b912'),  // tatap matanya saat menyusui
  'kbb-007': RENTANG('b03', 't1824'), // nama bagian tubuh yang benar saat ganti popok
  'kbb-008': RENTANG('b69', 't1824'), // dua pilihan baju (18 bln+ juga kbd-mandi-1)
  'kbb-009': RENTANG('b69', 't1824'), // lap kecil untuk menyeka sendiri
  'kbb-010': RENTANG('b912', 't1218'),// ikut mengelap meja (18 bln+: kb-022)
  'kbb-011': RENTANG('b69', 't1824'), // lihat sekeliling, bukan layar
  'kbb-012': RENTANG('b912', 't1824'),// bertanya sebelum mengambil mainan (3 thn+: sit-2)
};

function bangunSeed(): KebiasaanKatalog[] {
  const out: KebiasaanKatalog[] = BAWAAN.map(b => {
    const kel = KELOMPOK_BAWAAN[b.id] ?? [...SEMUA_ID_KELOMPOK];
    const r = rentangDariKelompok(kel);
    return {
      deskripsi: '', status: 'tayang', sumber: sumberUntuk(b.id), ...b,
      usia_min_bulan: r.min, usia_max_bulan: r.max, kelompok_usia: kel,
    } as KebiasaanKatalog;
  });
  MATERI.forEach((band, i) => {
    const u = BAND_USIA[i];
    band.forEach(m => {
      if (!m.id || !u) return;
      const k = KLASIFIKASI_MATERI[m.id];
      const rutin = typeof k === 'string';
      out.push({
        id: m.id, judul: m.judul, deskripsi: m.deskripsi, nilai: m.nilai as NilaiAkar[],
        usia_min_bulan: u.min, usia_max_bulan: u.max,
        kategori: rutin ? 'rutin' : 'situasional',
        template_key: rutin ? (k as string) : null,
        kapan: rutin ? null : (k as { kapan: string } | undefined)?.kapan ?? 'kapan saja',
        urutan: 100 + Number(m.id.slice(3)),
        sumber: sumberUntuk(m.id),
        status: 'tayang',
      });
    });
  });
  // Momen sehari-hari (apendiks The Montessori Child), usia 3–6 tahun: tiap poin "yang bisa
  // dilakukan" juga menjadi Kebiasaan Baik situasional. Id sama dengan CSV impor admin
  // (admin/impor/kebiasaan_momen_3-6.csv), jadi data server menimpa seed tanpa duplikat.
  let urutanMomen = 300;
  MOMEN_SEHARI_HARI.forEach(m => {
    m.ide.forEach((ide, i) => {
      out.push({
        id: `mom-${m.id.replace(/_/g, '-')}-${i + 1}`, judul: ide.t, deskripsi: '', nilai: [ide.nilai],
        usia_min_bulan: m.usiaMinBulan, usia_max_bulan: m.usiaMaxBulan,
        kategori: 'situasional', template_key: null, kapan: `saat ${m.nama.charAt(0).toLowerCase()}${m.nama.slice(1)}`,
        urutan: urutanMomen++,
        sumber: 'Davies & Uzodike (2024), The Montessori Child — apendiks kegiatan',
        status: 'tayang',
      });
    });
  });
  return out;
}

export const KEBIASAAN_SEED: KebiasaanKatalog[] = bangunSeed();
