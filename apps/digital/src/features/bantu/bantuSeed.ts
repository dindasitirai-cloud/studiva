// Bantu — seed konten terkurasi situasi (Phase 14C). Engine TERKURASI: mencocokkan
// situasi, jujur saat tak ada match. DRAFT: kenapaSumber null → layer sumber tak tampil.
// Pemindai keselamatan + rujukan WAJIB diverifikasi sebelum tayang (Phase 14A §3 / 14O).
import { BANTU_MONTESSORI_36 } from './bantuMontessori36';
import { VARIAN_USIA_BANTU } from './bantuVarianUsia';
import type { BantuVarianUsia } from './bantuVarianUsia';
export type { BantuVarianUsia } from './bantuVarianUsia';

export type KategoriSituasi = 'perilaku_anak' | 'relasional' | 'caregiver' | 'meta';

export interface BantuClarify {
  pertanyaan: string;
  opsi: string[];
  /** Opsi yang membuka layar keselamatan (ditandai admin, migrasi 025). */
  opsiKeselamatan?: string[];
}
export interface BantuRespons {
  validasi: string;
  langkah: string[];
  /** Phase 47: nilai per langkah (sejajar dengan langkah); null = tanpa chip. */
  nilaiLangkah?: (string | null)[];
  yangDiamati?: string;
  kenapaSederhana?: string;
  kenapaSumber?: string | null;
}
export interface BantuSituasi {
  slug: string;
  label: string;
  /** Satu baris deskriptor untuk kartu entry (Phase 14N). */
  ringkas?: string;
  kategori: KategoriSituasi;
  sensitifKeselamatan?: boolean;
  /** Rentang usia anak (bulan, inklusif). Kosong = semua usia 0–71. */
  usiaMinBulan?: number;
  usiaMaxBulan?: number;
  /** Kelompok usia (b03…u56); bila diisi menang atas usiaMin/MaxBulan. */
  kelompokUsia?: string[];
  clarify: BantuClarify[];
  respons: BantuRespons;
  /** Phase 43b: validasi + langkah per kelompok usia; tidak cocok → respons dasar. */
  varianUsia?: BantuVarianUsia[];
  status: 'menunggu_review' | 'disetujui';
}

