// Kelola › Caregiver — bekerja bersama (Phase 60). DRAF, menunggu tinjauan Psikolog Fitri Effendy.
// Ditulis ulang dari Davies & Uzodike (2021), The Montessori Baby, bab "Bekerja bersama".
// Disimpan di Peta keluarga dengan awalan c_ → sama untuk semua anak.

export const SUMBER_KERJA_BERSAMA = 'Disarikan dari Davies & Uzodike (2021), The Montessori Baby, bab bekerja bersama';

/** Bahan obrolan pengasuhan mingguan (string[]). */
export const KUNCI_BAHAN_OBROLAN = 'c_bahan_obrolan';
export const MAKS_BAHAN_OBROLAN = 12;
/** Centang daftar periksa memilih pengasuh / tempat penitipan (id butir). */
export const KUNCI_CEK_PENGASUH = 'c_cek_pengasuh';

export const COPY_NGOBROL = {
  label: 'Untuk pasangan dan pengasuh',
  judul: 'Ngobrol pengasuhan mingguan',
  pembuka: 'Pilih satu waktu tetap tiap minggu untuk saling mendengarkan dan menata minggu depan, supaya urusan pengasuhan tidak dibahas sepotong-sepotong setiap hari.',
  bahanJudul: 'Bahan obrolan',
  bahanSub: 'Catat di sini kapan saja hal yang ingin dibahas.',
  bahanKosong: 'Belum ada catatan.',
  bahanPlaceholder: 'Tulis hal yang ingin dibahas',
  tambah: 'Tambah',
  hapus: 'Hapus',
  penuh: 'Catatan sudah penuh. Hapus yang sudah dibahas.',
  urutanJudul: 'Urutan obrolan',
  urutan: [
    'Tanyakan kabar: "Bagaimana kabarmu minggu ini? Ada yang bisa kubantu?"',
    'Bahas catatan yang terkumpul satu per satu.',
    'Atur minggu depan: siapa memasak, belanja, dan menjaga anak.',
    'Lihat minggu lalu: apa yang berjalan baik, dan apa yang perlu disesuaikan.',
  ],
  kakekNenek: 'Dengan kakek-nenek atau pengasuh tetap, obrolan serupa sebulan sekali sudah membantu, setidaknya untuk hal yang paling penting.',
  belumSiap: 'Bila salah satu belum siap bicara, katakan: "Aku ingin membahasnya, tapi belum sanggup sekarang. Bisa kita bicara jam delapan nanti?" Lalu tepati waktunya.',
  selesai: 'Sudah dibahas, kosongkan catatan',
};

export interface ButirCek { id: string; teks: string }

export const COPY_PILIH_PENGASUH = {
  judul: 'Memilih pengasuh atau tempat penitipan',
  sub: 'Daftar periksa untuk dibawa saat berkunjung.',
  buka: 'Buka',
  tutup: 'Tutup',
  cekJudul: 'Yang bisa diperhatikan',
  tercentang: (n: number, total: number) => `${n} dari ${total} sudah terlihat`,
  bedaJudul: 'Kalau caranya berbeda dengan di rumah',
  bedaIsi: [
    'Yang paling penting: tempat yang membuatmu nyaman meninggalkan anak. Bayi ikut merasakan bila kita percaya pada pengasuhnya.',
    'Lihat juga kelebihannya, misalnya pengasuh yang hangat dan senang tertawa, ruang luar, atau makanan hangat.',
    'Setelah hubungan terjalin, ajak berbagi bacaan atau cerita tentang cara yang kalian pakai di rumah.',
    'Bila tetap tidak nyaman, tidak apa-apa mencari tempat lain, atau bergantian menjaga anak dengan keluarga lain.',
  ],
};

/** Daftar periksa. Tempat tidur mengikuti pedoman tidur aman AAP, bukan anjuran kasur lantai di buku. */
export const CEK_PENGASUH: ButirCek[] = [
  { id: 'gendong', teks: 'Pengasuh menggendong dan menatap bayi saat memberi susu, bukan menyandarkan botol atau sambil memegang ponsel.' },
  { id: 'tetap', teks: 'Pengasuhnya tetap dan jarang berganti. Ini terutama penting di usia 8–24 bulan.' },
  { id: 'rasio', teks: 'Satu orang dewasa menjaga paling banyak sekitar tiga bayi.' },
  { id: 'bicara', teks: 'Pengasuh banyak mengajak bicara, tangannya lembut, dan memberi tahu sebelum mengangkat bayi.' },
  { id: 'tangis', teks: 'Pengasuh tetap tenang saat bayi menangis dan segera menanggapinya.' },
  { id: 'tenang', teks: 'Suasananya tenang dan tertata, tanpa TV menyala.' },
  { id: 'mainan', teks: 'Ada mainan sederhana yang sesuai usia untuk dijelajahi.' },
  { id: 'tidur', teks: 'Bayi tidur telentang di alas datar dan keras, tanpa bantal, selimut tebal, atau boneka.' },
  { id: 'makan', teks: 'Bayi yang sudah makan boleh mencoba makan sendiri, dan makanannya bergizi.' },
  { id: 'orangtua', teks: 'Pengasuh mau mendengarkan orang tua dan menceritakan hari anak.' },
];

export const COPY_SENDIRI = {
  judul: 'Mengasuh sendiri atau berjauhan',
  isi: [
    'Setiap bentuk keluarga cukup untuk anak.',
    'Hadirkan orang dewasa lain yang bisa ia teladani, misalnya kakek, paman, atau tetangga.',
    'Jaga anak tetap dekat dengan orang tua yang jauh lewat video call, cerita, dan foto.',
    'Bicarakan orang tua yang lain dengan baik di depan anak. Bahas kesulitan saat anak tidak ada.',
  ],
};
