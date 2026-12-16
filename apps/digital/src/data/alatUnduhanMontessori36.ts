// Alat Edukasi dan Unduhan Ajak Main dari apendiks kegiatan The Montessori Child
// (Simone Davies & Junnifa Uzodike), edisi Indonesia, hlm. 346–415, untuk usia 3–6 tahun.
// Semua teks DRAFT — menunggu tinjauan Psikolog Fitri.
//
// Id 1001+ dipisah dari kartu lama agar skrip konversi xlsx (pnpm rekah:konversi) hanya
// menghitung kartu lama. Tag nilai ada di TAG_NILAI_ALAT_UNDUHAN_MC (akhir file).
// Harga beli adalah estimasi kasar dan perlu dicek; alat buatan sendiri ditulis apa adanya.
// fileUrl unduhan masih '#todo', sama seperti unduhan lama: file cetaknya belum dibuat.

import type { DomainKey, EduTool, Downloadable, DownloadKategori } from './learningStrategies';
import type { NilaiAkar } from '../features/akar-keluarga/content';

const MC = 'Davies & Uzodike (2024), The Montessori Child — Apendiks Kegiatan';
const CATATAN = 'DRAFT dari apendiks The Montessori Child — menunggu tinjauan Psikolog Fitri Effendy.';
const BUAT_SENDIRI = 'Buat sendiri dari barang di rumah';

interface AlatMC {
  id: number; nama: string; domain: DomainKey; hargaEstimasi: string;
  minBulan: number; maxBulan: number; ageLabel: string;
  deskripsi: string; sci: string; sumber?: string; keunggulan: string[];
  nilai: NilaiAkar[];
}

