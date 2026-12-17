// Kelola › Caregiver — merawat diri orang tua (Phase 59). DRAF, menunggu tinjauan Psikolog Fitri Effendy.
// Ditulis ulang dari Davies & Uzodike (2021), The Montessori Baby, bab 8 "Persiapan orang dewasa".
// Ide yang tidak cocok sengaja tidak diambil (minum anggur, musik 432/528 Hz, kiropraktik).

export const SUMBER_RAWAT_DIRI = 'Disarikan dari Davies & Uzodike (2021), The Montessori Baby, bab persiapan orang dewasa';

export type JawabCek = 'sudah' | 'belum';

export interface CekDiri { id: string; tanya: string; saran: string }

/** Cek diri sebentar: kebutuhan dasar orang tua hari ini. Tanpa skor. */
export const CEK_DIRI: CekDiri[] = [
  { id: 'minum', tanya: 'Sudah minum?', saran: 'Ambil segelas air sekarang, dan letakkan satu botol di tempat kamu biasa menyusui atau menemani anak.' },
  { id: 'makan', tanya: 'Sudah makan?', saran: 'Makan sesuatu yang sederhana dulu. Simpan camilan sehat yang mudah dijangkau untuk hari-hari sibuk.' },
  { id: 'istirahat', tanya: 'Sudah istirahat?', saran: 'Saat anak tidur berikutnya, pakai sebagian waktunya untuk berbaring, bukan untuk pekerjaan rumah.' },
  { id: 'ditemani', tanya: 'Ada yang bisa menggantikan sebentar?', saran: 'Minta tolong satu orang hari ini, walau hanya untuk 15 menit. Meminta bantuan itu wajar.' },
];

export interface IdeTenang { id: string; judul: string; ket: string }

/** Ide untuk tetap tenang, dipilih dari 49 ide di buku. Bisa dimasukkan ke planner. */
export const IDE_TENANG: IdeTenang[] = [
  { id: 'it-pagi', judul: 'Waktu sendiri sebelum anak bangun', ket: 'Bangun sedikit lebih awal untuk minum teh atau kopi dengan tenang.' },
  { id: 'it-malam', judul: 'Ritual kecil di malam hari', ket: 'Mandi air hangat, membaca, atau duduk diam sejenak setelah anak tidur.' },
  { id: 'it-alam', judul: 'Keluar ke alam', ket: 'Jalan kaki di sekitar rumah atau ke taman, boleh sambil menggendong anak.' },
  { id: 'it-gerak', judul: 'Gerakkan badan', ket: 'Peregangan, senam ringan, atau menari bersama anak.' },
  { id: 'it-teman', judul: 'Bertemu teman', ket: 'Bertemu atau menelepon teman, dengan atau tanpa anak.' },
  { id: 'it-gantian', judul: 'Bergantian menjaga anak', ket: 'Bergantian dengan pasangan, keluarga, atau teman agar masing-masing dapat waktu sendiri.' },
  { id: 'it-satu-hal', judul: 'Tulis satu hal yang ingin diingat hari ini', ket: 'Satu kalimat saja di Jurnal sudah cukup.' },
  { id: 'it-syukur', judul: 'Sebut satu hal yang disyukuri', ket: 'Sebelum tidur, ingat satu hal baik yang terjadi hari ini.' },
  { id: 'it-hitung', judul: 'Hitung mundur sebelum merespons', ket: 'Saat mulai terpancing, hitung mundur dari lima dalam hati untuk memberi jeda.' },
  { id: 'it-sudut', judul: 'Lihat dari sudut pandang anak', ket: '"Ia baru satu tahun, mungkin lapar atau lelah." Kalimat ini membantu kita lebih sabar.' },
  { id: 'it-jadwal', judul: 'Kurangi jadwal yang terlalu padat', ket: 'Beri waktu yang cukup untuk tiap kegiatan, dan tunda yang bisa ditunda.' },
  { id: 'it-tolak', judul: 'Berani menolak', ket: 'Katakan "tidak" pada hal yang tidak penting atau tidak membuatmu bersemangat.' },
  { id: 'it-tidur', judul: 'Tidur lebih awal', ket: 'Sesekali tidur bersamaan dengan anak, atau ikut tidur siang.' },
  { id: 'it-rumah', judul: 'Tata rumah agar pekerjaan lebih ringan', ket: 'Tiap barang punya tempat, sehingga merapikan jadi lebih cepat.' },
  { id: 'it-musik', judul: 'Dengarkan musik yang kamu suka', ket: 'Putar musik sambil memasak atau membereskan rumah.' },
  { id: 'it-maaf', judul: 'Maafkan diri saat keliru', ket: 'Akui, perbaiki, lalu lanjutkan. Anak juga belajar dari cara kita memperbaiki.' },
];

