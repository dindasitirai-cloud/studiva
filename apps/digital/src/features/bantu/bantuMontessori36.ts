// Bantu — situasi dari apendiks The Montessori Child (Davies & Uzodike), hanya untuk usia 3–6 tahun (36–71 bulan).
// DRAFT (menunggu_review), kenapaSumber null → lapisan sumber tidak tampil.
// Tampil dari seed hanya bila tabel bantu_situasi belum berisi baris tayang. Untuk masuk
// alur tinjauan Fitri, import bantu_montessori_3-6.csv di /rekah-admin/bantu.
import type { BantuSituasi } from './bantuSeed';

export const BANTU_MONTESSORI_36: BantuSituasi[] = [
  {
    slug: "salah_tata_bahasa", label: "Anak salah ucap atau salah kata", ringkas: "Keliru tata bahasa atau pilihan kata", kategori: "perilaku_anak", usiaMinBulan: 36, usiaMaxBulan: 71, status: 'menunggu_review',
    clarify: [{ pertanyaan: "Kelirunya seperti apa?", opsi: ["Salah ucap bunyi", "Susunan kalimat", "Salah pilih kata", "Mencampur dua bahasa"] }],
    respons: {
      validasi: "Keliru saat berbicara adalah bagian wajar dari belajar bahasa. Anak sedang mencoba aturan bahasa yang ia tangkap dari sekitarnya.",
      langkah: ["Tanggapi isi ceritanya lebih dulu, bukan cara ia mengucapkannya.", "Ulangi kalimatnya dengan benar secara wajar: \"Oh, kamu pergi ke pasar kemarin.\"", "Hindari meminta anak mengulang atau berkata \"bukan begitu\".", "Perbanyak obrolan sehari-hari agar ia sering mendengar contoh yang tepat."],
      yangDiamati: "Apakah anak tetap semangat bercerita, dan pelan-pelan memakai bentuk yang kamu contohkan?",
      kenapaSederhana: "Anak belajar dari contoh yang ia dengar berulang; ralatan langsung sering membuatnya enggan berbicara.",
      kenapaSumber: null,
    },
  },
  {
    slug: "jawab_satu_kata", label: "Anak menjawab satu kata saja", ringkas: "Jawaban pendek saat diajak ngobrol", kategori: "perilaku_anak", usiaMinBulan: 36, usiaMaxBulan: 71, status: 'menunggu_review',
    clarify: [{ pertanyaan: "Biasanya terjadi saat...", opsi: ["Ditanya tentang harinya", "Bicara dengan orang baru", "Hampir setiap saat"] }],
    respons: {
      validasi: "Banyak anak menjawab singkat, apalagi saat lelah atau saat pertanyaannya terlalu luas.",
      langkah: ["Contohkan jawaban satu kalimat utuh: \"Main bola. Oh, kamu main bola di taman.\"", "Ganti pertanyaan luas dengan yang lebih spesifik: \"Siapa yang ikut main?\"", "Ceritakan harimu lebih dulu sebagai contoh.", "Beri jeda hening sejenak agar anak sempat menyusun kalimat."],
      yangDiamati: "Apakah jawaban anak sedikit lebih panjang saat pertanyaannya spesifik atau saat kamu bercerita lebih dulu?",
      kenapaSederhana: "Anak menyusun kalimat dengan meniru pola yang sering ia dengar.",
      kenapaSumber: null,
    },
  },
  {
    slug: "menjawabkan_anak", label: "Ingin menjawabkan untuk anak", ringkas: "Saat anak ditanya orang lain dan lama menjawab", kategori: "relasional", usiaMinBulan: 36, usiaMaxBulan: 71, status: 'menunggu_review',
    clarify: [{ pertanyaan: "Siapa yang biasanya menjawabkan?", opsi: ["Saya sendiri", "Pasangan atau keluarga", "Orang yang bertanya"] }],
    respons: {
      validasi: "Wajar ingin membantu saat anak diam lama, apalagi di depan orang lain.",
      langkah: ["Tahan dulu dan beri anak waktu menjawab sendiri, misalnya hitung sampai lima dalam hati.", "Bila ia tampak bingung, ulangi pertanyaannya dengan lebih sederhana.", "Bila ia tetap diam, terima dengan ringan: \"Mungkin nanti ia mau cerita.\"", "Sepakati dengan keluarga untuk memberi anak kesempatan menjawab sendiri."],
      yangDiamati: "Apakah anak lebih sering menjawab sendiri saat diberi waktu?",
      kenapaSederhana: "Anak butuh kesempatan berlatih berbicara, termasuk dengan orang yang belum akrab.",
      kenapaSumber: null,
    },
  },
  {
    slug: "menebak_saat_membaca", label: "Anak menebak-nebak saat membaca", ringkas: "Menebak dari gambar atau hafal isi buku", kategori: "perilaku_anak", usiaMinBulan: 36, usiaMaxBulan: 71, status: 'menunggu_review',
    clarify: [{ pertanyaan: "Yang biasanya terjadi...", opsi: ["Menebak dari gambar", "Hafal isi buku", "Melewatkan kata yang sulit"] }],
    respons: {
      validasi: "Menebak dari gambar dan menghafal isi buku adalah bagian wajar dari belajar membaca. Anak sedang memahami bahwa tulisan punya arti.",
      langkah: ["Biarkan dan nikmati bukunya bersama, tanpa meralat setiap kata.", "Ajak anak menunjuk tiap kata saat membaca bagian yang ia hafal.", "Pilih buku latihan dengan kalimat pendek dan berulang.", "Tetap bacakan buku yang lebih sulit agar ia terus menikmati cerita."],
      yangDiamati: "Apakah anak mulai menunjuk kata satu per satu saat membaca bagian yang ia kenal?",
      kenapaSederhana: "Membaca tumbuh bertahap: dibacakan, dipandu, lalu mandiri.",
      kenapaSumber: null,
    },
  },
  {
    slug: "salah_menyebut_angka", label: "Anak salah menyebut angka", ringkas: "Keliru saat berhitung atau menyebut jumlah", kategori: "perilaku_anak", usiaMinBulan: 36, usiaMaxBulan: 71, status: 'menunggu_review',
    clarify: [{ pertanyaan: "Kelirunya biasanya...", opsi: ["Urutan angka terlewat", "Jumlah benda", "Membaca lambang angka"] }],
    respons: {
      validasi: "Keliru saat berhitung adalah bagian dari belajar. Kegiatan angka sebaiknya terasa seperti permainan, bukan ujian.",
      langkah: ["Tanggapi dengan ringan, lalu hitung ulang bersama sambil menyentuh tiap benda.", "Kembali ke jumlah yang lebih kecil bila anak tampak tegang.", "Sisipkan berhitung dalam kegiatan sehari-hari: tangga, piring, mobil yang lewat.", "Hindari menguji anak di depan orang lain."],
      yangDiamati: "Apakah anak tetap senang diajak berhitung?",
      kenapaSederhana: "Anak memahami angka lewat benda nyata yang dihitung berulang dalam suasana santai.",
      kenapaSumber: null,
    },
  },
  {
    slug: "keliru_kata_waktu", label: "Anak keliru memakai kata waktu", ringkas: "Semua yang sudah lewat disebut \"kemarin\"", kategori: "perilaku_anak", usiaMinBulan: 36, usiaMaxBulan: 71, status: 'menunggu_review',
    clarify: [{ pertanyaan: "Kata yang sering tertukar...", opsi: ["Kemarin dan besok", "Pagi, siang, malam", "Nama hari"] }],
    respons: {
      validasi: "Waktu adalah konsep yang abstrak. Wajar bila anak memakai \"kemarin\" untuk semua yang sudah lewat.",
      langkah: ["Tidak perlu meralat; tanggapi dengan kata yang tepat: \"Oh, waktu liburan bulan lalu ya.\"", "Pakai kalender bergambar dan coret tanggal bersama setiap pagi.", "Susun kartu kegiatan harian dari pagi sampai malam.", "Sebut penanda waktu saat bercerita: tadi pagi, kemarin, minggu lalu."],
      yangDiamati: "Apakah anak mulai memakai kata waktu yang berbeda-beda saat bercerita?",
      kenapaSederhana: "Pemahaman waktu tumbuh dari pengalaman berulang dengan rutinitas dan kata yang tepat.",
      kenapaSumber: null,
    },
  },
  {
    slug: "dapur_berantakan", label: "Dapur berantakan saat anak ikut memasak", ringkas: "Ingin melibatkan anak, tapi khawatir repot", kategori: "caregiver", usiaMinBulan: 36, usiaMaxBulan: 71, status: 'menunggu_review',
    clarify: [{ pertanyaan: "Yang paling merepotkan...", opsi: ["Tumpahan dan kotor", "Waktu jadi lama", "Khawatir soal keamanan"] }],
    respons: {
      validasi: "Melibatkan anak di dapur memang membuat pekerjaan lebih lama dan lebih berantakan. Wajar bila kamu ragu.",
      langkah: ["Siapkan tempat untuk setiap bahan, alat, dan sampah sebelum mulai.", "Takar dulu bahan untuk anak dan beri ia wadah sendiri.", "Kompor, oven, dan pisau tajam tetap di tangan orang dewasa; beri anak tugas yang aman seperti membilas atau mengaduk.", "Ajak anak membereskan bersama sebagai bagian dari memasak."],
      yangDiamati: "Apakah memasak bersama lebih tenang saat tempat dan tugasnya sudah disiapkan?",
      kenapaSederhana: "Persiapan kecil di awal mengurangi kekacauan dan membuat anak tahu apa yang bisa ia lakukan.",
      kenapaSumber: null,
    },
  },
  {
    slug: "kewalahan_berpakaian", label: "Anak kewalahan berpakaian sendiri", ringkas: "Ingin mandiri, tapi sulit memakai baju", kategori: "perilaku_anak", usiaMinBulan: 36, usiaMaxBulan: 71, status: 'menunggu_review',
    clarify: [{ pertanyaan: "Bagian yang paling sulit...", opsi: ["Kancing atau ritsleting", "Memakai celana atau kaus", "Sepatu", "Pagi selalu terburu-buru"] }],
    respons: {
      validasi: "Berpakaian sendiri terdiri dari banyak gerakan berbeda. Wajar bila anak kewalahan, apalagi saat terburu-buru.",
      langkah: ["Fokus pada satu keterampilan dulu, misalnya mengancing.", "Sediakan lebih banyak pakaian yang melatih keterampilan itu, dan pilih pakaian lain yang mudah dipakai.", "Berlatih di saat santai, bukan di pagi yang terburu-buru.", "Setelah mahir, tambahkan keterampilan berikutnya."],
      yangDiamati: "Apakah anak lebih percaya diri setelah berlatih satu keterampilan selama beberapa hari?",
      kenapaSederhana: "Anak lebih cepat mahir bila fokus pada satu keterampilan dan sering mengulanginya.",
      kenapaSumber: null,
    },
  },
  // Phase 45: kesepakatan ad hoc (The Montessori Child — "Meletakkan fondasi yang kuat").
  {
    slug: "sulit_berhenti", label: "Anak sulit berhenti atau menunda", ringkas: "Sulit menyudahi main atau menunda saat diminta", kategori: "perilaku_anak", usiaMinBulan: 36, usiaMaxBulan: 71, status: 'menunggu_review',
    clarify: [{ pertanyaan: "Biasanya terjadi saat...", opsi: ["Waktunya berhenti main", "Diminta membereskan sesuatu", "Bersiap pergi atau tidur"] }],
    respons: {
      validasi: "Wajar anak ingin menyelesaikan apa yang sedang ia kerjakan. Ia lebih mudah berhenti saat ikut menentukan kapan.",
      langkah: ["Buat kesepakatan saat suasana tenang: \"Mainnya selesai jam berapa?\"", "Biarkan anak memilih jamnya, walau terdengar lucu seperti jam 5.33.", "Saat waktunya tiba, ingatkan dengan ramah dan jelas: \"Sudah jam 5.33.\"", "Kalau ia menawar, cukup ulangi kesepakatannya dengan tenang, tanpa menjelaskan panjang."],
      yangDiamati: "Apakah anak lebih mudah berhenti saat ia sendiri yang memilih waktunya?",
      kenapaSederhana: "Anak lebih mau menepati janji yang ia buat sendiri daripada perintah dari luar.",
      kenapaSumber: null,
    },
  },
];