const ALAT: AlatMC[] = [
  {
    id: 1001, nama: 'Papan Gerendel (Busy Board)', domain: 'mh', hargaEstimasi: `${BUAT_SENDIRI} (papan, gerendel, engsel bekas)`,
    minBulan: 36, maxBulan: 60, ageLabel: '3-5 tahun',
    deskripsi: 'Papan berisi gerendel, kait, engsel, saklar, dan kunci putar yang bisa dibuka-tutup berulang kali.',
    sci: 'Tiap pengunci menuntut gerakan tangan yang berbeda, sehingga melatih ketangkasan jari, memutar pergelangan, dan ketekunan.',
    sumber: `${MC}; Case-Smith, Fine Motor Development`,
    keunggulan: ['Satu papan melatih banyak gerakan tangan', 'Bisa dibuat dari barang bekas', 'Anak bisa bermain sendiri dengan tenang', 'Mudah ditambah pengunci baru'],
    nilai: ['Sabar'],
  },
  {
    id: 1002, nama: 'Bingkai Pakaian', domain: 'mnd', hargaEstimasi: `${BUAT_SENDIRI} (baju bekas dan bingkai kayu atau karton)`,
    minBulan: 36, maxBulan: 72, ageLabel: '3-6 tahun',
    deskripsi: 'Bingkai berisi kain dengan satu jenis pengencang: kancing, ritsleting, jepret, gesper, atau tali sepatu.',
    sci: 'Berlatih satu pengencang dalam satu waktu membuat anak lebih cepat mahir dan siap berpakaian sendiri.',
    sumber: `${MC}; Montessori Prepared Environment`,
    keunggulan: ['Fokus pada satu keterampilan berpakaian', 'Bisa dari baju bekas', 'Latihan tanpa terburu-buru saat pagi', 'Menumbuhkan kemandirian berpakaian'],
    nilai: ['Kemandirian'],
  },
  {
    id: 1003, nama: 'Keranjang Buka-Tutup Wadah', domain: 'mh', hargaEstimasi: `${BUAT_SENDIRI} (6–8 wadah bekas)`,
    minBulan: 36, maxBulan: 60, ageLabel: '3-5 tahun',
    deskripsi: 'Keranjang berisi botol ulir, dompet jepit, kantong serut, kotak berengsel, dan stoples kecil untuk dibuka dan ditutup.',
    sci: 'Ragam cara membuka wadah melatih ketangkasan, kekuatan jari, dan pemecahan masalah sederhana.',
    sumber: `${MC}; Case-Smith, Fine Motor Development`,
    keunggulan: ['Hampir tanpa biaya', 'Isi bisa diganti agar tetap menarik', 'Bisa diberi kejutan kecil di dalam wadah', 'Melatih ketekunan'],
    nilai: ['Sabar'],
  },
  {
    id: 1004, nama: 'Kotak Gembok dan Anak Kunci', domain: 'mh', hargaEstimasi: 'Rp 30.000-60.000 (2–4 gembok kecil), estimasi',
    minBulan: 36, maxBulan: 60, ageLabel: '3-5 tahun',
    deskripsi: 'Beberapa gembok kecil dengan kunci masing-masing, bisa dipasang di kotak berisi kejutan.',
    sci: 'Memasukkan dan memutar kunci melatih menjepit dan memutar pergelangan; mencocokkan kunci melatih logika coba-dan-periksa.',
    keunggulan: ['Melatih koordinasi mata-tangan', 'Mencocokkan pasangan kunci', 'Tantangan bisa ditambah bertahap', 'Bahan mudah didapat'],
    nilai: ['Sabar'],
  },
  {
    id: 1005, nama: 'Nampan Menuang dan Menyendok', domain: 'mnd', hargaEstimasi: `${BUAT_SENDIRI} (nampan, teko kecil, mangkuk, sendok)`,
    minBulan: 36, maxBulan: 60, ageLabel: '3-5 tahun',
    deskripsi: 'Nampan dengan dua wadah kecil, sendok, corong, dan lap untuk latihan menuang dan memindahkan isi.',
    sci: 'Urutan dari benda kering ke air memberi anak kesempatan berhasil dulu, lalu menantang kendali tangan yang lebih halus.',
    sumber: `${MC}; Montessori Prepared Environment`,
    keunggulan: ['Persiapan menuang minum sendiri', 'Isi bisa diganti: kacang, pasir, air', 'Nampan membatasi area tumpahan', 'Melatih konsentrasi'],
    nilai: ['Kemandirian', 'Sabar'],
  },
  {
    id: 1006, nama: 'Huruf Raba Kertas Amplas', domain: 'bhs', hargaEstimasi: `${BUAT_SENDIRI} (kertas amplas dan karton)`,
    minBulan: 36, maxBulan: 72, ageLabel: '3-6 tahun',
    deskripsi: 'Huruf kecil dari kertas amplas yang ditempel di karton untuk dirunut dengan jari sambil menyebut bunyinya.',
    sci: 'Merasakan bentuk huruf sambil mendengar bunyinya menggabungkan sentuhan, gerak, dan suara sehingga lebih mudah diingat.',
    sumber: `${MC}; Montessori Prepared Environment`,
    keunggulan: ['Mengenal bunyi huruf lewat sentuhan', 'Persiapan arah menulis', 'Cocok juga untuk anak dengan hambatan penglihatan', 'Murah dan awet'],
    nilai: ['Cinta Ilmu'],
  },
  {
    id: 1007, nama: 'Nampan Pasir untuk Menulis', domain: 'mh', hargaEstimasi: `${BUAT_SENDIRI} (nampan dan pasir atau garam)`,
    minBulan: 36, maxBulan: 72, ageLabel: '3-6 tahun',
    deskripsi: 'Nampan berisi lapisan tipis pasir atau garam untuk menulis huruf, angka, dan bentuk dengan jari.',
    sci: 'Menulis di pasir memberi umpan balik sentuhan dan mudah dihapus, sehingga anak berani mencoba berulang kali sebelum memegang pensil.',
    keunggulan: ['Mudah dihapus, tanpa kertas', 'Berani mencoba berulang kali', 'Menenangkan bagi banyak anak', 'Bisa untuk huruf dan angka'],
    nilai: ['Keberanian'],
  },
  {
    id: 1008, nama: 'Abjad Lepas (Huruf Magnet)', domain: 'bhs', hargaEstimasi: 'Rp 40.000-90.000, estimasi',
    minBulan: 48, maxBulan: 72, ageLabel: '4-6 tahun',
    deskripsi: 'Set huruf kecil lepas, dari magnet atau kartu, untuk menyusun kata dari bunyi.',
    sci: 'Bagi banyak anak, menyusun kata dari bunyi lebih mudah daripada membaca; menulis sering datang sebelum membaca.',
    sumber: `${MC}; Montessori Prepared Environment`,
    keunggulan: ['Menyusun kata sebelum bisa menulis tangan', 'Bisa ditempel di kulkas', 'Huruf vokal dan konsonan bisa dibedakan warna', 'Dipakai sampai usia sekolah'],
    nilai: ['Cinta Ilmu'],
  },
  {
    id: 1009, nama: 'Toples Bunyi Berpasangan', domain: 'sen', hargaEstimasi: `${BUAT_SENDIRI} (6 wadah tidak tembus pandang)`,
    minBulan: 36, maxBulan: 60, ageLabel: '3-5 tahun',
    deskripsi: 'Pasangan wadah bertutup rapat berisi garam, beras, atau kacang untuk dikocok dan dicocokkan bunyinya.',
    sci: 'Membedakan bunyi yang mirip mempertajam pendengaran, yang juga dipakai untuk mendengar bunyi huruf.',
    keunggulan: ['Melatih pendengaran halus', 'Bisa diurutkan dari pelan ke keras', 'Dibuat dari wadah bekas', 'Permainan tenang'],
    nilai: ['Sabar'],
  },
  {
    id: 1010, nama: 'Kantung Misteri', domain: 'sen', hargaEstimasi: `${BUAT_SENDIRI} (kantung kain dan benda rumah)`,
    minBulan: 36, maxBulan: 72, ageLabel: '3-6 tahun',
    deskripsi: 'Kantung kain berisi benda dengan bentuk dan tekstur berbeda untuk ditebak hanya dengan meraba.',
    sci: 'Mengenali benda dari raba saja melatih indra peraba dan membentuk gambaran benda di pikiran.',
    keunggulan: ['Isi bisa diganti sesuai tema', 'Melatih kosakata sifat benda', 'Bisa dimainkan bergantian', 'Tanpa biaya'],
    nilai: ['Cinta Ilmu'],
  },
  {
    id: 1011, nama: 'Tangram dan Ubin Magnet', domain: 'kog', hargaEstimasi: 'Tangram buat sendiri dari karton; ubin magnet Rp 150.000-400.000, estimasi',
    minBulan: 48, maxBulan: 72, ageLabel: '4-6 tahun',
    deskripsi: 'Keping tangram untuk menyusun gambar, dan ubin magnet untuk membangun bentuk datar dan bangun ruang.',
    sci: 'Menyusun dan membangun bentuk melatih penalaran ruang yang berkaitan dengan kemampuan matematika dan sains.',
    sumber: `${MC}; Verdine et al., Block Play & STEM`,
    keunggulan: ['Mengenal nama bentuk dan bangun ruang', 'Tangram bisa dibuat sendiri', 'Ubin magnet dipakai bertahun-tahun', 'Bisa dimainkan bersama saudara'],
    nilai: ['Sabar', 'Cinta Ilmu'],
  },
  {
    id: 1012, nama: 'Jam Analog dari Piring Kertas', domain: 'kog', hargaEstimasi: `${BUAT_SENDIRI} (piring kertas dan paku keling kertas)`,
    minBulan: 60, maxBulan: 72, ageLabel: '5-6 tahun',
    deskripsi: 'Jam dengan jarum yang bisa diputar untuk mengenal jam tepat dan setengah, dipasangkan dengan kegiatan harian.',
    sci: 'Waktu adalah konsep abstrak; jam yang bisa diputar sendiri membuatnya lebih bisa dipahami.',
    keunggulan: ['Jarum bisa diputar sendiri', 'Dipadukan dengan jadwal harian', 'Dibuat bersama anak', 'Persiapan membaca jam sungguhan'],
    nilai: ['Tanggung Jawab'],
  },
  {
    id: 1013, nama: 'Alat Tenun Kardus', domain: 'mh', hargaEstimasi: `${BUAT_SENDIRI} (kardus dan benang wol)`,
    minBulan: 48, maxBulan: 72, ageLabel: '4-6 tahun',
    deskripsi: 'Kardus bertakik yang dililit benang lungsin, untuk menenun benang atau pita kain atas-bawah.',
    sci: 'Pola atas-bawah dalam menenun melatih urutan, pola, dan koordinasi dua tangan.',
    keunggulan: ['Hasil karya nyata seperti tatakan', 'Melatih pola dan urutan', 'Murah dan mudah dibuat', 'Kegiatan tenang yang panjang'],
    nilai: ['Sabar', 'Kesederhanaan'],
  },
  {
    id: 1014, nama: 'Permainan Papan Kerja Sama', domain: 'sos', hargaEstimasi: 'Rp 200.000-450.000 (impor), atau buat sendiri; estimasi',
    minBulan: 36, maxBulan: 72, ageLabel: '3-6 tahun',
    deskripsi: 'Permainan papan di mana semua pemain menang atau kalah bersama, seperti Orchard, Max, atau A Walk in the Woods.',
    sci: 'Permainan kerja sama melatih bergiliran dan mengikuti aturan tanpa tekanan kalah sendirian.',
    sumber: `${MC}; CASEL, Social-Emotional Learning`,
    keunggulan: ['Semua pemain bekerja sama', 'Melatih bergiliran dan aturan', 'Cocok untuk keluarga dengan beberapa anak', 'Pengantar permainan papan'],
    nilai: ['Hormat pada Sesama', 'Sabar'],
  },
  {
    id: 1015, nama: 'Alat Dapur Ukuran Anak', domain: 'mnd', hargaEstimasi: 'Rp 50.000-150.000 untuk set dasar, estimasi',
    minBulan: 36, maxBulan: 72, ageLabel: '3-6 tahun',
    deskripsi: 'Pisau mentega, pengupas sayur, corong, cangkir dan sendok takar, parutan kecil, serta sapu dan pengki kecil.',
    sci: 'Alat sungguhan yang ukurannya pas membuat anak bisa ikut bekerja di dapur dan menumbuhkan kepercayaan diri.',
    sumber: `${MC}; Montessori Prepared Environment`,
    keunggulan: ['Anak bisa ikut menyiapkan makanan', 'Ukuran pas untuk tangan kecil', 'Dipakai bertahun-tahun', 'Mendukung kemandirian di dapur'],
    nilai: ['Kemandirian'],
  },
  {
    id: 1016, nama: 'Perkakas Bertukang Anak', domain: 'mh', hargaEstimasi: 'Rp 80.000-200.000, estimasi',
    minBulan: 60, maxBulan: 72, ageLabel: '5-6 tahun',
    deskripsi: 'Palu kecil, paku berkepala besar, obeng, amplas, dan balok kayu lunak untuk bertukang dengan pendampingan.',
    sci: 'Memakai alat sungguhan dengan pendampingan menumbuhkan kepercayaan diri dan melatih kekuatan serta ketepatan.',
    keunggulan: ['Alat sungguhan berukuran anak', 'Melatih koordinasi dan kekuatan', 'Menumbuhkan rasa mampu', 'Selalu dipakai dengan pendampingan orang dewasa'],
    nilai: ['Keberanian', 'Tanggung Jawab'],
  },
];

