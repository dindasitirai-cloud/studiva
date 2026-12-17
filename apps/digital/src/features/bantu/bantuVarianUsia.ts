// Bantu — versi respons per kelompok usia (Phase 43b). DRAF, menunggu tinjauan Psikolog Fitri.
// Satu situasi tetap satu kartu; validasi + langkah menyesuaikan kelompok usia anak.
// Tidak ada versi yang cocok → respons dasar situasi dipakai.
// Kelompok: bayi (0–12 bln), batita (1–3 thn), prasekolah (3–6 thn).

export interface BantuVarianUsia {
  /** Kelompok usia (b03…u56) tempat versi ini dipakai. */
  kelompok: string[];
  validasi?: string;
  langkah: string[];
  /** Phase 47: nilai yang ditanam tiap langkah (sejajar dengan langkah); null = fondasi, tanpa chip. */
  nilaiLangkah?: (string | null)[];
  yangDiamati?: string;
}

const BAYI_AWAL = ['b03', 'b36'];
const BAYI_LANJUT = ['b69', 'b912'];
const BAYI = [...BAYI_AWAL, ...BAYI_LANJUT];
const BATITA = ['t1218', 't1824', 'u23'];
const PRASEKOLAH = ['u34', 'u45', 'u56'];

export const VARIAN_USIA_BANTU: Record<string, BantuVarianUsia[]> = {
  sulit_tidur: [
    {
      kelompok: BAYI_AWAL,
      validasi: 'Di bulan-bulan awal, bayi memang sering terbangun karena perutnya kecil dan jam tubuhnya masih terbentuk. Kamu tidak sendirian di malam-malam ini.',
      langkah: [
        'Perhatikan tanda mengantuk (menguap, menatap kosong, rewel) dan mulai menidurkan saat tanda itu muncul.',
        'Bedakan siang dan malam: siang terang dan ramai, malam redup dan tenang.',
        'Saat bangun malam, susui atau tenangkan dengan lampu redup berwarna hangat dan suara pelan.',
        'Tidurkan telentang di kasur datar tanpa bantal, selimut tebal, atau boneka.',
      ],
      yangDiamati: 'Tanda mengantuk apa yang paling sering muncul sebelum ia tertidur?',
    },
    {
      kelompok: BAYI_LANJUT,
      validasi: 'Di usia ini bayi sedang belajar banyak hal baru, seperti duduk dan merangkak, dan itu bisa membuat tidurnya berubah sementara.',
      langkah: [
        'Mulai urutan singkat begitu tanda lelah muncul (menguap, mengucek mata, rewel): ganti popok, susu, lagu atau doa, lalu lampu redup.',
        'Letakkan ia saat mengantuk tetapi masih terjaga. Bantu secukupnya: mulai dari suara, lalu sentuhan, baru gendongan bila perlu.',
        'Bila ia selalu tertidur sambil menyusu atau diayun, kurangi pelan-pelan. Misalnya, hentikan ayunan sebelum ia benar-benar terlelap.',
        'Pilih satu cara dan jalankan sama setiap malam selama sekitar seminggu sebelum menilai hasilnya.',
        'Beri banyak waktu di lantai pada siang hari untuk berlatih gerak barunya.',
      ],
      yangDiamati: 'Apakah ia lebih mudah tertidur saat urutannya sama tiap malam?',
    },
    {
      kelompok: BATITA,
      validasi: 'Batita sedang belajar bahwa ia punya kemauan sendiri, termasuk soal tidur. Menawar dan menolak adalah bagian dari itu.',
      langkah: [
        'Beri aba-aba sebelum bersiap tidur ("Satu lagu lagi, lalu kita ke kamar").',
        'Pakai urutan tetap yang bisa ia lihat: mandi, sikat gigi, buku, lampu redup.',
        'Tawarkan pilihan kecil ("Mau piyama biru atau kuning?") agar ia merasa ikut memutuskan.',
        'Bila menolak, akui perasaannya lalu tetap tenang pada urutan.',
      ],
      yangDiamati: 'Apakah pilihan kecil membuatnya lebih mau ikut urutan tidur?',
    },
    {
      kelompok: PRASEKOLAH,
      validasi: 'Anak prasekolah sering menunda tidur karena masih ingin bermain, atau karena imajinasinya membuat ia cemas di gelap.',
      langkah: [
        'Ajak ia membuat gambar urutan malamnya sendiri dan tempel di kamar.',
        'Sediakan waktu ngobrol singkat sebelum tidur tentang hal yang ia rasakan hari ini.',
        'Bila ia takut gelap, dengarkan dengan serius dan tawarkan lampu tidur kecil.',
        'Sepakati jam tidur bersama dan pegang dengan tenang tiap malam.',
      ],
      yangDiamati: 'Apakah ngobrol sebelum tidur membuatnya lebih tenang?',
    },
  ],

  tidak_mau_makan: [
    {
      kelompok: BAYI_LANJUT,
      validasi: 'Di awal MPASI, bayi sedang berkenalan dengan rasa dan tekstur baru. Menolak, melepeh, atau hanya mencicipi itu bagian dari belajar.',
      langkah: [
        'Tawarkan satu atau dua sendok dulu, lalu ikuti tanda kenyangnya (menoleh, menutup mulut).',
        'Biarkan ia menyentuh dan memegang makanannya, walau berantakan.',
        'Tawarkan makanan yang sama lagi di hari lain; bayi sering butuh beberapa kali mencoba.',
        'Makan bersama di meja agar ia melihat orang lain makan dengan santai.',
      ],
      yangDiamati: 'Tekstur atau rasa mana yang ia terima lebih mudah?',
    },
    {
      kelompok: BATITA,
      validasi: 'Batita sering pilih-pilih dan jumlah makannya naik-turun dari hari ke hari. Ini umum di usia ini.',
      langkah: [
        'Sajikan porsi kecil dengan satu makanan yang sudah ia kenal.',
        'Beri ia sendok, garpu kecil, dan gelasnya sendiri.',
        'Tawarkan pilihan di antara dua ("Mau wortel atau buncis dulu?").',
        'Akhiri waktu makan dengan tenang, tanpa membujuk atau menjanjikan hadiah.',
      ],
      yangDiamati: 'Apakah ia makan lebih banyak saat memegang alat makannya sendiri?',
    },
    {
      kelompok: PRASEKOLAH,
      validasi: 'Anak prasekolah senang punya peran. Makan sering terasa lebih menarik saat ia ikut menyiapkannya.',
      langkah: [
        'Ajak ia ikut memilih sayur saat belanja atau mencuci buah.',
        'Beri tugas kecil di dapur: mengaduk, menuang, menata piring.',
        'Biarkan ia mengambil sendiri porsinya dari wadah saji.',
        'Ngobrol tentang hari kalian di meja makan, bukan tentang berapa banyak yang dimakan.',
      ],
      yangDiamati: 'Apakah ia lebih mau mencoba makanan yang ia siapkan sendiri?',
    },
  ],

  tantrum: [
    {
      kelompok: BATITA,
      validasi: 'Batita merasakan emosi besar tapi kata-katanya masih sedikit. Tantrum adalah cara tubuhnya meluapkan itu, dan kehadiranmu yang tenang adalah yang paling menolong.',
      langkah: [
        'Pastikan ia aman, lalu tetap di dekatnya dengan suara pelan.',
        'Pakai kata sangat singkat: "Kamu marah. Ibu di sini."',
        'Tunggu reda tanpa menjelaskan panjang atau menawar.',
        'Setelah tenang, peluk bila ia mau, lalu lanjutkan kegiatan dengan sederhana.',
      ],
      yangDiamati: 'Apa pemicu yang paling sering: lapar, lelah, atau pergantian kegiatan?',
    },
    {
      kelompok: PRASEKOLAH,
      validasi: 'Anak prasekolah sudah punya lebih banyak kata, tapi saat emosinya memuncak kata-kata itu sering hilang sesaat. Ia sedang belajar mengelola perasaannya.',
      langkah: [
        'Tetap dekat dan tenang, turunkan badan setara mata anak.',
        'Namai perasaannya dan batasnya: "Kamu kecewa. Mainannya tetap di rak."',
        'Setelah reda, ajak ia membicarakan apa yang terjadi dengan kata-katanya sendiri.',
        'Buat bersama "pojok tenang" atau cara menenangkan diri yang bisa ia pakai lain kali.',
      ],
      yangDiamati: 'Apakah ia mulai bisa menyebut perasaannya sebelum emosinya memuncak?',
    },
  ],

  memukul: [
    {
      kelompok: ['b912'],
      validasi: 'Di usia ini, bayi sering memukul atau menggigit saat menjelajah atau bersemangat. Ia sedang belajar bahwa gerakan itu bisa menyakiti.',
      langkah: [
        'Tahan tangannya dengan lembut: "Pelan-pelan, elus saja."',
        'Tunjukkan gerakan yang lembut dengan tanganmu sendiri.',
        'Coba terjemahkan maksudnya: "Kamu mau lewat?" atau "Kamu mau main itu, ya?"',
        'Alihkan ke benda yang boleh dipukul atau digigit, seperti bantal, gendang, atau mainan gigit.',
        'Bila ia sering menggigit menjelang makan, beri camilan yang keras dan aman untuk digigit sebelum ia terlalu lapar.',
        'Tetap tenang; reaksi yang besar bisa membuatnya mengulang untuk melihat responsmu.',
      ],
      yangDiamati: 'Kapan ia memukul atau menggigit: menjelang makan, saat lelah, tumbuh gigi, di tempat ramai, atau saat kita sedang tegang?',
    },
    {
      kelompok: BATITA,
      validasi: 'Di usia ini, memukul sering muncul karena kemampuan bahasa belum secepat perasaannya. Ia butuh bantuan untuk menemukan cara lain.',
      langkah: [
        'Hentikan dengan lembut dan tegas: tahan tangannya, "Ibu tidak biarkan memukul."',
        'Namai perasaannya dan tunjukkan cara lain ("Kamu marah. Hentakkan kaki saja.").',
        'Pastikan yang dipukul aman dan diperhatikan.',
        'Latih kata singkat di saat tenang, misalnya "stop" atau "punyaku".',
      ],
      yangDiamati: 'Apakah ia mulai memakai kata atau gerakan lain saat marah?',
    },
    {
      kelompok: PRASEKOLAH,
      validasi: 'Anak prasekolah sudah mengerti bahwa memukul menyakiti, tapi saat emosi memuncak pengendalian dirinya masih berkembang.',
      langkah: [
        'Hentikan dengan tegas dan tenang, lalu pisahkan sejenak bila perlu.',
        'Setelah reda, ajak ia menceritakan apa yang terjadi dan apa yang ia rasakan.',
        'Ajak ia memikirkan cara memperbaiki keadaan, misalnya mengambilkan kompres atau menanyakan kabar temannya.',
        'Latih bersama kalimat untuk saat marah: "Aku tidak suka. Berhenti."',
      ],
      yangDiamati: 'Apakah ia mulai memakai kata-kata sebelum tangannya bergerak?',
    },
  ],

  konflik_saudara: [
    {
      kelompok: BATITA,
      validasi: 'Kemampuan berbagi tumbuh bertahap; di usia ini yang bisa dilatih adalah bergiliran dengan bantuan orang dewasa.',
      langkah: [
        'Pastikan aman lebih dulu dan pisahkan bila ada yang menyakiti.',
        'Pakai giliran yang jelas: "Kakak dulu sampai lagu selesai, lalu adik."',
        'Sediakan dua mainan serupa untuk barang yang sering direbutkan.',
        'Akui perasaan yang menunggu: "Kamu ingin sekali. Sebentar lagi giliranmu."',
      ],
      yangDiamati: 'Apakah tanda giliran yang jelas membuat mereka lebih sabar menunggu?',
    },
    {
      kelompok: PRASEKOLAH,
      validasi: 'Anak prasekolah sudah bisa diajak mencari jalan keluar bersama. Konflik adalah kesempatan mereka belajar bernegosiasi.',
      langkah: [
        'Pastikan aman, lalu dengarkan cerita masing-masing secara bergantian.',
        'Ulangi inti keinginan keduanya tanpa menentukan siapa yang salah.',
        'Tanyakan: "Apa ide kalian supaya dua-duanya bisa main?"',
        'Bantu mereka mencoba ide itu dan bicarakan lagi bila perlu ide lain.',
      ],
      yangDiamati: 'Apakah mereka mulai menawarkan ide sendiri untuk menyelesaikan rebutan?',
    },
  ],

  konflik_caregiver: [
    {
      kelompok: BAYI,
      validasi: 'Di tahun pertama, beda pendapat sering muncul soal tidur, menyusu, dan menggendong. Ini wajar, apalagi saat semua sedang lelah.',
      langkah: [
        'Bahas berdua jauh dari bayi, saat keduanya cukup istirahat.',
        'Sepakati satu rutinitas kecil dulu, misalnya urutan sebelum tidur.',
        'Tulis kesepakatan singkat agar pengasuh lain bisa mengikutinya.',
        'Tanyakan ke tenaga kesehatan bila beda pendapatnya soal makan atau kesehatan bayi.',
      ],
      yangDiamati: 'Apakah bayi lebih tenang saat rutinitasnya sama dari siapa pun yang menemani?',
    },
    {
      kelompok: [...BATITA, ...PRASEKOLAH],
      langkah: [
        'Bahas berdua jauh dari anak.',
        'Sepakati satu aturan kecil yang sama dulu, misalnya soal layar atau camilan.',
        'Tuangkan sebagai "cara kita" dan sampaikan ke anak bersama-sama.',
        'Tinjau ulang setelah beberapa hari dan sesuaikan bila perlu.',
      ],
    },
  ],

  saya_mudah_marah: [
    {
      kelompok: BAYI,
      validasi: 'Merawat bayi, apalagi dengan tidur yang terputus, bisa sangat menguras tenaga. Merasa kehilangan sabar bukan berarti kamu orang tua yang buruk.',
      langkah: [
        'Bila tangis bayi membuatmu sangat terpancing, letakkan bayi telentang di tempat tidurnya yang aman, lalu menjauh sebentar.',
        'Jangan pernah mengguncang bayi. Tarik napas beberapa kali di ruangan lain.',
        'Minta bantuan pasangan atau orang tepercaya untuk bergantian menemani.',
        'Bila perasaan ini sering muncul dan terasa berat, bicarakan dengan tenaga kesehatan atau profesional.',
      ],
      yangDiamati: 'Kapan biasanya rasa lelah itu memuncak, dan siapa yang bisa membantumu di jam itu?',
    },
  ],

  // Phase 46: "Saya ingin… lebih dekat dengan anak" (The Montessori Child — "Memupuk kedekatan").
  lebih_dekat: [
    {
      kelompok: BAYI,
      langkah: [
        'Tatap mata dan ajak bicara saat menyusui, mengganti popok, atau mandi.',
        'Tanggapi celoteh dan senyumnya, lalu tunggu ia membalas.',
        'Simpan gawai saat menyusui atau menidurkan.',
        'Nyanyikan lagu yang sama setiap menjelang tidur.',
      ],
      yangDiamati: 'Saat apa ia paling sering menatap dan tersenyum padamu?',
    },
    {
      kelompok: BATITA,
      langkah: [
        'Duduk di lantai dan ikuti permainannya beberapa menit tanpa mengarahkan.',
        'Makan bersama tanpa gawai.',
        'Ajak ikut kegiatanmu, seperti memasak atau menyiram tanaman, sambil mengobrol.',
        'Nyalakan musik dan menari bersama.',
      ],
      yangDiamati: 'Kegiatan apa yang membuatnya paling lama bertahan di dekatmu?',
    },
    {
      kelompok: PRASEKOLAH,
      langkah: [
        'Sediakan waktu berduaan 10–15 menit, ia yang memilih kegiatannya.',
        'Dengarkan ceritanya sampai selesai, tanpa langsung menasihati.',
        'Tunjukkan minat pada hal yang ia sukai.',
        'Ngobrol saat di perjalanan atau saat memasak bersama.',
        'Berkelakar bersama, karena tawa mendekatkan.',
      ],
      yangDiamati: 'Apakah ia lebih sering bercerita setelah ada waktu berduaan?',
    },
  ],

  // Phase 47: "Saya ingin… membangun kepercayaan" (The Montessori Child — "Membangun kepercayaan bersama anak").
  membangun_kepercayaan: [
    {
      kelompok: BAYI,
      langkah: [
        'Beri waktu ia meraih mainan sendiri sebelum dibantu.',
        'Biarkan ia mencoba memegang sendok atau gelas, walau berantakan.',
        'Tanggapi tangis dan panggilannya dengan konsisten.',
        'Katakan apa yang akan kamu lakukan sebelum menggendong atau mengganti popok.',
      ],
      nilaiLangkah: ['Keberanian', 'Kemandirian', null, null],
      yangDiamati: 'Apa yang sudah bisa ia lakukan sendiri bila diberi waktu?',
    },
    {
      kelompok: BATITA,
      langkah: [
        'Beri kesempatan melakukan sendiri, seperti mengambil buah, membawa piring kecil, atau membersihkan tumpahan.',
        'Saat ada yang tumpah atau pecah, ajak memperbaikinya bersama tanpa dimarahi.',
        'Tawarkan pilihan kecil, lalu hormati pilihannya.',
        'Jelaskan dengan jujur dan singkat, termasuk hal yang tidak menyenangkan, misalnya "Suntiknya sakit sebentar."',
      ],
      nilaiLangkah: ['Kemandirian', 'Keberanian', 'Kemandirian', null],
      yangDiamati: 'Tugas apa yang membuatnya bangga dan berkata "Aku bisa!"?',
    },
    {
      kelompok: PRASEKOLAH,
      langkah: [
        'Beri tanggung jawab nyata, seperti menyajikan minuman untuk tamu, memberi makan hewan peliharaan, atau membawa sampah.',
        'Hargai pendapatnya, dan libatkan ia saat membuat kesepakatan keluarga.',
        'Biarkan ia mendengar kamu berkata kepada orang lain bahwa kamu percaya padanya.',
        'Tahan diri untuk langsung menolong, dan biarkan ia merasakan akibat kecil dari lupa atau keliru, lalu bicarakan bersama.',
        'Jawab pertanyaannya dengan jujur dan lugas, sesuai usianya.',
      ],
      nilaiLangkah: ['Kemandirian', 'Keberanian', 'Keberanian', 'Kemandirian', null],
      yangDiamati: 'Apakah ia lebih sering berkata "Aku coba sendiri"?',
    },
  ],

  // Phase 56: "Saya ingin… anak bisa bermain sendiri" (The Montessori Baby bab 6; batita & prasekolah
  // dari The Montessori Child — kbm-008).
  // Phase 57: bayi yang belum berusia 1 tahun — empeng saat tidur tetap boleh (pedoman tidur aman AAP).
  berhenti_empeng: [
    {
      kelompok: BAYI_LANJUT,
      validasi: 'Untuk bayi yang belum berusia 1 tahun, empeng saat tidur boleh tetap dipakai karena dikaitkan dengan tidur yang lebih aman. Mulailah dari waktu ia terjaga.',
      langkah: [
        'Tawarkan empeng hanya saat ia mulai tidur. Bila terlepas setelah ia terlelap, tidak perlu dipasang lagi.',
        'Saat ia terjaga, simpan empeng di tempat tidur agar mulutnya bebas mengoceh, meniru suara, dan mencoba makanan.',
        'Saat ia rewel di siang hari, tenangkan dulu dengan gendongan, suara, atau lagu.',
        'Jangan mengoles empeng dengan madu atau gula, dan ganti empeng yang sudah retak atau lengket.',
      ],
      nilaiLangkah: [null, 'Cinta Ilmu', null, null],
      yangDiamati: 'Saat terjaga, apa yang ia lakukan dengan mulutnya ketika tidak memakai empeng?',
    },
  ],
  bermain_sendiri: [
    {
      kelompok: BAYI_AWAL,
      validasi: 'Bayi kecil pun bisa asyik sendiri: menatap mainan gantung, mengamati tangannya, atau meraih. Dari luar tampak tenang, padahal ia sedang belajar.',
      langkah: [
        'Baringkan bayi di alas gerak saat ia segar dan kenyang, dengan satu mainan gantung atau benda menarik di dekatnya.',
        'Letakkan mainan di dekatnya, bukan di tangannya atau digoyangkan di depan wajahnya.',
        'Duduk di dekatnya tanpa perlu bicara atau meniup mainannya agar bergerak.',
        'Selesai saat ia memalingkan wajah, tampak tidak nyaman, atau menangis.',
      ],
      nilaiLangkah: [null, 'Kemandirian', 'Cinta Ilmu', null],
      yangDiamati: 'Berapa lama ia menatap atau meraih sebelum memalingkan wajah?',
    },
    {
      kelompok: BAYI_LANJUT,
      validasi: 'Bayi yang mulai duduk dan merangkak senang menjelajah sendiri, asal ia tahu kita ada di dekatnya.',
      langkah: [
        'Sediakan rak rendah atau keranjang berisi 4–6 pilihan main, dan simpan sisanya untuk ditukar.',
        'Saat ia asyik, lakukan pekerjaanmu di ruangan yang sama, sambil sesekali menyapanya.',
        'Bila ia sudah terbiasa digendong terus, berbaringlah di sampingnya dulu, lalu bergeser sedikit demi sedikit.',
        'Saat pergi sebentar, beri tahu: "Aku ke dapur sebentar, nanti kembali," lalu sapa lagi saat kembali.',
      ],
      nilaiLangkah: [null, 'Kemandirian', null, 'Kemandirian'],
      yangDiamati: 'Apa yang paling lama membuatnya asyik, dan apa yang membuatnya mencari kita?',
    },
    {
      kelompok: BATITA,
      validasi: 'Batita senang bermain sendiri bila mainannya pas dan ia tahu kita ada di dekatnya.',
      langkah: [
        'Pajang sedikit mainan di rak rendah agar ia mudah memilih, dan tukar sesekali.',
        'Biarkan ia memimpin permainannya. Duduk di dekatnya tanpa mengarahkan.',
        'Awalnya kerjakan hal lain di ruangan yang sama, lalu lama-lama tinggalkan sebentar dan kembali lagi.',
        'Bila ia mencari kita, tanggapi dengan hangat lalu ajak kembali ke permainannya.',
      ],
      nilaiLangkah: [null, 'Kemandirian', 'Kemandirian', null],
      yangDiamati: 'Apakah waktu ia bermain sendiri makin panjang dari minggu ke minggu?',
    },
    {
      kelompok: PRASEKOLAH,
      validasi: 'Anak prasekolah bisa tenggelam lama dalam permainannya sendiri. Waktu bermain bebas tanpa jadwal padat memberinya ruang itu.',
      langkah: [
        'Sisihkan waktu bermain bebas setiap hari tanpa layar dan tanpa jadwal.',
        'Sediakan bahan terbuka seperti balok, kardus, atau bahan seni yang bisa ia ambil sendiri.',
        'Biarkan ia memimpin. Tanggapi bila ia mengajak, tanpa mengambil alih.',
        'Bila ia bilang bosan, tunggu sebentar. Bosan sering menjadi awal ide baru.',
      ],
      nilaiLangkah: [null, 'Kemandirian', null, 'Cinta Ilmu'],
      yangDiamati: 'Permainan apa yang ia ciptakan sendiri saat dibiarkan?',
    },
  ],

  // Phase 49d: "Saya ingin… anak lebih mandiri".
  lebih_mandiri: [
    {
      kelompok: ['b03'],
      validasi: 'Di minggu-minggu pertama, kemandirian dimulai dari rasa aman dan ruang untuk bergerak. Peran kita memberi keduanya.',
      langkah: [
        'Saat bayi asyik menatap wajah, cahaya, atau mainan gantung, jangan disela. Cukup temani di dekatnya.',
        'Saat tummy time, biarkan ia berusaha mengangkat kepalanya sendiri, sambil kamu menemani di depannya.',
        'Pilih pakaian yang leluasa agar tangan dan kakinya bebas bergerak.',
        'Tanggapi tangisnya dengan konsisten, karena rasa aman menjadi dasar keberanian mencoba nanti.',
      ],
      nilaiLangkah: [null, 'Kemandirian', null, null],
      yangDiamati: 'Apa yang paling lama ia tatap atau gerakkan saat dibiarkan?',
    },
    {
      kelompok: ['b36', 'b69', 'b912'],
      validasi: 'Sejak bayi, anak sudah ingin melakukan sendiri: meraih, menggenggam, berguling. Peran kita memberi ruang dan waktu.',
      langkah: [
        'Beri waktu ia meraih, menggenggam, atau berguling sendiri sebelum dibantu.',
        'Letakkan mainan sedikit di luar jangkauannya agar ia berusaha meraihnya.',
        'Saat ia asyik dengan mainannya, jangan disela. Cukup temani di dekatnya.',
        'Siapkan lantai yang luas dan aman, serta pakaian yang leluasa untuk bergerak.',
      ],
      nilaiLangkah: ['Kemandirian', 'Kemandirian', null, null],
      yangDiamati: 'Gerakan apa yang ia ulang-ulang sampai berhasil?',
    },
    {
      kelompok: BATITA,
      langkah: [
        'Kalau sesuatu terasa sulit, kerjakan bersama dulu. Kali berikutnya, bantu langkah pertamanya saja.',
        'Pecah kegiatan jadi langkah kecil, misalnya memakai celana: masukkan satu kaki, lalu kaki lainnya, lalu tarik ke atas.',
        'Jadikan tugasnya seru dan ikuti minatnya, misalnya menyiram tanaman dengan teko kecil.',
        'Beri waktu bermain sendiri, sementara kamu mengerjakan hal lain di ruangan yang sama.',
        'Siapkan rumah agar ia bisa sendiri, seperti pijakan kaki di wastafel dan gantungan baju yang rendah.',
      ],
      nilaiLangkah: ['Kemandirian', 'Kemandirian', 'Tanggung Jawab', 'Kemandirian', null],
      yangDiamati: 'Langkah mana yang sudah bisa ia lakukan tanpa bantuan?',
    },
    {
      kelompok: PRASEKOLAH,
      langkah: [
        'Pilih tugas sesuai usianya dan beri penopang, lalu kurangi bantuan sedikit demi sedikit.',
        'Ajak menyusun rencana: "Menurutmu, apa saja yang perlu kita siapkan untuk besok?"',
        'Libatkan dalam pekerjaan rumah yang nyata, seperti menyiapkan meja atau melipat baju.',
        'Kalau pilihannya aman, biarkan ia merasakan akibatnya tanpa kita selamatkan, lalu bicarakan bersama.',
        'Perpanjang waktu bermain sendiri: kamu ke ruangan sebelah sebentar, lalu kembali.',
      ],
      nilaiLangkah: ['Kemandirian', 'Kemandirian', 'Tanggung Jawab', 'Tanggung Jawab', 'Kemandirian'],
      yangDiamati: 'Apa yang sekarang ia kerjakan sendiri yang dulu masih dibantu?',
    },
  ],

  // Phase 49d: situasi "Anak minta dibantu terus" (18 bln–6 thn).
  minta_dibantu: [
    {
      kelompok: ['t1824', 'u23'],
      langkah: [
        'Amati dulu apa yang menghalanginya, lalu singkirkan, misalnya celana terlalu sempit atau gelas terlalu tinggi.',
        'Kerjakan bersama dulu, lalu serahkan langkah terakhirnya: "Ibu bantu masukkan kakinya, kamu yang tarik ke atas."',
        'Kalau pagi terasa buru-buru, sisihkan waktu lebih supaya ia sempat mencoba sendiri.',
        'Kalau ia sedang lelah atau ada perubahan di rumah, mungkin ia sedang ingin dekat. Peluk dan temani dulu.',
        'Tawarkan pilihan kecil agar ia merasa punya kendali: "Mau pakai baju merah atau biru?"',
      ],
      nilaiLangkah: ['Kemandirian', 'Kemandirian', null, null, 'Kemandirian'],
      yangDiamati: 'Langkah mana yang mau ia coba saat bantuannya dikurangi sedikit?',
    },
    {
      kelompok: PRASEKOLAH,
      langkah: [
        'Amati dulu apa yang menghalanginya, lalu singkirkan bersama.',
        'Tawarkan bantuan sedikit saja: "Ayah bantu yang ini, selanjutnya kamu lanjutkan sendiri."',
        'Kalau pagi terasa buru-buru, tata ulang rutinitas supaya ada waktu lebih, misalnya menyiapkan baju sejak malam.',
        'Kalau ia sedang lelah atau ada perubahan di rumah, mungkin ia sedang ingin dekat. Penuhi dulu kebutuhan itu.',
        'Beri kendali atas hal kecil: "Menurutmu, bagaimana kita bisa selesai bersiap lebih cepat?"',
        'Ajari cara minta tolong dengan tenang: "Bisa bantu aku yang ini?"',
      ],
      nilaiLangkah: ['Kemandirian', 'Kemandirian', null, null, 'Kemandirian', 'Kemandirian'],
      yangDiamati: 'Kapan ia paling sering minta dibantu, dan apa yang terjadi sebelumnya?',
    },
  ],
};

