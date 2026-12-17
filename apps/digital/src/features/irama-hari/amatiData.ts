// Jurnal — "Amati 5 menit" (Phase 48). Pengamatan terpandu tanpa menilai: pilih satu aspek,
// amati 5 menit, catat seperti kamera, lalu refleksi singkat → Siapkan → Sesuaikan.
// Sumber: Davies & Uzodike (2024), The Montessori Child — "Sebagian yang perlu diamati";
// pertanyaan bayi tambahan dari The Montessori Baby bab 6 (Phase 56).
// Pertanyaan pemandu punya versi per kelompok usia; orang tua hanya melihat versi usia anaknya.
// Copy DRAF, menunggu tinjauan Psikolog Fitri.

export type BandAmati = 'bayi' | 'batita' | 'pra';

export interface AspekAmati {
  id: string;
  label: string;
  /** Bayi boleh lebih dari dua pertanyaan (Phase 56, The Montessori Baby). */
  tanya: Record<BandAmati, string[]>;
}

export function bandAmati(usiaBulan: number | null): BandAmati {
  if (usiaBulan === null) return 'batita';
  if (usiaBulan < 12) return 'bayi';
  if (usiaBulan < 36) return 'batita';
  return 'pra';
}

const DIRI: string[] = ['Bagaimana reaksiku tadi, dalam kata dan gerak-gerik?', 'Apa yang membuatku terpancing?'];

export const ASPEK_AMATI: AspekAmati[] = [
  { id: 'gerak', label: 'Gerak', tanya: {
    bayi: ['Bagaimana ia menggerakkan kepala, tangan, dan kakinya?', 'Apa yang ia coba raih, genggam, atau masukkan ke mulut?', 'Di mana kutinggalkan ia, dan di mana kutemukan? Bagaimana ia berpindah?', 'Tangannya lebih sering terbuka atau mengepal?'],
    batita: ['Bagaimana ia berjalan, memanjat, atau membawa benda?', 'Bagaimana ia memegang sendok, krayon, atau buku?'],
    pra: ['Bagaimana ia berlari, melompat, atau menjaga keseimbangan?', 'Bagaimana ia memegang pensil, gunting, atau benda kecil?'] } },
  { id: 'komunikasi', label: 'Komunikasi', tanya: {
    bayi: ['Bunyi, celoteh, atau tangis apa yang ia keluarkan, dan kapan?', 'Bagaimana ia memberi tanda saat menginginkan sesuatu?', 'Apa yang ia lakukan saat namanya dipanggil?'],
    batita: ['Kata atau isyarat apa yang ia pakai?', 'Bagaimana ia menunjukkan keinginannya bila kata-katanya belum cukup?'],
    pra: ['Bagaimana ia bercerita: kata, kalimat, dan pelafalannya?', 'Bagaimana bahasa tubuhnya saat berbicara?'] } },
  { id: 'sosial', label: 'Sosial', tanya: {
    bayi: ['Bagaimana ia menanggapi wajah dan suara orang di dekatnya?', 'Kapan ia tersenyum, menatap, atau memalingkan wajah?'],
    batita: ['Bagaimana ia bermain di dekat atau bersama anak lain?', 'Apa yang ia lakukan saat ada orang baru?'],
    pra: ['Kapan ia mengajak orang lain bermain, dan bagaimana caranya?', 'Bagaimana ia bergantian atau berbagi?'] } },
  { id: 'mandiri', label: 'Kemandirian', tanya: {
    bayi: ['Apa yang ia coba lakukan sendiri, seperti meraih atau berguling?', 'Bagaimana ia memberi tanda saat butuh bantuan?', 'Saat kesulitan, apakah ia masih berusaha, atau mulai frustrasi?'],
    batita: ['Apa yang ia mau lakukan sendiri ("Aku bisa!")?', 'Bagaimana reaksinya saat ada yang sulit?'],
    pra: ['Apa yang sudah ia lakukan sendiri dari awal sampai selesai?', 'Kapan ia minta tolong, dan bagaimana caranya?'] } },
  { id: 'minat', label: 'Minat & konsentrasi', tanya: {
    bayi: ['Apa yang paling lama ia tatap atau pegang?', 'Apa yang membuatnya beralih?', 'Apakah ia memutuskan dulu apa yang mau diraih, lalu bergerak ke sana?'],
    batita: ['Apa yang ia ulangi berkali-kali?', 'Apa yang membuatnya berhenti? Kadang karena kita menyela.'],
    pra: ['Kegiatan apa yang membuatnya tekun?', 'Apa yang membuatnya berhenti? Kadang karena kita menyela.'] } },
  { id: 'emosi', label: 'Emosi', tanya: {
    bayi: ['Bagaimana ia menunjukkan nyaman atau tidak nyaman?', 'Apa yang membantunya tenang: digendong, suara, atau mengisap jari?'],
    batita: ['Bagaimana ia menunjukkan senang, kecewa, atau marah?', 'Apa yang ia lakukan setelah emosinya mereda?'],
    pra: ['Bagaimana ia menunjukkan senang, sedih, kecewa, atau marah?', 'Bagaimana ia mencari jalan keluar sendiri?'] } },
  { id: 'menantang', label: 'Momen menantang', tanya: {
    bayi: ['Apa yang terjadi sebelum ia rewel: lapar, mengantuk, atau terlalu ramai?', 'Apa yang membantunya tenang?'],
    batita: ['Apa yang membantunya tenang?', 'Adakah pola: kapan dan di mana biasanya terjadi?'],
    pra: ['Apa yang membantunya tenang?', 'Adakah pola: kapan dan di mana biasanya terjadi?'] } },
  { id: 'diri', label: 'Diri sendiri', tanya: { bayi: DIRI, batita: DIRI, pra: DIRI } },
];

export const CONTOH_CATATAN: Record<BandAmati, string> = {
  bayi: 'Mis. menatap mainan gantung lama, lalu menendang-nendang. Berhenti saat lampu dinyalakan.',
  batita: 'Mis. memasukkan bola ke kotak berulang kali, lalu menunjuk dan berkata "bola!".',
  pra: 'Mis. menyusun balok jadi menara. Saat roboh, diam sebentar lalu mulai lagi dari bawah.',
};

export const REFLEKSI_AMATI = (nama: string): string[] => [
  `Hal baru apa yang kupelajari tentang ${nama}?`,
  'Apa yang bisa kusiapkan atau kuubah di rumah?',
  'Hambatan apa yang bisa kusingkirkan?',
];

export const DURASI_AMATI_DETIK = 5 * 60;