interface UnduhanMC {
  id: number; nama: string; domain: DomainKey; kategori: DownloadKategori;
  minBulan: number; maxBulan: number;
  deskripsi: string; sci: string; sumber?: string; caraPakai: string; halaman: string;
  nilai: NilaiAkar[];
}

const UNDUHAN: UnduhanMC[] = [
  {
    id: 1001, nama: 'Resep Bergambar: Kudapan Sederhana', domain: 'mnd', kategori: 'Flashcard', minBulan: 36, maxBulan: 72,
    deskripsi: 'Kartu resep bergambar untuk kudapan tanpa kompor, seperti roti oles pisang, salad buah, dan roti isi; satu gambar untuk satu langkah.',
    sci: 'Resep bergambar membuat anak yang belum membaca bisa mengikuti urutan sendiri, sekaligus jembatan ke membaca kata.',
    caraPakai: 'Cetak, laminasi, dan simpan di dapur. Anak membaca gambar dan mengerjakan langkah demi langkah dengan pendampingan.',
    halaman: '6 halaman', nilai: ['Kemandirian'],
  },
  {
    id: 1002, nama: 'Kartu Gerakan', domain: 'mk', kategori: 'Flashcard', minBulan: 36, maxBulan: 72,
    deskripsi: '24 kartu bergambar gerakan: lompat, jongkok, berdiri satu kaki, gerak hewan, dan lainnya.',
    sci: 'Menerjemahkan gambar menjadi gerak melatih anak mengamati, merencanakan gerak, dan mengenal posisi tubuh dalam ruang.',
    caraPakai: 'Cetak dan potong. Kocok kartu, anak mengambil satu dan memeragakannya. Gabungkan dua kartu untuk tantangan.',
    halaman: '6 halaman', nilai: ['Keberanian'],
  },
  {
    id: 1003, nama: 'Kartu Perintah Kata Kerja', domain: 'bhs', kategori: 'Flashcard', minBulan: 54, maxBulan: 72,
    deskripsi: 'Kartu kata kerja pendek seperti lompat, duduk, tepuk, dan putar, untuk dibaca lalu diperagakan anak.',
    sci: 'Membaca kata yang langsung diperagakan memberi arti pada tulisan dan membuat latihan membaca terasa seperti permainan.',
    sumber: `${MC}; Montessori Prepared Environment`,
    caraPakai: 'Mulai dengan 4–5 kartu. Anak membaca kartu dalam hati, lalu memeragakannya; orang tua menebak katanya.',
    halaman: '4 halaman', nilai: ['Cinta Ilmu'],
  },
  {
    id: 1004, nama: 'Kartu Huruf Tok-Tok-Tok', domain: 'bhs', kategori: 'Flashcard', minBulan: 42, maxBulan: 72,
    deskripsi: 'Kartu huruf kecil dengan gambar petunjuk di baliknya untuk permainan bunyi tok-tok-tok.',
    sci: 'Mengenal huruf lewat bunyinya, bukan namanya, membuat anak lebih mudah menggabungkan bunyi menjadi kata.',
    caraPakai: 'Taruh 3–4 kartu terbalik. Ketuk kartu, buka, sebut bunyinya, lalu cari kata yang diawali bunyi itu.',
    halaman: '7 halaman', nilai: ['Cinta Ilmu'],
  },
  {
    id: 1005, nama: 'Buklet Abjad Kosong', domain: 'bhs', kategori: 'Worksheet', minBulan: 42, maxBulan: 72,
    deskripsi: 'Buklet dengan satu huruf di tiap halaman untuk diisi gambar, stempel, atau guntingan benda yang diawali huruf itu.',
    sci: 'Membuat buku sendiri memberi anak rasa memiliki atas belajarnya dan menghubungkan huruf dengan benda yang ia kenal.',
    caraPakai: 'Cetak bolak-balik dan lipat jadi buklet. Isi satu halaman per hari bersama anak.',
    halaman: '14 halaman', nilai: ['Cinta Ilmu'],
  },
  {
    id: 1006, nama: 'Label Benda di Rumah', domain: 'bhs', kategori: 'Flashcard', minBulan: 54, maxBulan: 72,
    deskripsi: 'Label kata berhuruf kecil yang jelas untuk benda di rumah, seperti pintu, kursi, cangkir, dan wastafel, dengan versi bergambar.',
    sci: 'Kata yang ditempel di benda nyata memberi anak latihan membaca berulang dalam konteks yang ia kenal.',
    caraPakai: 'Cetak, potong, dan tempel 5–6 label dulu. Sesekali lepas semua label dan minta anak menempelkannya kembali.',
    halaman: '5 halaman', nilai: ['Cinta Ilmu'],
  },
  {
    id: 1007, nama: 'Kartu Angka 0–10', domain: 'kog', kategori: 'Flashcard', minBulan: 42, maxBulan: 72,
    deskripsi: 'Kartu angka besar 0–10 untuk diurutkan dan dipasangkan dengan benda nyata.',
    sci: 'Memasangkan lambang angka dengan jumlah benda menghubungkan angka abstrak dengan jumlah nyata.',
    caraPakai: 'Anak menyusun kartu berurutan, lalu menaruh kancing atau batu sejumlah angkanya di dekat tiap kartu.',
    halaman: '3 halaman', nilai: ['Cinta Ilmu'],
  },
  {
    id: 1008, nama: 'Rol Angka dan Kalender Anak', domain: 'kog', kategori: 'Worksheet', minBulan: 54, maxBulan: 72,
    deskripsi: 'Lembar rol angka untuk ditulis dan disambung sampai 100, serta kalender bulanan untuk mencoret tanggal dan menggambar cuaca.',
    sci: 'Melihat angka tersusun panjang membantu anak menemukan pola puluhan; kalender membuat waktu terlihat.',
    caraPakai: 'Sambung lembar rol angka dengan selotip, tulis beberapa angka per hari. Tempel kalender di ketinggian mata anak.',
    halaman: '6 halaman', nilai: ['Sabar'],
  },
  {
    id: 1009, nama: 'Kartu Lini Masa Harian', domain: 'fe', kategori: 'Flashcard', minBulan: 36, maxBulan: 72,
    deskripsi: 'Kartu bergambar kegiatan harian, seperti bangun, sarapan, main, dan tidur siang, untuk disusun menjadi jadwal visual.',
    sci: 'Jadwal visual membantu anak memahami urutan hari, mengurangi kecemasan saat pergantian kegiatan, dan melatih merencanakan.',
    sumber: `${MC}; Center on the Developing Child, Executive Function & Self-Regulation`,
    caraPakai: 'Pilih kartu yang sesuai rutinitas keluarga dan susun di dinding. Anak membalik kartu setiap kegiatan selesai.',
    halaman: '5 halaman', nilai: ['Tanggung Jawab'],
  },
  {
    id: 1010, nama: 'Kartu Nama Meja Makan', domain: 'sos', kategori: 'Worksheet', minBulan: 42, maxBulan: 72,
    deskripsi: 'Kartu lipat kosong untuk ditulis atau dihias anak dengan nama tiap anggota keluarga.',
    sci: 'Menulis untuk orang lain memberi alasan nyata untuk menulis dan menumbuhkan rasa ikut menyambut keluarga.',
    caraPakai: 'Cetak, potong, dan lipat. Anak menulis atau mendikte nama, menghias, lalu menata kartu di meja sebelum makan.',
    halaman: '2 halaman', nilai: ['Kasih Sayang'],
  },
  {
    id: 1011, nama: 'Lembar Berburu Harta Karun', domain: 'kog', kategori: 'Checklist', minBulan: 36, maxBulan: 72,
    deskripsi: 'Lembar centang bergambar untuk berburu benda menurut warna, bentuk, tekstur, atau bunyi di rumah dan taman.',
    sci: 'Berburu dengan satu ciri melatih anak memperhatikan sifat benda dan mengelompokkan.',
    caraPakai: 'Pilih satu lembar sesuai tema hari itu. Anak mencentang atau menggambar benda yang ditemukan.',
    halaman: '4 halaman', nilai: ['Cinta Ilmu'],
  },
  {
    id: 1012, nama: 'Stensil Bentuk untuk Dirunut', domain: 'mh', kategori: 'Worksheet', minBulan: 36, maxBulan: 60,
    deskripsi: 'Bentuk sederhana untuk dicetak di karton, digunting menjadi stensil, lalu dirunut dan diwarnai.',
    sci: 'Merunut melatih tangan mengikuti garis dan mengenal bentuk lewat gerak, persiapan sebelum menulis.',
    caraPakai: 'Cetak di karton tebal, orang dewasa menggunting stensilnya. Anak merunut dengan pensil warna, lalu menggunting hasilnya bila mau.',
    halaman: '4 halaman', nilai: ['Sabar'],
  },
  {
    id: 1013, nama: 'Daftar Bawaan Bergambar', domain: 'mnd', kategori: 'Checklist', minBulan: 48, maxBulan: 72,
    deskripsi: 'Daftar centang bergambar untuk menyiapkan tas sekolah, tas bepergian, atau baju untuk besok.',
    sci: 'Merencanakan apa yang dibutuhkan melatih mengingat, merencanakan, dan memeriksa.',
    sumber: `${MC}; Center on the Developing Child, Executive Function & Self-Regulation`,
    caraPakai: 'Laminasi dan tempel di dekat pintu. Anak mencentang dengan spidol yang bisa dihapus setiap menyiapkan barang.',
    halaman: '3 halaman', nilai: ['Kemandirian', 'Tanggung Jawab'],
  },
  {
    id: 1014, nama: 'Kartu Urutan Merawat Diri', domain: 'mnd', kategori: 'Flashcard', minBulan: 36, maxBulan: 72,
    deskripsi: 'Kartu urutan bergambar untuk mencuci tangan, menyikat gigi, membuang ingus, dan berpakaian.',
    sci: 'Anak ingin diperagakan lalu dibantu sampai bisa merawat diri sendiri; kartu urutan menjadi pengingat saat orang tua tidak di sampingnya.',
    caraPakai: 'Tempel kartu cuci tangan di wastafel dan kartu sikat gigi di kamar mandi, setinggi mata anak.',
    halaman: '5 halaman', nilai: ['Kemandirian'],
  },
];

