"use strict";
// ============================================================================
// Wawasan Tumbuh dari The Montessori Baby (Simone Davies & Junnifa Uzodike),
// Bab 6 "Aktivitas Montessori untuk Bayi" (edisi Indonesia hasil terjemahan mesin; ditulis ulang).
// 5 kartu bacaan orang tua, bentuk sama dengan kartuMontessori36.ts.
// DRAFT — belum ditinjau Psikolog Fitri Effendy, jadi sengaja tanpa reviewedBy.
// ============================================================================
Object.defineProperty(exports, "__esModule", { value: true });
exports.KARTU_MONTESSORI_BAYI = void 0;
const R = '[ref:davies-uzodike-2021-baby]';
const SUMBER = ['Simone Davies & Junnifa Uzodike, The Montessori Baby (bab aktivitas untuk bayi)'];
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
    sources: [...SUMBER, ...(k.sumberTambahan ?? [])],
}));
//# sourceMappingURL=kartuMontessoriBayi.js.map