export const COPY_RAWAT_DIRI = {
  label: 'Untuk semua caregiver',
  judul: 'Isi tangkimu dulu',
  pembuka: 'Di pesawat, kita memasang masker oksigen sendiri dulu sebelum menolong orang lain. Orang tua yang terkuras lebih mudah bereaksi karena "mode bertahan". Merawat diri bukan egois.',
  cekJudul: 'Cek diri sebentar',
  cekSub: 'Untuk hari ini saja. Tidak ada nilai.',
  sudah: 'Sudah',
  belum: 'Belum',
  saranJudul: 'Satu langkah kecil',
  catatanJudul: 'Catatan untuk diriku',
  catatanTanya: ['Apa yang berjalan baik hari ini?', 'Apa yang aku syukuri?'],
  simpan: 'Simpan ke Jurnal',
  menyimpan: 'Menyimpan…',
  tersimpan: 'Tersimpan di Jurnal hari ini.',
  gagal: 'Belum tersimpan. Coba lagi sebentar lagi.',
  kalimatJurnal: (baik: string, syukur: string) => [baik && `Yang berjalan baik hari ini: ${baik}`, syukur && `Yang aku syukuri: ${syukur}`].filter(Boolean).join('\n'),
  ideJudul: 'Ide untuk tetap tenang',
  ideSub: 'Pilih satu, lalu masukkan ke planner.',
  lihatSemuaIde: (n: number) => `Lihat semua ${n} ide`,
  bantuJudul: 'Sedang berat? Buka panduan di Bantu',
  amanJudul: 'Kapan perlu bantuan lebih',
  amanIsi: 'Bila rasa sedih, hampa, atau cemas berlangsung lebih dari dua minggu, sulit menikmati apa pun, atau muncul pikiran menyakiti diri atau anak, bicarakan dengan dokter atau psikolog. Ini bisa dialami ibu maupun ayah, dan bisa ditangani.',
  amanNomor: 'Nomor bantuan',
};

export interface BagianBacaan { judul: string; isi: string }

/** Bacaan singkat "Menyiapkan diri sebagai orang tua". Semua usia. */
export const MENYIAPKAN_DIRI: BagianBacaan[] = [
  { judul: 'Seperti tukang kebun', isi: 'Anak bukan wadah kosong yang perlu kita isi. Ia seperti benih yang sudah membawa kemampuannya sendiri. Tugas kita menyiapkan tanah dan merawatnya, lalu ia tumbuh dengan caranya sendiri. Kita tidak perlu tahu segalanya.' },
  { judul: 'Persiapan pengetahuan', isi: 'Kenali tahap perkembangan anak dan cara mendukungnya. Pilih beberapa sumber yang cocok saja, karena terlalu banyak saran yang saling bertentangan justru membingungkan. Mengamati anak sendiri juga cara belajar yang baik.' },
  { judul: 'Persiapan fisik', isi: 'Makan, minum, bergerak, dan istirahat. Saat kita lapar, lelah, atau sakit, hampir mustahil merespons anak dengan sabar. Merawat tubuh sendiri juga memberi contoh bagi anak.' },
  { judul: 'Persiapan hati', isi: 'Kita butuh orang yang mendukung: pasangan, keluarga, teman, atau sesama orang tua yang anaknya seusia. Mereka mengingatkan bahwa banyak masa sulit hanya sementara. Hargai juga dirimu sendiri setiap hari, karena bayi belum bisa mengucapkan terima kasih.' },
  { judul: 'Masa kecil kita', isi: 'Cara kita dulu diasuh ikut memengaruhi cara kita mengasuh. Ada yang ingin mengulanginya, ada yang ingin melakukannya berbeda tetapi masih terbawa pola lama. Meluangkan waktu untuk merenungkannya membantu kita memilih dengan sadar.' },
  { judul: 'Kedekatan, bukan kesempurnaan', isi: 'Akan ada banyak kesalahan, dan itu wajar. Kita bisa memaafkan diri, belajar, lalu mencoba lagi. Di hari yang berat, "terbaik" mungkin hanya berbaring di samping anak sambil mendengarkan musik, dan itu sudah cukup.' },
];

export const COPY_MENYIAPKAN = {
  judul: 'Menyiapkan diri sebagai orang tua',
  sub: 'Bacaan singkat, sekitar 3 menit.',
  buka: 'Baca',
  tutup: 'Tutup bacaan',
  renungJudul: 'Untuk direnungkan',
  renungTanya: 'Apa yang ingin kubawa dari masa kecilku, dan apa yang ingin kulepas?',
  simpan: 'Simpan ke Jurnal',
  menyimpan: 'Menyimpan…',
  tersimpan: 'Tersimpan di Jurnal hari ini.',
  gagal: 'Belum tersimpan. Coba lagi sebentar lagi.',
  kalimatJurnal: (isi: string) => `Renungan masa kecilku: ${isi}`,
};