export const ALAT_EDUKASI_MONTESSORI_36: EduTool[] = ALAT.map(a => ({
  id: a.id,
  icon: '',
  nama: a.nama,
  domain: a.domain,
  hargaEstimasi: a.hargaEstimasi,
  minBulan: a.minBulan,
  maxBulan: a.maxBulan,
  ageLabel: a.ageLabel,
  deskripsi: a.deskripsi,
  sci: a.sci,
  sumber: a.sumber ?? MC,
  keunggulan: a.keunggulan,
  affiliateUrl: '#todo',
  statusLink: 'KOSONG',
  catatanReviewer: CATATAN,
}));

export const UNDUHAN_MONTESSORI_36: Downloadable[] = UNDUHAN.map(u => ({
  id: u.id,
  icon: '',
  nama: u.nama,
  domain: u.domain,
  pemilik: 'anak',
  kategori: u.kategori,
  minBulan: u.minBulan,
  maxBulan: u.maxBulan,
  deskripsi: u.deskripsi,
  sci: u.sci,
  sumber: u.sumber ?? MC,
  caraPakai: u.caraPakai,
  halaman: u.halaman,
  jumlahUnduhan: 0,
  fileUrl: '#todo',
  catatanReviewer: CATATAN,
}));

/** Tag nilai Akar Keluarga untuk alat edukasi dan unduhan di atas (DRAFT, menunggu tinjauan Fitri). */
export const TAG_NILAI_ALAT_UNDUHAN_MC: Record<string, { nilai?: NilaiAkar[]; tanpaTemaNilai?: true }> = {
  ...Object.fromEntries(ALAT.map(a => [`alatEdukasi:${a.id}`, { nilai: a.nilai }])),
  ...Object.fromEntries(UNDUHAN.map(u => [`unduhan:${u.id}`, { nilai: u.nilai }])),
};