/**
 * Phase 47 — Kebiasaan Baik yang disambungkan ke panduan, per nilai. Urutan = prioritas;
 * yang tampil adalah yang pertama cocok usia anak. Cilukba (kb-008) sengaja tidak dipakai:
 * di 3–5 bln kaitannya dengan keberanian lemah.
 */
export const KEBIASAAN_TERKAIT_BANTU: Record<string, Record<string, string[]>> = {
  membangun_kepercayaan: {
    Keberanian: ['kb-010', 'kb-015', 'kb-026', 'kb-044', 'kb-051', 'kb-057', 'sit-4'],
    Kemandirian: ['kb-018', 'kbd-msiang-1', 'kb-022', 'kb-030', 'kb-034', 'mom-pulang-2', 'mom-bersiap-besok-1', 'kb-050', 'kb-056', 'kbd-mandi-1'],
  },
  // Phase 49d
  lebih_mandiri: {
    Kemandirian: ['kb-010', 'kb-015', 'kb-018', 'kbm-009', 'kbm-008', 'kbm-011', 'kbm-006', 'kbm-007'],
    'Tanggung Jawab': ['kb-022', 'kb-029', 'kb-039', 'kb-052', 'kbm-012', 'kbd-mmalam-1'],
  },
  minta_dibantu: {
    Kemandirian: ['kbm-010', 'kbm-009', 'kbm-006', 'kbm-011'],
  },
  // Phase 56
  bermain_sendiri: {
    Kemandirian: ['kbb-003', 'kbm-008', 'kbm-009'],
    'Cinta Ilmu': ['kbb-005', 'kb-013'],
  },
  jatuh_terbentur: {
    Keberanian: ['kbb-004'],
  },
  // Phase 58
  tumbuh_gigi: {
    Kemandirian: ['kbb-009'],
  },
  rewel_kursi_mobil: {
    'Hormat pada Sesama': ['kbb-001'],
  },
  // Phase 57
  tidak_mau_ditinggal: {
    'Hormat pada Sesama': ['kb-021'],
  },
  menolak_ganti_baju: {
    Kemandirian: ['kbb-008', 'kbb-002'],
    'Hormat pada Sesama': ['kbb-007', 'kbb-001'],
  },
};

/** Phase 49d — berapa Kebiasaan Baik per nilai yang ditampilkan di panduan (bawaan 1). */
export const JUMLAH_KEBIASAAN_TERKAIT: Record<string, number> = { lebih_mandiri: 2, minta_dibantu: 2 };
