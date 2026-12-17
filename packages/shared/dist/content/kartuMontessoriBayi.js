"use strict";
// ============================================================================
// Wawasan Tumbuh dari The Montessori Baby (Simone Davies & Junnifa Uzodike),
// Bab 6 "Aktivitas Montessori untuk Bayi" (edisi Indonesia hasil terjemahan mesin; ditulis ulang).
// Kartu bacaan orang tua (bab 6 dan bab 7), bentuk sama dengan kartuMontessori36.ts.
// DRAFT — belum ditinjau Psikolog Fitri Effendy, jadi sengaja tanpa reviewedBy.
// ============================================================================
Object.defineProperty(exports, "__esModule", { value: true });
exports.KARTU_MONTESSORI_BAYI = void 0;
const R = '[ref:davies-uzodike-2021-baby]';
const SUMBER = ['Simone Davies & Junnifa Uzodike, The Montessori Baby (bab aktivitas untuk bayi)'];
const SUMBER_HARIAN = ['Simone Davies & Junnifa Uzodike, The Montessori Baby (bab menerapkan dalam keseharian)'];
const BAYI = ['0-3m', '3-6m', '6-9m', '9-12m'];
const KONSEP = [
    {
        id: 'MB-bayi-PS-menyiapkan', ageKey: '0-3m', ageKeys: BAYI, domain: 'PS', alt: 'Bayi berbaring di alas gerak, orang tua duduk mengamati di dekatnya',
        title: 'Menyiapkan, bukan menghibur: awal bermain mandiri',
        terjadi: 'Bayi yang segar dan kenyang bisa asyik sendiri: menatap mainan gantung, meraih, atau mengamati tangannya. Dari luar tampak tenang, padahal ia sedang bekerja keras.',
        penting: 'Kemampuan bermain sendiri dibangun sejak bayi. Saat bayi memilih sendiri apa, bagaimana, dan berapa lama ia bermain, ia belajar berkonsentrasi dan merasa mampu.',
        lakukan: ['Siapkan alas gerak dan beberapa benda menarik dalam jangkauan, lalu mundur dan amati.', 'Letakkan mainan di dekatnya, bukan di tangannya atau digoyangkan di depan wajahnya.', 'Tahan pujian dan ajakan bicara saat ia asyik. Rayakan dalam hati, atau ceritakan nanti.'],
        perhatian: 'Bila bayi hampir tidak pernah tampak tertarik pada wajah, suara, atau benda di sekitarnya, ceritakan kepada dokter atau bidan.',
        sciTitle: 'Peran orang tua dalam permainan bayi',
        sections: [
            { judul: 'Bantu aku menghibur diriku sendiri', isi: `Ungkapan Montessori "bantu aku melakukannya sendiri" juga berlaku untuk bermain. Peran kita adalah memahami tahap perkembangan bayi, menyiapkan tempat yang aman, membawa bayi ke sana saat ia segar, lalu memberi waktu tanpa disela ${R}.` },
            { judul: 'Kapan menawarkan', isi: `Waktu terbaik adalah saat bayi waspada, kenyang, dan nyaman. Bila ia lelah, lapar, atau terlalu bersemangat, ia lebih butuh kita daripada mainan ${R}.` },
            { judul: 'Tenang itu bukan bosan', isi: `Permainan bayi sering tidak berisik. Bayi yang menatap mainan gantung lama-lama sedang belajar. Bila kita meniup mainannya agar bergerak lebih cepat karena mengira ia bosan, ia bisa kewalahan ${R}.` },
            { judul: 'Mainan yang hidup karena bayi', isi: `Pilih benda yang bergerak atau berbunyi karena tindakan bayi sendiri, bukan yang menyala dan bersuara sendiri. Dengan begitu bayi tetap menjadi pemeran utama dalam permainannya ${R}.` },
        ],
    },
    {
        id: 'MB-bayi-PS-berjuang', ageKey: '3-6m', ageKeys: ['3-6m', '6-9m', '9-12m'], domain: 'PS', alt: 'Bayi tengkurap berusaha meraih bola, orang tua menunggu di sampingnya',
        title: 'Berjuang atau frustrasi: kapan menunggu, kapan membantu',
        terjadi: 'Bayi sering berusaha keras: meraih yang agak jauh, membalikkan badan, atau mengeluarkan tangan yang tertindih. Usaha itu bisa tampak berat bagi kita yang melihat.',
        penting: 'Tantangan yang sedikit di atas kemampuannya membuat bayi berkembang. Bila selalu dibantu, ia kehilangan kesempatan merasakan berhasil sendiri.',
        lakukan: ['Selama ia masih berusaha dan tidak kesal, amati saja tanpa menolong.', 'Bila ia mulai frustrasi, dekati, sebut apa yang kamu lihat, dan tawarkan bantuan.', 'Bantu secukupnya, misalnya membebaskan tangannya, lalu biarkan ia menyelesaikan sendiri.'],
        perhatian: 'Bila bayi sering tampak sangat kesal saat bergerak, atau gerakannya tampak kaku atau lemas, ceritakan kepada dokter atau fisioterapis anak.',
        sciTitle: 'Bantuan secukupnya',
        sections: [
            { judul: 'Tantangan yang pas', isi: `Kita semua menikmati kegiatan di batas kemampuan kita: terlalu mudah membuat bosan, terlalu sulit membuat putus asa. Hal yang sama berlaku pada bayi ${R}.` },
            { judul: 'Membedakan berjuang dan frustrasi', isi: `Bayi yang berjuang masih fokus dan terus mencoba. Bayi yang frustrasi mulai merengek, menegang, atau menangis. Saat itulah kita mendekat dan memberi bantuan sekecil mungkin ${R}.` },
            { judul: 'Bila masih terlalu sulit', isi: `Untuk bayi yang lebih besar, kita bisa mencontohkan pelan lalu mengamati lagi, atau menyimpan mainannya dan menawarkannya beberapa minggu kemudian ${R}.` },
        ],
    },
    {
        id: 'MB-bayi-BH-dua-bahasa', ageKey: '0-3m', ageKeys: ['0-3m', '3-6m', '6-9m', '9-12m', '12-18m', '18-24m', '2-3y'], domain: 'BH', alt: 'Ayah dan ibu berbicara kepada bayi dalam bahasa yang berbeda',
        title: 'Dua bahasa di rumah, misalnya bahasa daerah dan bahasa Indonesia',
        terjadi: 'Bayi sedang dalam masa peka bahasa dan bisa menyerap lebih dari satu bahasa tanpa usaha khusus, asal ia sering mendengarnya dari orang yang dekat dengannya.',
        penting: 'Belajar dua bahasa tidak menghambat perkembangan bicara. Kosakatanya hanya terbagi ke dua bahasa, sehingga tiap bahasa bisa tampak lebih sedikit, padahal jumlah totalnya setara.',
        lakukan: ['Pilih cara yang konsisten: tiap orang memakai satu bahasa, atau bahasa menurut waktu dan tempat.', 'Beri setiap bahasa cukup waktu. Buku ini menyarankan sekitar 30% waktu seminggu untuk bahasa yang ingin dikuasai anak.', 'Tambah paparan lewat kakek-nenek, lagu, buku, atau kelompok bermain dalam bahasa itu.'],
        perhatian: 'Anak dwibahasa tetap mengikuti tahapan bahasa yang biasa. Bila anak tidak mengoceh, tidak menoleh saat dipanggil, atau belum ada kata di kedua bahasa menjelang usia 18 bulan, ceritakan kepada dokter atau terapis wicara.',
        sciTitle: 'Bagaimana bayi belajar dua bahasa',
        sections: [
            { judul: 'Satu orang, satu bahasa', isi: `Setiap orang tua memakai bahasa ibunya sendiri saat berbicara dengan bayi, sementara keluarga punya satu bahasa bersama. Konsistensi membantu bayi memisahkan kedua bahasa ${R}.` },
            { judul: 'Bahasa menurut waktu dan tempat', isi: `Keluarga juga bisa menyepakati kapan atau di mana sebuah bahasa dipakai. Misalnya bahasa daerah di rumah dan bahasa Indonesia di luar rumah ${R}.` },
            { judul: 'Bukan keterlambatan', isi: `Anak usia 1½ tahun yang memakai satu bahasa mungkin punya sepuluh kata. Anak dwibahasa mungkin punya lima kata di tiap bahasa. Kelihatannya lebih sedikit, padahal totalnya sama ${R}. Penelitian juga menunjukkan anak dwibahasa melewati tahapan bahasa pada waktu yang mirip dengan anak satu bahasa.` },
        ],
        sumberTambahan: ['Byers-Heinlein & Lew-Williams (2013), Bilingualism in the Early Years: What the Science Says'],
    },
    {
        id: 'MB-bayi-BH-buku', ageKey: '0-3m', ageKeys: [...BAYI, '12-18m'], domain: 'BH', alt: 'Bayi membuka buku papan bergambar binatang',
        title: 'Memilih buku untuk bayi',
        terjadi: 'Di bulan-bulan awal, bayi menikmati bunyi dan irama suara kita saat membaca. Sekitar 3–6 bulan ia mulai tersenyum pada halaman favorit. Menjelang setahun ia ingin membalik halaman sendiri.',
        penting: 'Bayi memahami dunia dari yang ia lihat dan alami. Buku tentang hal nyata membantunya menghubungkan gambar dengan benda di sekitarnya.',
        lakukan: ['Pilih buku papan yang kokoh dan tahan digigit.', 'Mulai dari gambar kontras, lalu gambar berwarna berlatar putih, lalu gambar yang lebih detail. Dari tanpa kata, satu kata, ke kalimat pendek.', 'Utamakan isi kehidupan nyata: hewan, makanan, kendaraan, keluarga. Biarkan ia membalik halaman, meski tidak sampai selesai.'],
        perhatian: 'Bila menjelang setahun bayi tidak pernah melihat ke arah gambar yang ditunjuk, ceritakan kepada dokter. Penglihatan dan pendengaran bisa diperiksa sejak dini.',
        sciTitle: 'Buku pertama bayi',
        sections: [
            { judul: 'Bunyi dulu, isi kemudian', isi: `Di bulan-bulan pertama, membaca lebih tentang mendengar bunyi dan irama bahasa daripada isi cerita. Kita bahkan boleh membacakan buku bacaan kita sendiri dengan suara keras ${R}.` },
            { judul: 'Kenyataan sebelum khayalan', isi: `Sampai sekitar usia 6 tahun, anak memahami dunia lewat hal yang ia lihat dan alami, dan banyak anak lebih menyukai buku realistis. Buku tentang hewan yang berpakaian dan menyetir mobil bisa ditunda dulu ${R}.` },
            { judul: 'Buku buatan sendiri', isi: `Album kecil berisi foto keluarga dan benda di rumah sering menjadi buku favorit, bahkan sampai anak lebih besar ${R}.` },
        ],
    },
    {
        id: 'MB-bayi-PS-mainan', ageKey: '0-3m', ageKeys: [...BAYI, '12-18m'], domain: 'PS', alt: 'Keranjang berisi kerincingan kayu, bola kain, dan sendok logam',
        title: 'Memilih mainan bayi: sedikit, sederhana, dan aman',
        terjadi: 'Bayi menjelajah dengan tangan dan mulut. Hampir semua yang ia pegang akan masuk ke mulutnya.',
        penting: 'Mainan yang baik untuk bayi sederhana, aman dimasukkan ke mulut, dan bergerak atau berbunyi karena tindakan bayi sendiri. Jumlah yang sedikit membantu ia berkonsentrasi.',
        lakukan: ['Pilih bahan alami seperti kayu, kain, karet, dan logam tahan karat. Pastikan catnya aman untuk anak.', 'Uji dengan tabung tisu toilet: benda yang muat masuk terlalu kecil untuk anak yang belum berusia 3 tahun.', 'Sediakan sedikit saja. Patokan awal: satu pilihan untuk bayi 1 bulan, dua untuk 2 bulan, sampai paling banyak 5–6. Simpan sisanya dan tukar bergantian.'],
        perhatian: 'Periksa mainan secara berkala dan buang yang retak atau bagiannya longgar. Simpan baterai kancing dan magnet kecil di luar jangkauan.',
        sciTitle: 'Kualitas di atas kuantitas',
        sections: [
            { judul: 'Bahan yang beragam', isi: `Logam terasa sejuk dan halus, kayu lebih hangat. Bahan alami memberi rasa sentuhan yang beragam dan biasanya lebih awet ${R}.` },
            { judul: 'Tidak perlu diajari', isi: `Mainan bayi yang baik bisa dipakai tanpa dicontohkan. Bagi bayi tidak ada cara yang benar atau salah, selama aman. Bila ia belum tertarik, simpan dulu dan coba lagi nanti ${R}.` },
            { judul: 'Tidak perlu mahal', isi: `Botol bekas, kotak makanan, dan kaleng bisa dipercantik dengan pita atau kertas. Pasar barang bekas dan buatan tangan juga menyediakan pilihan yang bagus ${R}.` },
        ],
    },
    // Phase 57 — bab 7 "Menerapkan dalam keseharian". DRAFT, review Psikolog Fitri Effendy.
    {
        id: 'MB-bayi-PS-ritme', ageKey: '0-3m', ageKeys: BAYI, domain: 'PS', alt: 'Lingkaran sederhana bergambar bayi bangun, menyusu, bermain, dan tidur',
        title: 'Ritme hari bayi: bangun, makan, main, tidur',
        terjadi: 'Hari bayi berputar dalam siklus yang berulang: bangun, menyusu atau makan, bermain, lalu tidur lagi. Jamnya bisa bergeser dari hari ke hari, tetapi urutannya cenderung sama.',
        penting: 'Urutan yang bisa diduga membuat bayi merasa aman. Ini bukan jadwal ketat dengan jam pasti, melainkan irama yang mengikuti tanda-tanda dari bayi.',
        lakukan: ['Setelah bangun dan menyusu, beri waktu bermain di alas gerak sebelum ia mengantuk lagi.', 'Kenali tanda lapar awal: membuka mulut, menoleh mencari, atau memasukkan tangan ke mulut. Menangis adalah tanda lapar yang paling akhir.', 'Kenali tanda lelah: menguap, menatap kosong, mengucek mata, atau rewel. Mulailah menidurkan begitu tanda ini muncul.'],
        perhatian: 'Bila bayi sering terlalu mengantuk untuk menyusu, jarang buang air kecil, atau berat badannya tidak naik, segera periksakan ke dokter atau bidan.',
        sciTitle: 'Mengikuti irama, bukan jam',
        sections: [
            { judul: 'Ritme, bukan jadwal', isi: `Jadwal mengikuti jam, sedangkan ritme mengikuti urutan kegiatan. Bayi tetap makan saat lapar dan tidur saat lelah, tetapi urutan harinya bisa ia duga ${R}.` },
            { judul: 'Ritual kecil yang berulang', isi: `Lagu yang sama sebelum tidur, atau menyapa pagi di depan jendela, memberi bayi petunjuk tentang apa yang akan terjadi berikutnya ${R}.` },
            { judul: 'Bangun, makan, lalu main', isi: `Bermain setelah makan, bukan sebelum tidur, membuat bayi tidak selalu tertidur sambil menyusu. Ia bermain saat segar dan kenyang, lalu tidur saat tanda lelah muncul ${R}.` },
            { judul: 'Berubah seiring usia', isi: `Di bulan-bulan awal siklusnya pendek dan berulang siang dan malam. Seiring bertambah usia, waktu terjaganya makin panjang dan jumlah tidur siangnya berkurang ${R}.` },
        ],
        sumberUtama: SUMBER_HARIAN,
    },
    {
        id: 'MB-bayi-SE-perawatan', ageKey: '0-3m', ageKeys: [...BAYI, '12-18m', '18-24m'], domain: 'SE', alt: 'Orang tua mengganti popok bayi sambil saling menatap dan tersenyum',
        title: 'Ganti popok, mandi, dan berpakaian: waktu untuk terhubung',
        terjadi: 'Dalam sehari, bayi diganti popok, dimandikan, dan dipakaikan baju berkali-kali. Kegiatan ini sering kita kerjakan cepat-cepat agar segera selesai.',
        penting: 'Perawatan sehari-hari adalah waktu berdua yang paling sering terjadi. Bila dilakukan pelan dan bayi diajak terlibat, ia belajar bahwa tubuhnya dihargai dan ia bisa ikut membantu.',
        lakukan: ['Sebelum mulai, ceritakan apa yang akan dilakukan dan tunggu sebentar sampai ia menanggapi.', 'Gunakan tangan yang lembut dan gerakan yang pelan. Sebut bagian tubuhnya dengan nama yang benar.', 'Beri ia peran kecil: mengulurkan tangan, mengangkat kaki, atau memegang popok bersih.'],
        perhatian: 'Bila ruam popok tidak membaik, kulit lecet atau berdarah, atau bayi tampak kesakitan saat bagian tubuh tertentu disentuh, periksakan ke dokter.',
        sciTitle: 'Perawatan yang menghargai bayi',
        sections: [
            { judul: 'Tangan yang memberi tahu', isi: `Bayi merasakan beda antara tangan yang terburu-buru dan tangan yang tenang. Gerakan pelan memberinya waktu untuk memahami apa yang terjadi pada tubuhnya ${R}.` },
            { judul: 'Nama yang benar, nada yang biasa', isi: `Menyebut bagian tubuh dengan nama sebenarnya, dengan nada yang sama seperti menyebut "tangan" atau "kaki", membuat anak tidak menganggap tubuhnya memalukan. Komentar seperti "ih, bau" sebaiknya dihindari ${R}.` },
            { judul: 'Saat ia mulai menolak', isi: `Bayi yang lebih besar sering meronta saat diminta berbaring. Mengganti popok sambil ia berdiri, menunggu ia selesai bermain, atau memberi pilihan kecil membuat perawatan lebih lancar ${R}.` },
            { judul: 'Kerja sama yang tumbuh', isi: `Bayi yang sejak awal diajak terlibat lama-lama mengulurkan tangan sendiri, mendorong lengannya ke lubang baju, lalu mencoba berpakaian sendiri ${R}.` },
        ],
        sumberUtama: SUMBER_HARIAN,
    },
    {
        id: 'MB-bayi-KS-makan-sendiri', ageKey: '6-9m', ageKeys: ['6-9m', '9-12m', '12-18m', '18-24m'], domain: 'KS', alt: 'Bayi duduk di kursi makan memegang gelas kecil dan potongan makanan',
        title: 'Makan bersama dan belajar makan sendiri',
        terjadi: 'Begitu mulai MPASI, bayi ingin ikut memegang makanan dan sendok. Makannya berantakan dan butuh waktu lama.',
        penting: 'Saat ikut makan sendiri, bayi melatih tangannya, belajar mengenali rasa kenyang, dan merasa menjadi bagian dari meja makan keluarga.',
        lakukan: ['Dudukkan ia tegak di kursi makan atau meja rendah, dan makan bersama keluarga bila bisa.', 'Tawarkan potongan makanan lunak yang bisa ia genggam, sendok atau garpu kecil, dan gelas kecil terbuka berisi sedikit air.', 'Bagi peran: orang dewasa menentukan apa, kapan, dan di mana makan. Anak menentukan mau makan atau tidak, dan berapa banyak.'],
        perhatian: 'Selalu dampingi bayi saat makan dalam posisi duduk tegak. Hindari makanan bulat dan keras seperti kacang utuh, anggur utuh, atau potongan sosis bulat. Untuk jenis, jumlah, dan tekstur MPASI, ikuti panduan dokter dan IDAI.',
        sciTitle: 'Makan sebagai pengalaman bersama',
        sections: [
            { judul: 'Refleks muntah dan tersedak itu berbeda', isi: `Refleks muntah adalah cara bayi mendorong makanan yang terlalu besar keluar dari mulut. Ia bisa batuk dan wajahnya memerah, tetapi masih bersuara. Tersedak berbeda: jalan napas tertutup, bayi tidak bisa bersuara atau menangis, dan butuh pertolongan segera. Karena itu, sebaiknya orang tua ikut pelatihan pertolongan pertama ${R}.` },
            { judul: 'Pembagian peran', isi: `Ellyn Satter menamai cara ini pembagian tanggung jawab dalam memberi makan. Orang dewasa menyediakan makanan bergizi dan suasana yang tenang, sedangkan anak memutuskan seberapa banyak ia makan. Cara ini membantu anak tetap peka pada rasa lapar dan kenyangnya.` },
            { judul: 'Alat yang pas untuk tangan kecil', isi: `Gelas kecil terbuka, sendok dan garpu berukuran anak, serta piring yang tidak mudah bergeser membantu bayi mencoba sendiri. Tumpahan adalah bagian dari belajar. Sediakan lap kecil agar ia ikut membersihkan ${R}.` },
            { judul: 'Belajar dengan meniru', isi: `Saat duduk makan bersama, bayi melihat cara orang dewasa makan, minum, dan bercakap di meja. Ia belajar lebih banyak dari contoh ini daripada dari bujukan ${R}.` },
        ],
        sumberUtama: SUMBER_HARIAN,
        sumberTambahan: ['Ellyn Satter Institute, Division of Responsibility in Feeding'],
    },
    {
        id: 'MB-SE-adik-baru', ageKey: '12-18m', ageKeys: ['12-18m', '18-24m', '2-3y', '3-4y', '4-5y', '5-6y'], domain: 'SE', alt: 'Kakak duduk di samping orang tua yang menggendong adik bayi',
        title: 'Menyambut adik baru: menyiapkan kakak',
        terjadi: 'Kehadiran adik mengubah banyak hal bagi kakak: perhatian orang tua terbagi, rutinitas berubah, dan rumah terasa berbeda. Wajar bila kakak cemburu, lebih manja, atau kembali melakukan hal yang sudah lama ia tinggalkan.',
        penting: 'Kakak tidak perlu langsung menyayangi adiknya. Yang ia butuhkan adalah keyakinan bahwa tempatnya di keluarga tetap aman.',
        lakukan: ['Sebelum adik lahir, ceritakan apa yang akan terjadi: bayi akan sering menangis, menyusu, dan tidur, dan siapa yang menemani kakak saat Ibu melahirkan.', 'Sediakan waktu khusus berdua dengan kakak setiap hari, walau hanya 10 menit, tanpa adik dan tanpa ponsel.', 'Terima semua perasaannya, tetapi tidak semua perilakunya: "Kamu boleh kesal pada adik. Kamu tidak boleh memukulnya."'],
        perhatian: 'Bila kakak terus berusaha menyakiti adiknya, atau perubahan perilakunya berlangsung berbulan-bulan dan membuat keluarga kewalahan, bicarakan dengan psikolog anak.',
        sciTitle: 'Dari anak tunggal menjadi kakak',
        sections: [
            { judul: 'Menyiapkan sebelum lahir', isi: `Membaca buku tentang bayi baru, melihat foto kakak saat masih bayi, dan berlatih menggendong boneka membantu kakak membayangkan apa yang akan datang ${R}.` },
            { judul: 'Peran, bukan beban', isi: `Tawarkan peran kecil bila ia mau, seperti mengambilkan popok atau memilihkan baju adik. Jangan memaksanya membantu, dan hindari "Kamu kan sudah besar" saat ia ingin dimanja ${R}.` },
            { judul: 'Waktu khusus', isi: `Waktu berdua yang rutin, dengan kakak yang memilih kegiatannya, mengisi kembali rasa aman yang terguncang setelah adik lahir ${R}.` },
            { judul: 'Semua perasaan boleh', isi: `Saat kakak berkata "Kembalikan adik ke rumah sakit", dengarkan dan sebut perasaannya. Perasaan yang diterima lebih cepat reda. Batas tetap dipegang untuk perilaku yang menyakiti ${R}.` },
        ],
        sumberUtama: SUMBER_HARIAN,
    },
    // Phase 58 — bab 7, tahap kedua. DRAFT, review Psikolog Fitri Effendy.
    {
        id: 'MB-bayi-KG-mulut', ageKey: '0-3m', ageKeys: [...BAYI, '12-18m'], domain: 'KG', alt: 'Bayi duduk sambil menggigit kerincingan kayu',
        title: 'Kenapa bayi memasukkan semua benda ke mulut',
        terjadi: 'Hampir semua benda yang bayi pegang akan masuk ke mulutnya: mainan, ujung selimut, bahkan jari kakinya sendiri.',
        penting: 'Mulut adalah bagian tubuh bayi yang paling peka. Dengan mulutnya ia mengenali bentuk, tekstur, dan rasa. Ini cara belajar, bukan kebiasaan yang perlu dilarang.',
        lakukan: ['Sediakan benda yang aman dimasukkan ke mulut: kayu, kain, karet, dan logam tahan karat yang mudah dicuci.', 'Simpan benda kecil di luar jangkauan. Benda yang muat masuk ke tabung tisu toilet terlalu kecil untuk anak yang belum berusia 3 tahun.', 'Bila anak yang lebih besar memasukkan benda ke mulut, tunjukkan cara lain memakainya, misalnya memasukkan koin ke celah celengan.'],
        perhatian: 'Simpan baterai kancing, magnet kecil, obat, dan cairan pembersih di tempat terkunci. Bila anak tersedak atau diduga menelan baterai atau magnet, segera ke IGD.',
        sciTitle: 'Menjelajah dengan mulut',
        sections: [
            { judul: 'Bagian tubuh yang paling siap', isi: `Saraf di sekitar mulut termasuk yang paling awal matang, karena bayi perlu menyusu sejak lahir. Itu sebabnya mulut menjadi alat menjelajah yang paling tajam di bulan-bulan pertama ${R}.` },
            { judul: 'Pelan-pelan berpindah ke tangan', isi: `Menjelang akhir tahun pertama sampai sekitar 16 bulan, tangan makin peka dan bayi mulai lebih tertarik memakai benda daripada menggigitnya. Kebiasaan memasukkan benda ke mulut biasanya ikut mereda ${R}.` },
            { judul: 'Empeng dan botol', isi: `Anak yang masih sering mengisap empeng atau botol kadang lebih lama berada di tahap ini. Biasanya ikut mereda setelah empeng dan botol tidak dipakai lagi ${R}.` },
        ],
        sumberUtama: SUMBER_HARIAN,
    },
    {
        id: 'MB-bayi-KS-tidur-berubah', ageKey: '3-6m', ageKeys: ['3-6m', '6-9m', '9-12m', '12-18m'], domain: 'KS', alt: 'Bayi duduk di kasurnya pada malam hari, orang tua duduk di sampingnya',
        title: 'Saat tidur bayi tiba-tiba berubah',
        terjadi: 'Bayi yang tadinya tidur nyenyak mendadak sering terbangun atau sulit tertidur. Ini sering terjadi di sekitar usia 4, 8, dan 12 bulan.',
        penting: 'Masa ini sering disebut regresi tidur, padahal biasanya menandai kemajuan. Bayi sedang menguasai kemampuan baru, dan tidurnya ikut menyesuaikan.',
        lakukan: ['Beri bantuan lebih untuk sementara, misalnya duduk di dekatnya atau menepuk pelan. Ini bagian yang wajar dari masa ini.', 'Pertahankan urutan sebelum tidur yang sama setiap malam.', 'Beri banyak waktu di siang hari untuk berlatih gerak barunya, lalu kurangi bantuan lagi saat ia tampak siap.'],
        perhatian: 'Bila tidurnya terganggu disertai demam, napas mendengkur keras atau tersengal, atau ia tampak sakit, periksakan ke dokter.',
        sciTitle: 'Tidur yang ikut tumbuh',
        sections: [
            { judul: 'Sekitar 4 bulan', isi: `Bayi menjadi lebih waspada dan sadar akan sekitarnya, sehingga lebih sulit tertidur ${R}.` },
            { judul: 'Sekitar 8 bulan', isi: `Banyak bayi mulai merangkak, duduk sendiri, atau menarik badan untuk berdiri. Mereka sibuk dengan kemampuan barunya, bahkan di tempat tidur ${R}.` },
            { judul: 'Sekitar 12 bulan', isi: `Bayi mulai berdiri dan berjalan, makin paham bahwa benda dan orang tetap ada walau tidak terlihat, dan sebagian beralih ke satu kali tidur siang ${R}.` },
            { judul: 'Membantu, lalu mundur lagi', isi: `Di masa ini kita boleh kembali membantu lebih banyak. Setelah masanya lewat, amati kapan ia siap tidur dengan bantuan yang lebih sedikit ${R}.` },
        ],
        sumberUtama: SUMBER_HARIAN,
    },
    {
        id: 'MB-bayi-KS-kamar-sendiri', ageKey: '6-9m', ageKeys: ['6-9m', '9-12m', '12-18m', '18-24m'], domain: 'KS', alt: 'Orang tua dan bayi bermain di lantai kamar bayi pada siang hari',
        title: 'Memindahkan bayi ke kamarnya sendiri',
        terjadi: 'Banyak keluarga ingin memindahkan bayi dari kamar orang tua ke kamarnya sendiri. Ada juga yang memilih tetap sekamar lebih lama, dan keduanya sama-sama pilihan keluarga.',
        penting: 'Bayi lebih mudah tidur di tempat yang sudah ia kenal. Mengenalkan kamarnya di siang hari membuat kamar itu terasa akrab sebelum dipakai tidur malam.',
        lakukan: ['Habiskan waktu bermain bersama di kamar barunya pada siang hari selama beberapa hari.', 'Mulai dari tidur siang di kamar itu, baru kemudian tidur malam.', 'Pakai urutan sebelum tidur yang sama seperti biasa, dan tetap datangi saat ia terbangun.'],
        perhatian: 'AAP menyarankan bayi tidur sekamar dengan orang tua, di tempat tidurnya sendiri, setidaknya 6 bulan pertama. Di kamar mana pun, bayi tidur telentang di alas yang datar dan keras tanpa bantal, selimut tebal, atau boneka.',
        sciTitle: 'Pindah kamar dengan tenang',
        sections: [
            { judul: 'Kenalkan dulu di siang hari', isi: `Waktu bermain di kamar barunya membuat bayi terbiasa dengan cahaya, suara, dan baunya. Kamar itu tidak terasa asing saat malam tiba ${R}.` },
            { judul: 'Tempat tidur sebagai titik acuan', isi: `Tempat tidur yang selalu sama membantu bayi mengenali kapan waktunya beristirahat. Bila kelak memakai kasur lantai, pastikan seisi kamar aman untuk dijelajahi, atau pasang pagar di pintu ${R}.` },
            { judul: 'Dari dekat ke lebih jauh', isi: `Bantuan bisa dikurangi bertahap: duduk di samping kasurnya, lalu sedikit lebih jauh, lalu di dekat pintu, sampai ia bisa tertidur sendiri ${R}.` },
        ],
        sumberUtama: SUMBER_HARIAN,
        sumberTambahan: ['American Academy of Pediatrics (2022), Sleep-Related Infant Deaths: Updated 2022 Recommendations'],
    },
];
exports.KARTU_MONTESSORI_BAYI = KONSEP.map(k => ({
    id: k.id,
    ageKey: k.ageKey,
    ...(k.ageKeys ? { ageKeys: k.ageKeys } : {}),
    domain: k.domain,
    title: k.title,
    photo: { src: '', alt: k.alt },
    readMinutes: 2,
    summary: { terjadi: k.terjadi, penting: k.penting, lakukan: [...k.lakukan], perhatian: k.perhatian },
    scientific: {
        title: k.sciTitle,
        readMinutes: Math.max(3, k.sections.length + 1),
        sections: k.sections.map(s => ({ type: 'own', judul: s.judul, isi: s.isi })),
    },
    sources: [...(k.sumberUtama ?? SUMBER), ...(k.sumberTambahan ?? [])],
}));
//# sourceMappingURL=kartuMontessoriBayi.js.map