const SITUASI_DASAR: BantuSituasi[] = [
  {
    slug: 'tantrum', label: 'Anak tantrum', ringkas: 'Ledakan emosi, sulit menenangkan', kategori: 'perilaku_anak', usiaMinBulan: 12, usiaMaxBulan: 71, status: 'menunggu_review',
    clarify: [{ pertanyaan: 'Biasanya sebelum tantrum ada pemicunya?', opsi: ['Lapar/lelah', 'Transisi', 'Tidak dituruti', 'Tidak yakin'] }],
    respons: {
      validasi: 'Tantrum itu cara anak menyalurkan perasaan yang belum bisa ia ungkap dengan kata. Kamu tidak sedang melakukan sesuatu yang keliru.',
      langkah: ['Tetap dekat & tenang, turunkan badan setara mata anak.', 'Namai perasaannya: "Kamu kecewa ya."', 'Tunggu gelombangnya reda sebelum menawarkan solusi.', 'Setelah tenang, sambungkan singkat.'],
      yangDiamati: 'Apakah anak lebih cepat tenang saat ditemani tanpa dibujuk berlebihan?',
      kenapaSederhana: 'Anak menenangkan diri lebih baik saat merasa ditemani, bukan dinilai.',
      kenapaSumber: null,
    },
  },
  {
    slug: 'sulit_tidur', label: 'Sulit tidur', ringkas: 'Sulit mulai tidur atau sering terbangun', kategori: 'perilaku_anak', status: 'menunggu_review',
    clarify: [{ pertanyaan: 'Sulitnya di bagian mana?', opsi: ['Saat mulai tidur', 'Sering terbangun', 'Keduanya'] }],
    respons: {
      validasi: 'Transisi ke tidur memang salah satu momen tersulit bagi banyak keluarga.',
      langkah: ['Beri peringatan sebelum bersiap tidur ("Lima menit lagi ya").', 'Buat urutan tetap yang bisa diprediksi (mandi → buku → lampu redup).', 'Jaga nada tenang & konsisten walau anak menawar.', 'Bila menolak, validasi lalu tetap pada urutan.'],
      yangDiamati: 'Apakah transisi lebih mulus saat urutannya sama tiap malam?',
      kenapaSederhana: 'Perubahan yang bisa diprediksi terasa lebih aman bagi anak.',
      kenapaSumber: null,
    },
  },
  {
    slug: 'tidak_mau_makan', label: 'Tidak mau makan', ringkas: 'Menolak makan atau pilih-pilih', kategori: 'perilaku_anak', usiaMinBulan: 6, usiaMaxBulan: 71, status: 'menunggu_review',
    clarify: [{ pertanyaan: 'Menolaknya seperti apa?', opsi: ['Jenis tertentu', 'Makan secara umum', 'Tergantung suasana'] }],
    respons: {
      validasi: 'Selera & jumlah makan anak sering naik-turun; ini umum pada usia ini.',
      langkah: ['Sajikan porsi kecil + satu makanan yang ia suka.', 'Beri peran kecil (memilih di antara dua, memegang sendok).', 'Jaga meja tanpa tekanan/paksaan/negosiasi berlebihan.', 'Akhiri dengan tenang tanpa menjadikan makanan hadiah/hukuman.'],
      yangDiamati: 'Apakah suasana makan lebih tenang saat tekanan dikurangi?',
      kenapaSederhana: 'Anak cenderung lebih mau saat merasa punya sedikit kendali & tanpa paksaan.',
      kenapaSumber: null,
    },
  },
  {
    slug: 'memukul', label: 'Memukul', ringkas: 'Memukul, menggigit, atau melukai', kategori: 'perilaku_anak', usiaMinBulan: 9, usiaMaxBulan: 71, sensitifKeselamatan: true, status: 'menunggu_review',
    clarify: [{ pertanyaan: 'Apakah sampai ada yang terluka?', opsi: ['Tidak', 'Ada yang terluka', 'Sering & parah'] }],
    respons: {
      validasi: 'Di usia ini, memukul sering muncul karena kemampuan bahasa belum secepat perasaannya — ini bukan tanda anak "nakal".',
      langkah: ['Hentikan dengan lembut & tegas: tahan tangannya, "Ibu tidak biarkan memukul."', 'Namai perasaan + tawarkan cara lain ("Kamu marah — bilang \'aku marah\'").', 'Pastikan yang dipukul aman & diperhatikan.', 'Setelah tenang, latih ulang cara menyalurkan.'],
      yangDiamati: 'Apakah anak mulai punya cara lain menyalurkan marah?',
      kenapaSederhana: 'Anak butuh alternatif konkret, bukan sekadar larangan.',
      kenapaSumber: null,
    },
  },
  {
    slug: 'konflik_saudara', label: 'Konflik saudara', ringkas: 'Rebutan, cemburu, atau bertengkar', kategori: 'relasional', usiaMinBulan: 12, usiaMaxBulan: 71, sensitifKeselamatan: true, status: 'menunggu_review',
    clarify: [{ pertanyaan: 'Situasinya bagaimana?', opsi: ['Rebutan barang', 'Aman, hanya ribut', 'Sampai menyakiti'] }],
    respons: {
      validasi: 'Konflik antar-saudara adalah bagian wajar mereka belajar berbagi & bernegosiasi.',
      langkah: ['Pastikan aman lebih dulu (pisahkan bila perlu).', 'Akui kedua sisi tanpa mencari "siapa salah".', 'Bantu mereka menyuarakan keinginan bergantian.', 'Dorong solusi bersama sesuai usia (giliran/bagi).'],
      yangDiamati: 'Apakah mereka mulai bisa bergiliran dengan sedikit bantuan?',
      kenapaSederhana: 'Fokus ke solusi & rasa adil lebih menolong daripada mencari yang bersalah.',
      kenapaSumber: null,
    },
  },
  {
    slug: 'konflik_caregiver', label: 'Konflik caregiver', ringkas: 'Beda cara mengasuh antar pengasuh', kategori: 'relasional', status: 'menunggu_review',
    clarify: [{ pertanyaan: 'Beda pendapatnya soal apa?', opsi: ['Aturan', 'Rutinitas', 'Cara merespons'] }],
    respons: {
      validasi: 'Wajar tiap pengasuh punya cara berbeda; yang membantu anak adalah kesepakatan yang cukup konsisten.',
      langkah: ['Bahas berdua jauh dari anak.', 'Sepakati satu hal kecil yang sama dulu (bukan semua sekaligus).', 'Tuangkan sebagai "cara kita" — bukan aturan satu pihak.', 'Tinjau ulang setelah beberapa hari.'],
      yangDiamati: 'Apakah anak lebih tenang saat responnya lebih seragam?',
      kenapaSederhana: 'Konsistensi yang cukup (bukan sempurna) membantu anak tahu apa yang diharapkan.',
      kenapaSumber: null,
    },
  },
  {
    slug: 'saya_mudah_marah', label: 'Saya kehilangan sabar', ringkas: 'Saat kamu merasa kehabisan sabar', kategori: 'caregiver', sensitifKeselamatan: true, status: 'menunggu_review',
    clarify: [{ pertanyaan: 'Saat ini kamu merasa...', opsi: ['Masih sangat terpancing', 'Sudah agak reda'] }],
    respons: {
      validasi: 'Merasa kehilangan sabar bukan berarti kamu orang tua yang buruk — itu tanda kamu sedang kelelahan & butuh sejenak. Kamu sudah baik dengan mengakuinya.',
      langkah: ['Pastikan anak aman, lalu beri dirimu jeda singkat (menjauh beberapa langkah, tarik napas beberapa kali).', 'Hitung mundur dari lima dalam hati sebelum merespons.', 'Lihat dari sudut pandang anak: "Ia masih kecil, mungkin lapar atau lelah."', 'Turunkan tuntutan sesaat — tak semua perlu selesai sekarang.', 'Bila sudah lebih tenang, sambung kembali dengan anak dengan lembut.', 'Setelah reda, catat apa yang memicu reaksimu hari ini, supaya lain kali lebih mudah dikenali.', 'Bila ini sering terjadi & terasa berat, pertimbangkan bicara dengan pasangan/orang tepercaya atau tenaga profesional.'],
      yangDiamati: 'Apakah jeda singkat membantumu kembali lebih tenang?',
      kenapaSederhana: 'Menenangkan diri dulu membuat kita bisa merespons, bukan bereaksi.',
      kenapaSumber: null,
    },
  },
  // Phase 59 — The Montessori Baby bab 8 (persiapan orang dewasa). DRAFT, review Psikolog Fitri Effendy.
  {
    slug: 'merasa_terkuras', label: 'Aku merasa terkuras', ringkas: 'Lelah, kosong, dan butuh mengisi tenaga', kategori: 'caregiver', sensitifKeselamatan: true, status: 'menunggu_review',
    clarify: [{ pertanyaan: 'Yang paling terasa sekarang...', opsi: ['Lelah dan jarang tidur nyenyak', 'Merasa sendirian', 'Merasa tidak dihargai', 'Masih sangat terpancing'] }],
    respons: {
      validasi: 'Merawat anak itu melelahkan, apalagi di masa awal. Merasa terkuras bukan tanda kamu orang tua yang buruk. Itu tanda kamu sudah memberi banyak, dan sekarang perlu diisi kembali.',
      langkah: [
        'Cek kebutuhan dasarmu dulu: minum, makan sesuatu, dan istirahat saat anak tidur.',
        'Minta tolong satu orang hari ini, dan terima tawaran bantuan. Meminta bantuan itu wajar.',
        'Hubungi teman atau sesama orang tua yang anaknya seusia. Banyak masa sulit hanya sementara.',
        'Lakukan satu hal kecil untuk dirimu sendiri setiap hari, walau hanya sepuluh menit.',
        'Akui usahamu sendiri. Anak kecil belum bisa berterima kasih, jadi kita yang perlu menghargai diri sendiri.',
        'Bila rasa sedih, hampa, atau cemas berlangsung lebih dari dua minggu, atau muncul pikiran menyakiti diri atau anak, bicarakan dengan dokter atau psikolog.',
      ],
      nilaiLangkah: [null, null, null, null, 'Syukur', null],
      yangDiamati: 'Hal kecil apa yang paling cepat membuatmu merasa sedikit lebih ringan?',
      kenapaSederhana: 'Orang tua yang kebutuhannya terpenuhi lebih mudah merespons anak dengan sabar. Seperti di pesawat, kita memasang masker oksigen sendiri dulu.',
      kenapaSumber: null,
    },
  },
  // Phase 46 — bagian "Saya ingin…" di hub Bantu (lihat SLUG_SAYA_INGIN di bantuKatalog.ts).
  {
    slug: 'lebih_dekat', label: 'Lebih dekat dengan anak', ringkas: 'Momen kecil yang mendekatkan, sesuai usianya', kategori: 'relasional', status: 'menunggu_review',
    clarify: [{ pertanyaan: 'Yang paling terasa sekarang...', opsi: ['Waktu bersama sedikit', 'Anak jarang bercerita', 'Sering berselisih', 'Ingin saja lebih dekat'] }],
    respons: {
      validasi: 'Keinginan untuk lebih dekat sudah menjadi langkah pertama. Kedekatan tumbuh dari momen kecil yang berulang, bukan dari waktu yang panjang.',
      langkah: ['Sediakan beberapa menit berduaan setiap hari, tanpa gawai.', 'Ikuti apa yang sedang ia minati.', 'Dengarkan sampai selesai sebelum menanggapi.', 'Ulangi momen kecil yang sama agar menjadi kebiasaan.'],
      yangDiamati: 'Momen apa yang membuat kalian sama-sama tersenyum?',
      kenapaSederhana: 'Anak merasa dekat saat ia diperhatikan sepenuhnya, walau sebentar.',
      kenapaSumber: null,
    },
  },
  {
    slug: 'membangun_kepercayaan', label: 'Membangun kepercayaan', ringkas: 'Agar anak percaya diri dan percaya padamu', kategori: 'relasional', status: 'menunggu_review',
    clarify: [{ pertanyaan: 'Yang paling ingin kamu tumbuhkan...', opsi: ['Anak lebih mandiri', 'Anak berani mencoba', 'Anak jujur dan terbuka', 'Saya ingin lebih percaya pada anak'] }],
    respons: {
      validasi: 'Saat anak merasa dipercaya, ia belajar percaya pada dirinya sendiri dan pada orang di sekitarnya.',
      langkah: ['Beri kesempatan melakukan sendiri sebelum dibantu.', 'Saat ia keliru, ajak memperbaiki bersama tanpa dimarahi.', 'Hargai pilihan dan pendapatnya.', 'Jawab pertanyaannya dengan jujur, sesuai usianya.'],
      nilaiLangkah: ['Kemandirian', 'Keberanian', 'Keberanian', null],
      yangDiamati: 'Apa yang mulai ia coba lakukan sendiri?',
      kenapaSederhana: 'Kita berperan sebagai pendamping, bukan pengatur segalanya. Kepercayaan yang kita tunjukkan tumbuh menjadi rasa percaya anak pada dirinya sendiri, dan ia berkembang di waktunya sendiri.',
      kenapaSumber: null,
    },
  },
  // Phase 49d — The Montessori Child, "Memupuk kemandirian" (hlm. 68–70) & "Cara mendorong kemandirian" (hlm. 203–204).
  {
    slug: 'lebih_mandiri', label: 'Anak lebih mandiri', ringkas: 'Beri ruang mencoba sendiri, sesuai usianya', kategori: 'relasional', status: 'menunggu_review',
    clarify: [{ pertanyaan: 'Yang paling ingin kamu tumbuhkan...', opsi: ['Merawat diri sendiri', 'Bermain sendiri', 'Membantu di rumah', 'Berpikir dan memutuskan sendiri'] }],
    respons: {
      validasi: 'Anak ingin bisa melakukan sendiri. Peran kita menyiapkan jalannya, bukan mengerjakannya untuknya.',
      langkah: ['Singkirkan hal yang menghalanginya, termasuk kebiasaan kita yang terlalu cepat menolong.', 'Kalau sesuatu terasa sulit, kerjakan bersama dulu, lalu kurangi bantuan sedikit demi sedikit.', 'Pecah kegiatan jadi langkah kecil yang bisa ia kuasai.', 'Beri waktu lebih, karena anak bekerja lebih pelan dari kita.'],
      nilaiLangkah: [null, 'Kemandirian', 'Kemandirian', null],
      yangDiamati: 'Apa yang sekarang ia kerjakan sendiri yang dulu masih dibantu?',
      kenapaSederhana: 'Makin kita memaksa, makin anak melawan. Saat hambatannya disingkirkan dan tugasnya sesuai usia, anak terdorong dari dalam dirinya untuk melakukannya sendiri.',
      kenapaSumber: null,
    },
  },
  {
    slug: 'minta_dibantu', label: 'Anak minta dibantu terus', ringkas: '"Ayah saja. Aku tidak bisa!"', kategori: 'perilaku_anak', usiaMinBulan: 18, usiaMaxBulan: 71, status: 'menunggu_review',
    clarify: [{ pertanyaan: 'Biasanya kapan ia minta dibantu?', opsi: ['Saat buru-buru di pagi hari', 'Saat tugasnya terasa sulit', 'Saat lelah atau ada perubahan di rumah', 'Hampir sepanjang hari'] }],
    respons: {
      validasi: 'Saat anak berkata "Aku tidak bisa", sering ada alasan di baliknya: ada yang menghalanginya, ia sedang diburu waktu, atau ia sedang ingin dekat denganmu.',
      langkah: [
        'Amati dulu apa yang menghalanginya, lalu singkirkan, misalnya baju terlalu sempit atau barang terlalu tinggi.',
        'Tawarkan bantuan sedikit saja: "Ayah bantu yang ini, selanjutnya kamu lanjutkan sendiri."',
        'Kalau pagi terasa buru-buru, sisihkan waktu lebih supaya ia sempat melakukannya sendiri.',
        'Kalau ia sedang lelah atau ada perubahan di rumah, mungkin ia sedang ingin dekat. Penuhi dulu kebutuhan itu.',
        'Beri ia kendali atas hal kecil, dan ajari cara minta tolong dengan tenang: "Bisa bantu aku yang ini?"',
      ],
      nilaiLangkah: ['Kemandirian', 'Kemandirian', null, null, 'Kemandirian'],
      yangDiamati: 'Kapan ia paling sering minta dibantu, dan apa yang terjadi sebelumnya?',
      kenapaSederhana: 'Anak lebih mau mencoba saat hambatannya disingkirkan dan ia merasa punya kendali. Kita tidak perlu pasrah mengerjakan semuanya, dan tidak perlu memaksa.',
      kenapaSumber: null,
    },
  },
  // Phase 56 — The Montessori Baby bab 6 (aktivitas untuk bayi). Versi per usia di bantuVarianUsia.ts.
  {
    slug: 'bermain_sendiri', label: 'Anak bisa bermain sendiri', ringkas: 'Asyik dengan kegiatannya tanpa terus ditemani', kategori: 'relasional', status: 'menunggu_review',
    clarify: [{ pertanyaan: 'Saat ini biasanya ia...', opsi: ['Minta ditemani terus', 'Cepat bosan dan berpindah-pindah', 'Sering kita sela tanpa sadar', 'Belum pernah dicoba'] }],
    respons: {
      validasi: 'Bermain sendiri adalah kemampuan yang tumbuh pelan-pelan, sejak bayi. Peran kita menyiapkan tempat dan waktunya, bukan menghibur terus-menerus.',
      langkah: [
        'Siapkan sedikit pilihan main yang sesuai usianya di tempat yang aman dan mudah dijangkau.',
        'Ajak bermain saat ia segar dan kenyang, lalu mundur pelan-pelan dan amati.',
        'Saat ia asyik, tahan pujian dan pertanyaan. Rayakan dalam hati.',
        'Mulai dari waktu singkat, lalu perpanjang sedikit demi sedikit.',
      ],
      nilaiLangkah: [null, 'Kemandirian', 'Cinta Ilmu', null],
      yangDiamati: 'Berapa lama ia asyik sebelum mencari kita, dan apa yang membuatnya berhenti?',
      kenapaSederhana: 'Saat anak memilih sendiri apa, bagaimana, dan berapa lama ia bermain, ia belajar berkonsentrasi dan merasa mampu. Kemampuan ini lebih mudah dibangun sejak bayi.',
      kenapaSumber: null,
    },
  },
  {
    slug: 'jatuh_terbentur', label: 'Anak jatuh atau terbentur', ringkas: 'Merespons dengan tenang, dan kapan perlu ke dokter', kategori: 'perilaku_anak', usiaMinBulan: 6, usiaMaxBulan: 35, status: 'menunggu_review',
    clarify: [{ pertanyaan: 'Biasanya jatuhnya seperti apa?', opsi: ['Saat belajar duduk atau berdiri', 'Terbentur saat merangkak atau berjalan', 'Jatuh dari tempat yang tinggi', 'Kepalanya terbentur keras'] }],
    respons: {
      validasi: 'Melihat anak jatuh memang membuat kaget. Anak yang sedang belajar duduk, berdiri, dan berjalan akan sering jatuh, dan sebagian besar jatuhnya ringan karena tubuhnya dekat dengan lantai.',
      langkah: [
        'Tarik napas dan pasang wajah tenang. Tahan diri untuk berteriak atau langsung menyambarnya.',
        'Tunggu sebentar dan lihat reaksinya. Sering kali ia bangkit dan lanjut bermain.',
        'Bila ia menangis, peluk dan sebut perasaannya: "Kamu kaget, ya." Hindari "Tidak apa-apa" yang menepis perasaannya.',
        'Siapkan alas yang empuk di area ia belajar duduk, berdiri, dan berjalan, lalu biarkan ia berlatih.',
        'Segera ke dokter atau IGD bila setelah jatuh ia pingsan, muntah berulang, sangat mengantuk atau sulit dibangunkan, kejang, menangis tidak berhenti, atau tampak tidak seperti biasanya. Untuk bayi yang belum berusia 1 tahun, periksakan juga bila ia jatuh dari tempat tinggi atau ada benjolan besar di kepala.',
      ],
      nilaiLangkah: [null, 'Keberanian', null, 'Keberanian', null],
      yangDiamati: 'Bagaimana reaksinya saat kita tetap tenang dibanding saat kita kaget?',
      kenapaSederhana: 'Bayi membaca wajah kita untuk menilai apakah sesuatu berbahaya. Saat kita tenang, ia belajar menghadapi jatuh dengan tenang, bangkit, dan mencoba lagi.',
      kenapaSumber: null,
    },
  },
  // Phase 57 — The Montessori Baby bab 7 (keseharian). DRAFT, review Psikolog Fitri Effendy.
  {
    slug: 'tidak_mau_ditinggal', label: 'Anak tidak mau ditinggal', ringkas: 'Menangis atau menempel saat kita pergi', kategori: 'perilaku_anak', kelompokUsia: ['b69', 'b912', 't1218', 't1824'], usiaMinBulan: 6, usiaMaxBulan: 23, status: 'menunggu_review',
    clarify: [{ pertanyaan: 'Biasanya ia menangis saat...', opsi: ['Aku pergi bekerja atau keluar rumah', 'Aku pindah ke ruangan lain', 'Bertemu pengasuh atau orang baru', 'Hampir sepanjang hari'] }],
    respons: {
      validasi: 'Menangis saat ditinggal adalah tanda ia sudah sangat terikat padamu. Di usia ini bayi mulai paham bahwa kita bisa pergi, tetapi belum yakin kita akan kembali. Masa ini biasanya paling kuat di sekitar usia 6 sampai 16 bulan, lalu mereda.',
      langkah: [
        'Selalu pamit sebelum pergi, walau ia menangis. Pergi diam-diam justru membuatnya makin waspada.',
        'Pakai kalimat yang sama setiap kali: "Ibu kerja dulu. Nanti sore Ibu pulang." Saat kembali, sapa dengan "Ibu sudah pulang."',
        'Buat pamit singkat dan tenang. Pamit yang berlarut-larut membuatnya makin cemas.',
        'Kenalkan pengasuh baru selagi kita masih ada. Biarkan mereka bermain bersama beberapa kali sebelum kita pergi.',
        'Latih perpisahan kecil di rumah: pindah ke ruangan sebelah sambil tetap bersuara, lalu kembali.',
      ],
      nilaiLangkah: ['Kejujuran', null, null, null, 'Keberanian'],
      yangDiamati: 'Berapa lama ia menangis setelah kita pergi, dan bagaimana ia menyambut saat kita pulang?',
      kenapaSederhana: 'Saat kepergian dan kepulangan kita selalu bisa ia duga, bayi belajar bahwa orang yang ia sayangi pasti kembali. Rasa percaya inilah yang lama-lama membuatnya berani berpisah.',
      kenapaSumber: null,
    },
  },
  {
    slug: 'menolak_ganti_baju', label: 'Anak menolak ganti popok atau baju', ringkas: 'Meronta, berguling, atau kabur saat diganti', kategori: 'perilaku_anak', usiaMinBulan: 9, usiaMaxBulan: 35, status: 'menunggu_review',
    clarify: [{ pertanyaan: 'Biasanya ia menolak saat...', opsi: ['Sedang asyik bermain', 'Diminta berbaring', 'Bajunya sulit dipakai', 'Tidak tentu'] }],
    respons: {
      validasi: 'Meronta saat diganti adalah tanda ia ingin bergerak dan ikut menentukan, bukan ingin menyulitkan kita. Hampir semua anak melewati masa ini.',
      langkah: [
        'Bila ia sedang asyik dan popoknya tidak mendesak, tunggu sampai ia selesai. Beri aba-aba: "Setelah menara ini, kita ganti popok, ya."',
        'Coba ganti sambil ia berdiri dan berpegangan pada sofa atau dinding. Banyak anak menolak karena tidak suka telentang.',
        'Ceritakan setiap langkah dan beri ia tugas kecil, misalnya memegang popok bersih atau menarik celananya sendiri.',
        'Tawarkan pilihan kecil: "Mau ganti di sini atau di kamar?" atau "Kaus merah atau biru?"',
        'Pilih baju yang mudah dipakai: pinggang karet, kerah lebar, dan sedikit kancing.',
      ],
      nilaiLangkah: [null, null, 'Kemandirian', 'Kemandirian', null],
      yangDiamati: 'Apakah ia lebih tenang saat diganti sambil berdiri, atau saat diberi tugas kecil?',
      kenapaSederhana: 'Anak lebih mau bekerja sama saat ia diajak terlibat dan tidak dihentikan mendadak. Ganti popok dan berpakaian bisa menjadi waktu berdua, bukan adu tenaga.',
      kenapaSumber: null,
    },
  },
  {
    slug: 'berhenti_empeng', label: 'Ingin berhenti memakai empeng', ringkas: 'Mengurangi empeng pelan-pelan, tanpa paksaan', kategori: 'perilaku_anak', kelompokUsia: ['b69', 'b912', 't1218', 't1824'], usiaMinBulan: 6, usiaMaxBulan: 23, status: 'menunggu_review',
    clarify: [{ pertanyaan: 'Saat ini ia memakai empeng...', opsi: ['Hanya saat tidur', 'Saat tidur dan saat rewel', 'Hampir sepanjang hari'] }],
    respons: {
      validasi: 'Empeng membantu banyak anak menenangkan diri, jadi wajar bila berhenti terasa berat, baginya dan bagi kita. Tidak perlu sekaligus, pelan-pelan saja.',
      langkah: [
        'Simpan empeng di tempat tidur. Di luar waktu tidur, empeng tetap di sana.',
        'Saat ia mencari empeng di siang hari, tawarkan cara lain untuk tenang: pelukan, lagu, atau benda kesayangan yang aman.',
        'Perhatikan kapan ia paling sering memintanya, misalnya saat bosan atau lelah, lalu siapkan kegiatan pengganti.',
        'Setelah ia terbiasa tanpa empeng di siang hari, kurangi pemakaiannya saat tidur sedikit demi sedikit.',
        'Bila ragu soal waktu yang tepat, tanyakan kepada dokter anak atau dokter gigi anak.',
      ],
      nilaiLangkah: [null, null, null, 'Keberanian', null],
      yangDiamati: 'Kapan ia paling sering mencari empeng, dan cara menenangkan apa yang paling berhasil?',
      kenapaSederhana: 'Bila empeng hanya ada di tempat tidur, anak punya kesempatan belajar cara lain untuk tenang di siang hari. Berhenti sepenuhnya nanti terasa lebih ringan.',
      kenapaSumber: null,
    },
  },
  // Phase 58 — The Montessori Baby bab 7, tahap kedua. DRAFT, review Psikolog Fitri Effendy.
  {
    slug: 'tumbuh_gigi', label: 'Bayi sedang tumbuh gigi', ringkas: 'Banyak ngiler, suka menggigit, tidur terganggu', kategori: 'perilaku_anak', usiaMinBulan: 4, usiaMaxBulan: 23, status: 'menunggu_review',
    clarify: [{ pertanyaan: 'Yang paling terasa sekarang...', opsi: ['Rewel dan sering terbangun malam', 'Menggigit saat menyusu', 'Menggigit benda atau orang', 'Banyak ngiler'] }],
    respons: {
      validasi: 'Tumbuh gigi bisa membuat bayi tidak nyaman, dan tidur serta suasana hatinya ikut berubah untuk sementara. Setelah giginya keluar, biasanya iramanya kembali seperti semula.',
      langkah: [
        'Beri benda yang aman untuk digigit, misalnya teether yang didinginkan di kulkas (bukan dibekukan) atau lap bersih yang dingin.',
        'Siapkan lap kecil untuk menyeka dagunya agar kulitnya tidak lecet karena air liur.',
        'Beri kenyamanan lebih di masa ini: pelukan, gendongan, dan sedikit kelonggaran pada rutinitas tidur.',
        'Bila ia menggigit saat menyusu, lepaskan pelekatannya dengan menyelipkan jari bersih di sudut mulutnya, lalu katakan dengan tenang, "Menggigit membuat Ibu sakit."',
        'Begitu gigi pertama muncul, bersihkan dua kali sehari dengan kain lembut atau sikat gigi bayi.',
        'Hindari gel pereda nyeri tanpa saran dokter, dan jangan pakaikan kalung atau gelang tumbuh gigi karena berisiko tersedak dan terjerat. Bila ia demam tinggi, diare berat, atau tampak sangat sakit, periksakan ke dokter, karena itu bukan tanda tumbuh gigi.',
      ],
      nilaiLangkah: [null, null, 'Kasih Sayang', 'Hormat pada Sesama', null, null],
      yangDiamati: 'Kapan ia paling rewel, dan cara apa yang paling membuatnya nyaman?',
      kenapaSederhana: 'Saat kita membantu bayi melewati rasa tidak nyaman dengan tenang, ia belajar bahwa tubuhnya dipahami dan ia tidak sendirian.',
      kenapaSumber: null,
    },
  },
  {
    slug: 'bayi_menangis_terus', label: 'Bayi menangis terus, aku kewalahan', ringkas: 'Tangisan panjang yang sulit diredakan', kategori: 'caregiver', sensitifKeselamatan: true, usiaMinBulan: 0, usiaMaxBulan: 5, status: 'menunggu_review',
    clarify: [{ pertanyaan: 'Saat ini kamu merasa...', opsi: ['Masih sangat terpancing', 'Lelah, tapi masih bisa bertahan', 'Khawatir ada yang sakit'] }],
    respons: {
      validasi: 'Mendengar bayi menangis lama itu sangat melelahkan. Merasa kewalahan bukan berarti kamu orang tua yang buruk. Banyak bayi punya masa menangis panjang di bulan-bulan awal, dan biasanya mereda sekitar usia 3–4 bulan.',
      langkah: [
        'Bila kamu mulai tidak sabar, letakkan bayi telentang di tempat tidurnya yang aman, lalu menjauh sebentar untuk menarik napas. Bayi yang menangis di tempat aman tidak apa-apa untuk beberapa menit.',
        'Jangan pernah mengguncang bayi, sekesal apa pun. Guncangan bisa melukai otaknya.',
        'Cek kebutuhan dasarnya: lapar, popok, terlalu panas atau dingin, atau terlalu banyak rangsangan.',
        'Coba tenangkan dengan kontak tubuh: gendong tegak di dada, ayun pelan, atau ajak keluar ke udara segar.',
        'Catat kapan ia menangis, berapa lama, dan apa yang terjadi sebelumnya, lalu bawa catatan ini ke dokter.',
        'Minta orang lain bergantian menjaga bayi setiap hari, walau hanya sebentar, agar kamu bisa beristirahat.',
      ],
      nilaiLangkah: [null, null, null, 'Kasih Sayang', null, null],
      yangDiamati: 'Adakah pola waktu, makanan, atau suasana yang muncul sebelum tangisan panjang?',
      kenapaSederhana: 'Bayi tetap aman saat kita mengambil jeda. Orang tua yang sudah sedikit lebih tenang bisa menenangkan bayinya dengan lebih baik.',
      kenapaSumber: null,
    },
  },
  {
    slug: 'rewel_kursi_mobil', label: 'Rewel di kursi mobil', ringkas: 'Menangis atau meronta saat dipasang sabuk', kategori: 'perilaku_anak', usiaMinBulan: 0, usiaMaxBulan: 35, status: 'menunggu_review',
    clarify: [{ pertanyaan: 'Biasanya ia rewel saat...', opsi: ['Baru dipasang sabuk', 'Perjalanan sudah lama', 'Hampir setiap naik mobil'] }],
    respons: {
      validasi: 'Kursi mobil membatasi gerak dan pandangan anak, jadi wajar bila ia protes. Kursi ini tetap wajib dipakai di setiap perjalanan, sedekat apa pun.',
      langkah: [
        'Sebelum berangkat, pastikan ia sudah kenyang dan popoknya bersih.',
        'Beri tahu sebelum mendudukkannya: "Sekarang kita duduk di kursi mobil, ya." Ajak ia ikut membantu, misalnya memasukkan tangannya ke tali.',
        'Pasang sabuk dengan tangan yang tenang dan yakin. Bayi ikut merasakan bila kita cemas.',
        'Sediakan sesuatu untuk dilihat atau dipegang, misalnya buku papan atau gambar hitam-putih untuk bayi kecil.',
        'Putar musik yang tenang, atau ajak bernyanyi bersama.',
        'Untuk bayi, kursi mobil dipasang menghadap ke belakang dan sabuknya pas di badan. Jangan keluarkan anak dari kursinya selama mobil berjalan.',
      ],
      nilaiLangkah: [null, 'Kemandirian', null, null, null, null],
      yangDiamati: 'Apakah ia lebih tenang bila diajak ikut membantu, atau bila ada sesuatu untuk dilihat?',
      kenapaSederhana: 'Anak lebih mudah menerima hal yang tidak ia sukai bila ia diberi tahu, diajak terlibat, dan ditemani orang dewasa yang tenang.',
      kenapaSumber: null,
    },
  },
  // Phase 64 — panduan untuk keadaan yang dicatat (tahap 2 mesin saran). DRAFT, review Psikolog Fitri Effendy.
  {
    slug: 'susah_berpindah', label: 'Susah berpindah kegiatan', ringkas: 'Menangis atau menolak saat waktunya pindah', kategori: 'perilaku_anak', usiaMinBulan: 12, usiaMaxBulan: 35, status: 'menunggu_review',
    clarify: [{ pertanyaan: 'Paling sulit saat...', opsi: ['Berhenti main', 'Mandi atau ganti baju', 'Bersiap tidur', 'Pergi keluar rumah'] }],
    respons: {
      validasi: 'Anak seusia ini sedang asyik dengan apa yang ada di depannya, dan berpindah terasa seperti kehilangan. Menolak saat waktunya pindah adalah hal yang wajar di usia ini.',
      langkah: [
        'Beri tanda sebelum pindah: "Dua kali lagi meluncur, lalu kita mandi." Hitung bersama saat waktunya tiba.',
        'Ajak ia menutup kegiatannya sendiri, misalnya bilang "dadah" pada balok atau menaruh mainan di keranjang.',
        'Tawarkan dua pilihan kecil: "Mau jalan sendiri atau digendong ke kamar mandi?"',
        'Jaga urutan yang sama setiap hari, supaya ia tahu apa yang datang berikutnya.',
        'Bila ia tetap menangis, temani dengan tenang dan namai perasaannya: "Kamu masih ingin main ya." Perpindahan tetap berjalan, pelan-pelan.',
      ],
      nilaiLangkah: [null, 'Tanggung Jawab', 'Kemandirian', null, 'Kasih Sayang'],
      yangDiamati: 'Perpindahan mana yang paling mulus, dan apa yang berbeda di sana?',
      kenapaSederhana: 'Anak lebih mudah berpindah saat ia tahu apa yang akan terjadi dan merasa ikut memilih.',
      kenapaSumber: null,
    },
  },
  {
    slug: 'tidak_enak_badan', label: 'Anak sedang tidak enak badan', ringkas: 'Rewel, lemas, atau ingin digendong terus', kategori: 'perilaku_anak', usiaMinBulan: 0, usiaMaxBulan: 71, status: 'menunggu_review',
    clarify: [{ pertanyaan: 'Saat ini...', opsi: ['Baru mulai tidak enak badan', 'Sedang dalam masa pulih', 'Rewel dan ingin digendong terus'] }],
    respons: {
      validasi: 'Saat badannya tidak enak, anak butuh rasa aman lebih dulu. Wajar bila ia lebih rewel, lebih lengket, dan rutinitasnya berantakan untuk sementara.',
      langkah: [
        'Longgarkan rencana hari ini. Pilih kegiatan tenang seperti membaca, bernyanyi pelan, atau berbaring bersama.',
        'Tawarkan minum sedikit-sedikit tapi sering.',
        'Beri kedekatan lebih: pelukan, gendongan, dan suara yang tenang.',
        'Catat suhu, makan, minum, dan tidurnya, supaya mudah diceritakan bila perlu ke tenaga kesehatan.',
        'Ikuti saran dokter atau tenaga kesehatan untuk obat dan perawatannya.',
        'Segera periksakan ke dokter atau fasilitas kesehatan bila bayi yang belum genap 3 bulan demam, anak sulit bernapas, tidak mau minum, sangat lemas atau sulit dibangunkan, atau kejang.',
      ],
      nilaiLangkah: [null, null, 'Kasih Sayang', null, null, null],
      yangDiamati: 'Apa yang paling membuatnya nyaman saat badannya tidak enak?',
      kenapaSederhana: 'Kenyamanan dan kehadiran yang tenang membantu anak merasa aman saat tubuhnya sedang tidak nyaman.',
      kenapaSumber: null,
    },
  },
  {
    slug: 'perubahan_di_rumah', label: 'Ada perubahan di rumah', ringkas: 'Pindah rumah, tamu, pengasuh berganti, atau jadwal berubah', kategori: 'relasional', usiaMinBulan: 0, usiaMaxBulan: 71, status: 'menunggu_review',
    clarify: [{ pertanyaan: 'Perubahannya...', opsi: ['Pindah rumah', 'Ada yang datang atau pergi', 'Jadwal keluarga berubah', 'Liburan atau bepergian'] }],
    respons: {
      validasi: 'Perubahan di rumah bisa membuat anak lebih rewel, lengket, atau sulit tidur untuk sementara. Itu cara anak menyesuaikan diri.',
      langkah: [
        'Jaga satu atau dua hal tetap sama, misalnya jam tidur, lagu sebelum tidur, atau cara menyambut pagi.',
        'Ceritakan perubahannya dengan kalimat pendek sebelum terjadi: "Besok Nenek pulang ke rumahnya. Kita bisa telepon Nenek."',
        'Bawa benda yang ia kenal, seperti selimut atau boneka, ke tempat atau suasana baru.',
        'Beri waktu lebih untuk berpelukan dan bermain berdua di hari-hari pertama.',
        'Bila ada yang pergi, bantu ia tetap terhubung lewat foto atau panggilan video.',
      ],
      nilaiLangkah: [null, 'Kejujuran', null, 'Kasih Sayang', 'Kasih Sayang'],
      yangDiamati: 'Hal apa yang paling membantunya merasa tenang selama perubahan ini?',
      kenapaSederhana: 'Saat banyak hal berubah, hal kecil yang tetap sama menjadi jangkar rasa aman bagi anak.',
      kenapaSumber: null,
    },
  },
  // Situasi dari apendiks The Montessori Child (3–6 tahun) — lihat bantuMontessori36.ts.
  ...BANTU_MONTESSORI_36,
  {
    slug: 'bingung_merespons', label: 'Saya bingung merespons', ringkas: 'Tidak yakin harus bagaimana', kategori: 'meta', status: 'menunggu_review',
    clarify: [],
    respons: {
      validasi: 'Tidak apa-apa bingung — kita cari tahu bersama, pelan-pelan.',
      langkah: ['Tetap tenang, namai perasaan anak.', 'Jaga keamanan lebih dulu.', 'Tunda keputusan besar saat suasana masih panas.', 'Pilih satu langkah kecil untuk sekarang.'],
      yangDiamati: 'Apa satu hal kecil yang bisa membuat momen ini sedikit lebih tenang?',
      kenapaSederhana: 'Satu langkah kecil yang tenang lebih menolong daripada mencari jawaban sempurna.',
      kenapaSumber: null,
    },
  },
];

export const BANTU_SITUASI: BantuSituasi[] = SITUASI_DASAR.map(s =>
  VARIAN_USIA_BANTU[s.slug] ? { ...s, varianUsia: VARIAN_USIA_BANTU[s.slug] } : s);

// ── Pemindai keselamatan (Phase 14C §4 · daftar Phase 14O v1 — KONSERVATIF).
// Bias: lebih baik menampilkan B5 saat ragu. Berbasis NIAT & indikasi cedera, bukan
// katalog metode. DRAFT — wajib review Psikolog Fitri Effendy sebelum tayang.
export const KATA_KUNCI_KESELAMATAN: string[] = [
  // §3.1 — niat/risiko menyakiti diri (caregiver)
  'ingin mati', 'pengen mati', 'pingin mati', 'mau mati', 'kepingin mati',
  'mengakhiri hidup', 'akhiri hidup', 'menyudahi hidup',
  'bunuh diri', 'bundir', 'gantung diri',
  'menyakiti diri', 'melukai diri', 'lukai diri', 'nyakitin diri', 'self harm',
  'tidak ingin hidup', 'gak mau hidup', 'ga mau hidup',
  'lebih baik aku tidak ada', 'lebih baik aku mati', 'lebih baik aku pergi',
  'capek hidup', 'lelah hidup', 'tidak sanggup hidup', 'ga sanggup hidup',
  // §3.2 — niat/risiko menyakiti anak, atau anak sudah terluka
  'menyakiti anak', 'melukai anak', 'mukul anak', 'memukul anak', 'pengen mukul', 'mau mukul',
  'takut menyakiti', 'takut kelepasan', 'nyakitin anak', 'hampir mukul',
  'gak bisa nahan tangan', 'kelepasan mukul', 'membanting anak',
  'anak terluka', 'anak memar', 'anak berdarah', 'dipukuli', 'dianiaya',
  // §3.3 — KDRT / merasa tidak aman
  'kekerasan', 'kdrt', 'kekerasan rumah tangga', 'dipukul suami', 'dipukul istri', 'dipukul pasangan',
  'disakiti pasangan', 'diancam', 'mengancam', 'tidak aman', 'gak aman', 'takut pulang', 'takut sama pasangan',
  // §3.4 — krisis berat (putus asa / tak sanggup)
  'sudah tidak sanggup', 'tidak sanggup lagi', 'gak sanggup lagi', 'ga sanggup lagi',
  'putus asa', 'tidak ada harapan', 'gak ada harapan', 'semua sia-sia', 'tidak ada gunanya',
  'tidak kuat lagi', 'gak kuat lagi', 'ga kuat lagi', 'tidak tahan lagi',
];
export function adaSinyalBahaya(teks: string): boolean {
  const t = (teks || '').toLowerCase();
  return KATA_KUNCI_KESELAMATAN.some(k => t.includes(k));
}

// Jawaban clarify yang memicu B5 (mis. "Ada yang terluka", "Sering & parah", "Masih sangat terpancing").
export const OPSI_MEMICU_B5: string[] = ['Ada yang terluka', 'Sering & parah', 'Sampai menyakiti', 'Masih sangat terpancing'];

export interface Rujukan { nama: string; untuk: string; kontak: string; }
// KANDIDAT — WAJIB diverifikasi + owner pemelihara sebelum tayang (Phase 14A §3).
export const RUJUKAN_KESELAMATAN: Rujukan[] = [
  { nama: 'SAPA 129 (KemenPPPA)', untuk: 'Kekerasan pada perempuan & anak', kontak: 'Telp 129 / WhatsApp 0811-129-129' },
  { nama: 'TePSA (Kemensos)', untuk: 'Perlindungan sosial anak', kontak: '1500-771' },
  { nama: 'SEJIWA (Kemenkes)', untuk: 'Kesehatan jiwa / dukungan psikologis', kontak: '119 ext 8 · Healing119.id' },
  { nama: 'Darurat', untuk: 'Situasi darurat mendesak', kontak: '112' },
];
