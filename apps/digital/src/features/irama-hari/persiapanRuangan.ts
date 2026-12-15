// =============================================================
// Persiapan rumah per ruangan (Phase 39) — konten & logika murni.
// Sumber: The Montessori Child (Davies & Uzodike), hlm. 84–108, ditulis ulang jadi
// tindakan + butir prasekolah Phase 27. Butir usia 6–12 tidak dimasukkan.
// SEMUA copy DRAFT → tinjauan Psikolog Fitri Effendy (butir keamanan diutamakan).
// =============================================================
import { persiapanRumah, tahapRumah, AMAN_REMINDER } from './kontenMetadata';
import type { KategoriPersiapan, BarisAksiPersiapan } from './kontenMetadata';

export type IdRuangan = 'seluruh' | 'depan' | 'keluarga' | 'dapur' | 'tidur' | 'pakaian' | 'mandi' | 'saudara';

export interface RuanganPersiapan { id: IdRuangan; nama: string; petunjuk: string; warna: string; hanyaBanyakAnak?: boolean }

export interface ItemPersiapanRuang {
  id: string;
  ruangan: IdRuangan;
  kategori: KategoriPersiapan;
  esensial: boolean;
  judul: string;
  kenapa?: string;
  cara?: string;
  sumber: string;
  /** Judul versi Phase 27: status lama (Reminder) yang tersimpan dengan judul ini tetap dikenali. */
  judulLama?: string;
  /** Opsi jawaban r_aman yang menaikkan butir ini ke "Mulai dari sini". */
  dariAman?: string[];
}

/** Warna kartu ruangan dari palet Langit Peony (tailwind: mawar, langit, kuning, madu, ungu, daun, pucuk).
 *  Teks & ikon di atasnya memakai Plum #6E3B57 (kontras ≥4,5:1). */
export const RUANGAN: RuanganPersiapan[] = [
  { id: 'seluruh', nama: 'Di seluruh rumah', petunjuk: 'Keamanan, tempat barang, rotasi mainan', warna: '#F8B9D4' },
  { id: 'depan', nama: 'Ruang depan', petunjuk: 'Sepatu, tas, cermin', warna: '#CFE1FB' },
  { id: 'keluarga', nama: 'Ruang keluarga', petunjuk: 'Rak mainan, tikar, buku', warna: '#FFE29A' },
  { id: 'dapur', nama: 'Dapur dan area makan', petunjuk: 'Area kerja, alat kecil, air minum', warna: '#F6B860' },
  { id: 'tidur', nama: 'Kamar tidur anak', petunjuk: 'Kasur rendah, lampu, sudut tenang', warna: '#C9B8F0' },
  { id: 'pakaian', nama: 'Berpakaian', petunjuk: 'Gantungan rendah, laci berlabel', warna: '#CDE6D5' },
  { id: 'mandi', nama: 'Kamar mandi', petunjuk: 'Bangku pijakan, sabun, handuk', warna: '#A9CBF9' },
  { id: 'saudara', nama: 'Bila ada lebih dari satu anak', petunjuk: 'Rak bertingkat, sudut sendiri', warna: '#F0E8F4', hanyaBanyakAnak: true },
];

const ITEM_PRASEKOLAH: ItemPersiapanRuang[] = [
  { id: 's5', ruangan: 'seluruh', kategori: 'keamanan', esensial: true, judul: 'Korek, pemantik, dan cairan mudah terbakar disimpan terkunci',
    kenapa: 'Anak prasekolah penasaran dengan api dan tangannya sudah cukup terampil untuk menyalakan pemantik.',
    cara: 'Simpan di lemari atau laci berkunci, jauh dari jangkauan dan pandangan anak. Bicarakan soal api hanya saat ada orang dewasa yang mendampingi.',
    sumber: 'phase27', judulLama: 'Simpan korek & pemantik terkunci', dariAman: ['Korek/pemantik terjangkau'] },
  { id: 's6', ruangan: 'seluruh', kategori: 'keamanan', esensial: true, judul: 'Jangkar furnitur dan pengaman jendela tetap terpasang',
    kenapa: 'Anak 3–6 tahun makin kuat dan senang memanjat rak, lemari, atau kursi di dekat jendela.',
    cara: 'Ikat rak, lemari, dan TV ke dinding dengan tali atau braket. Pastikan pengaman jendela terkunci, dan jauhkan kursi atau meja dari jendela.',
    sumber: 'phase27', judulLama: 'Pertahankan jangkar furnitur & pengaman jendela', dariAman: ['Jendela tanpa pengaman', 'Furnitur belum dijangkar'] },
  { id: 's4', ruangan: 'seluruh', kategori: 'keamanan', esensial: true, judul: 'Benda berbahaya di luar jangkauan',
    kenapa: 'Anak yang sudah mandiri bergerak bebas di rumah, jadi yang berbahaya perlu tidak terjangkau sejak awal.',
    cara: 'Pindahkan obat, cairan pembersih, dan pembasmi serangga ke tempat tinggi atau terkunci. Rapikan kabel. Simpan benda tajam sampai cara memakainya sudah diajarkan.',
    sumber: 'montessori-child' },
  { id: 's1', ruangan: 'seluruh', kategori: 'penataan', esensial: true, judul: 'Tiap barang punya tempat tetap',
    kenapa: 'Saat tiap barang punya tempat, anak tahu ke mana mengambil dan mengembalikannya, sehingga ia bisa ikut membereskan rumah sendiri.',
    cara: 'Tentukan satu tempat untuk tiap jenis barang dan pakai tempat yang sama setiap hari. Tunjukkan pada anak sambil membereskan bersama.',
    sumber: 'montessori-child' },
  { id: 's2', ruangan: 'seluruh', kategori: 'penataan', esensial: true, judul: 'Pajang barang secukupnya',
    kenapa: 'Barang yang terlalu banyak membuat rumah cepat berantakan dan anak sulit memilih.',
    cara: 'Simpan barang yang jarang dipakai. Sisakan di tempat terbuka hanya yang benar-benar digunakan.',
    sumber: 'montessori-child' },
  { id: 's3', ruangan: 'seluruh', kategori: 'penataan', esensial: true, judul: 'Rotasi mainan',
    kenapa: 'Pilihan yang sedikit membantu anak fokus dan bermain lebih lama. Mainan yang ditukar terasa baru lagi.',
    cara: 'Pajang sebagian kecil mainan di rak dan simpan sisanya di kotak. Tukar sebagian saat anak mulai jarang memainkannya.',
    sumber: 'montessori-child' },
  { id: 's12', ruangan: 'seluruh', kategori: 'logistik', esensial: true, judul: 'Kotak P3K dan nomor darurat mudah dijangkau orang dewasa',
    kenapa: 'Saat anak terluka atau sakit mendadak, waktu untuk mencari kotak P3K dan nomor penting bisa terbuang.',
    cara: 'Simpan kotak P3K di tempat tinggi yang diketahui semua orang dewasa di rumah. Tempel nomor darurat dan faskes terdekat di dekatnya. Isi kotaknya bisa ditanyakan ke tenaga kesehatan.',
    sumber: 'phase27', judulLama: 'P3K & nomor darurat mudah diakses' },
  { id: 's7', ruangan: 'seluruh', kategori: 'keamanan', esensial: false, judul: 'Tandai mana yang boleh dan belum boleh dipakai anak',
    kenapa: 'Batas yang terlihat lebih mudah dipahami anak daripada larangan yang diulang-ulang.',
    cara: 'Taruh barang khusus orang dewasa di rak atas atau kotak bertanda, dan barang anak di rak bawah.',
    sumber: 'montessori-child' },
  { id: 's8', ruangan: 'seluruh', kategori: 'penataan', esensial: false, judul: 'Sudut anak di dekat orang dewasa',
    kenapa: 'Anak ingin ikut dalam kegiatan keluarga, bukan dipisahkan ke ruangannya sendiri.',
    cara: 'Sediakan bangku kecil, keranjang buku, atau tikar di ruang yang sering dipakai orang dewasa.',
    sumber: 'montessori-child' },
  { id: 's9', ruangan: 'seluruh', kategori: 'penataan', esensial: false, judul: 'Unsur budaya dan nilai keluarga di dekorasi',
    kenapa: 'Rumah menunjukkan siapa keluarga kita, dan anak menyerapnya setiap hari.',
    cara: 'Pajang foto keluarga, kain atau benda khas daerah, dan hal lain yang mencerminkan nilai keluarga.',
    sumber: 'montessori-child' },
  { id: 's10', ruangan: 'seluruh', kategori: 'penataan', esensial: false, judul: 'Ragam tekstur, warna, dan bentuk',
    kenapa: 'Anak usia ini banyak belajar lewat indra: meraba, mencium, dan melihat perbedaan.',
    cara: 'Pilih bantal dan alas dari bahan berbeda, rawat tanaman bersama, dan biarkan anak mencium bumbu dapur.',
    sumber: 'montessori-child' },
  { id: 's11', ruangan: 'seluruh', kategori: 'logistik', esensial: false, judul: 'Ventilasi dan cahaya cukup',
    kenapa: 'Rumah yang terang dan segar membuat semua penghuni nyaman beraktivitas.',
    cara: 'Buka jendela setiap hari, manfaatkan cahaya alami, dan tambah lampu di sudut yang gelap.',
    sumber: 'montessori-child' },
  { id: 'r1', ruangan: 'depan', kategori: 'penataan', esensial: true, judul: 'Tempat duduk untuk melepas dan memakai sepatu',
    kenapa: 'Duduk membuat anak lebih mudah memakai dan melepas sepatunya sendiri.',
    cara: 'Bangku pendek atau anak tangga teras sudah cukup.',
    sumber: 'montessori-child' },
  { id: 'r2', ruangan: 'depan', kategori: 'penataan', esensial: true, judul: 'Rak sepatu rendah',
    kenapa: 'Anak bisa menaruh dan mengambil sepatunya sendiri.',
    cara: 'Rak satu atau dua tingkat, atau alas khusus sebagai tempat sepatu anak.',
    sumber: 'montessori-child' },
  { id: 'r3', ruangan: 'depan', kategori: 'penataan', esensial: true, judul: 'Gantungan rendah untuk tas dan jaket',
    kenapa: 'Anak bisa menggantung dan mengambil tasnya sendiri saat pergi dan pulang.',
    cara: 'Pasang kait setinggi bahu anak di dekat pintu.',
    sumber: 'montessori-child' },
  { id: 'r4', ruangan: 'depan', kategori: 'logistik', esensial: false, judul: 'Keranjang payung',
    kenapa: 'Bersiap keluar rumah jadi rutinitas yang anak kenali, termasuk saat hujan.',
    cara: 'Taruh keranjang atau ember di dekat pintu untuk payung dan jas hujan.',
    sumber: 'montessori-child' },
  { id: 'r5', ruangan: 'depan', kategori: 'penataan', esensial: false, judul: 'Cermin setinggi anak',
    kenapa: 'Anak bisa memeriksa penampilannya sendiri sebelum berangkat.',
    cara: 'Pasang cermin yang tidak mudah pecah setinggi wajah anak.',
    sumber: 'montessori-child' },
  { id: 'r6', ruangan: 'depan', kategori: 'logistik', esensial: false, judul: 'Tisu dan tabir surya di tempat terjangkau',
    kenapa: 'Anak belajar menyiapkan dirinya sendiri sebelum keluar.',
    cara: 'Taruh tisu dan tabir surya untuk anak di keranjang kecil dekat pintu, lalu tunjukkan cara memakainya.',
    sumber: 'montessori-child' },
  { id: 'r7', ruangan: 'depan', kategori: 'penataan', esensial: false, judul: 'Tanaman yang dirawat anak',
    kenapa: 'Merawat makhluk hidup melatih tanggung jawab dan kepekaan.',
    cara: 'Pilih tanaman yang tahan, sediakan penyiram kecil, dan jadikan menyiram sebagai tugas anak.',
    sumber: 'montessori-child' },
  { id: 'k1', ruangan: 'keluarga', kategori: 'penataan', esensial: true, judul: 'Sudut main dan belajar dengan rak rendah berlabel',
    kenapa: 'Rak rendah dan berlabel membuat anak bisa memilih dan membereskan mainannya sendiri.',
    cara: 'Pakai rak setinggi anak, satu nampan atau keranjang untuk tiap mainan, dan label gambar di depannya.',
    sumber: 'phase27+montessori', judulLama: 'Sudut belajar/main mandiri + penyimpanan rendah' },
  { id: 'k2', ruangan: 'keluarga', kategori: 'penataan', esensial: true, judul: 'Area lantai untuk bermain',
    kenapa: 'Anak butuh ruang lantai untuk membangun dan bermain besar. Batas yang jelas menjaga komponen kecil tidak tersebar.',
    cara: 'Gelar tikar atau karpet kecil. Mainan yang bagiannya banyak dimainkan di atasnya, lalu tikarnya digulung saat selesai.',
    sumber: 'montessori-child' },
  { id: 'k3', ruangan: 'keluarga', kategori: 'penataan', esensial: true, judul: 'Tempat membaca bersama',
    kenapa: 'Membaca bersama mempererat hubungan dan menumbuhkan kebiasaan membaca.',
    cara: 'Sediakan bantal atau kursi nyaman dan beberapa buku di rak rendah dengan sampul menghadap depan. Tukar bukunya berkala.',
    sumber: 'montessori-child' },
  { id: 'k4', ruangan: 'keluarga', kategori: 'penataan', esensial: false, judul: 'Meja rendah untuk kegiatan bersama',
    kenapa: 'Meja rendah memudahkan anak menggambar, menyusun puzzle, atau main bersama.',
    cara: 'Meja pendek atau meja lipat dengan bantal duduk.',
    sumber: 'montessori-child' },
  { id: 'k5', ruangan: 'keluarga', kategori: 'penataan', esensial: false, judul: 'Tempat memajang karya anak',
    kenapa: 'Karya yang dipajang menunjukkan bahwa usaha anak dihargai.',
    cara: 'Sediakan satu dinding, bingkai, atau tali dengan jepitan. Ganti berkala, dan simpan karya lama dalam map atau foto.',
    sumber: 'montessori-child' },
  { id: 'k6', ruangan: 'keluarga', kategori: 'logistik', esensial: false, judul: 'Musik yang bisa dinikmati bersama',
    kenapa: 'Musik jadi pengalaman bersama sekaligus cara mengenalkan budaya.',
    cara: 'Siapkan pemutar musik sederhana atau alat musik yang boleh dimainkan, termasuk lagu daerah.',
    sumber: 'montessori-child' },
  { id: 'k7', ruangan: 'keluarga', kategori: 'penataan', esensial: false, judul: 'Layar tidak jadi pusat ruangan',
    kenapa: 'Bila layar jadi pusat ruangan, kegiatan keluarga cenderung berpusat ke tontonan.',
    cara: 'Atur tempat duduk menghadap satu sama lain atau ke area main. Jadikan menonton sebagai acara yang dipilih bersama.',
    sumber: 'montessori-child' },
  { id: 'k8', ruangan: 'keluarga', kategori: 'penataan', esensial: false, judul: 'Bantal dan selimut untuk rasa betah',
    kenapa: 'Rasa nyaman membuat anak betah dan tenang di ruang keluarga.',
    cara: 'Sediakan bantal, selimut, dan satu sudut empuk untuk beristirahat.',
    sumber: 'montessori-child' },
  { id: 'd1', ruangan: 'dapur', kategori: 'penataan', esensial: true, judul: 'Area kerja setinggi anak',
    kenapa: 'Anak ingin ikut memasak dan merasa berguna. Ketinggian yang pas membuatnya aman dan bisa melihat apa yang dikerjakan.',
    cara: 'Siapkan meja rendah untuk menyiapkan bahan, atau bangku pijakan stabil berpagar di samping meja dapur.',
    sumber: 'montessori-child' },
  { id: 'd2', ruangan: 'dapur', kategori: 'logistik', esensial: true, judul: 'Alat dapur ukuran anak',
    kenapa: 'Alat yang pas di tangan membuat anak bisa benar-benar membantu, misalnya memotong pisang atau mengupas telur rebus.',
    cara: 'Mulai dengan talenan kecil dan pisau bergerigi yang tidak terlalu tajam. Tunjukkan caranya perlahan, lalu dampingi selama dipakai.',
    sumber: 'montessori-child' },
  { id: 'd3', ruangan: 'dapur', kategori: 'keamanan', esensial: true, judul: 'Akses oven dan kompor hanya sambil diawasi',
    kenapa: 'Anak senang melihat dan membantu memasak, tapi panas tetap berbahaya.',
    cara: 'Libatkan anak hanya saat orang dewasa ada di sampingnya. Putar gagang panci ke arah dalam dan ajarkan jarak aman dari kompor.',
    sumber: 'montessori-child' },
  { id: 'd4', ruangan: 'dapur', kategori: 'penataan', esensial: true, judul: 'Piring, gelas, alat makan ukuran anak di tempat terjangkau',
    kenapa: 'Anak bisa mengambil dan menata alat makannya sendiri.',
    cara: 'Simpan piring dan gelas anak di laci atau rak rendah. Pilih bahan yang tidak mudah pecah, atau yang kecil dan tebal sambil belajar berhati-hati.',
    sumber: 'montessori-child' },
  { id: 'd5', ruangan: 'dapur', kategori: 'logistik', esensial: true, judul: 'Air minum yang bisa diambil sendiri',
    kenapa: 'Anak bisa minum saat haus tanpa harus meminta, sekaligus belajar menuang.',
    cara: 'Teko kecil berisi sedikit air dan gelas di meja rendah, atau botol minum di tempat yang sama setiap hari.',
    sumber: 'montessori-child' },
  { id: 'd6', ruangan: 'dapur', kategori: 'penataan', esensial: true, judul: 'Alat kebersihan ukuran anak',
    kenapa: 'Saat ada yang tumpah, anak bisa membersihkannya sendiri. Itu bagian dari belajar, bukan kesalahan.',
    cara: 'Gantung sapu, pengki, dan lap kecil di tempat terjangkau. Tunjukkan caranya sekali, lalu biarkan anak mencoba.',
    sumber: 'montessori-child' },
  { id: 'd7', ruangan: 'dapur', kategori: 'penataan', esensial: true, judul: 'Kursi atau bantal supaya bisa makan semeja',
    kenapa: 'Makan semeja jadi waktu bersama, dan anak belajar dari kebiasaan orang dewasa.',
    cara: 'Pakai kursi yang bisa dinaikkan, atau tambahkan bantal duduk yang stabil.',
    sumber: 'montessori-child' },
  { id: 'd8', ruangan: 'dapur', kategori: 'penataan', esensial: false, judul: 'Laci rendah untuk camilan siap ambil',
    kenapa: 'Anak bisa memilih camilan sendiri dari pilihan yang sudah kita siapkan.',
    cara: 'Isi satu laci atau tingkat bawah kulkas dengan camilan sehat dalam porsi kecil.',
    sumber: 'montessori-child' },
  { id: 'd9', ruangan: 'dapur', kategori: 'logistik', esensial: false, judul: 'Perlengkapan menata meja',
    kenapa: 'Menata meja melatih urutan, koordinasi, dan rasa ikut bertanggung jawab.',
    cara: 'Sediakan alas makan bergambar posisi piring dan sendok sebagai panduan.',
    sumber: 'montessori-child' },
  { id: 'd10', ruangan: 'dapur', kategori: 'penataan', esensial: false, judul: 'Tempat duduk untuk menemani di dapur',
    kenapa: 'Anak yang belum mau ikut memasak tetap bisa menemani dan mengamati.',
    cara: 'Kursi atau bangku di sudut dapur yang aman dari kompor.',
    sumber: 'montessori-child' },
  { id: 'd11', ruangan: 'dapur', kategori: 'logistik', esensial: false, judul: 'Kalender atau jam untuk rutinitas keluarga',
    kenapa: 'Melihat rutinitas membantu anak memahami waktu dan tahu apa yang akan terjadi.',
    cara: 'Pasang kalender besar atau papan rutinitas bergambar di dekat area makan.',
    sumber: 'montessori-child' },
  { id: 't1', ruangan: 'tidur', kategori: 'penataan', esensial: true, judul: 'Tempat tidur rendah yang bisa dinaiki sendiri',
    kenapa: 'Anak bisa naik dan turun sendiri, termasuk ke kamar mandi di malam hari.',
    cara: 'Kasur di lantai atau rangka tempat tidur yang rendah.',
    sumber: 'montessori-child' },
  { id: 't2', ruangan: 'tidur', kategori: 'logistik', esensial: true, judul: 'Lampu samping dan lampu malam ke kamar mandi',
    kenapa: 'Lampu yang bisa dinyalakan sendiri membuat anak bisa membaca dan ke kamar mandi tanpa takut.',
    cara: 'Lampu samping dengan saklar terjangkau, dan lampu tidur redup di jalur ke kamar mandi.',
    sumber: 'montessori-child' },
  { id: 't3', ruangan: 'tidur', kategori: 'penataan', esensial: false, judul: 'Meja kecil di samping tempat tidur',
    kenapa: 'Buku dan air minum ada dalam jangkauan tanpa harus turun dari tempat tidur.',
    cara: 'Nakas kecil atau kotak kayu di samping kasur.',
    sumber: 'montessori-child' },
  { id: 't4', ruangan: 'tidur', kategori: 'logistik', esensial: false, judul: 'Seprai dan selimut yang bisa dirapikan anak',
    kenapa: 'Anak bisa ikut merapikan tempat tidurnya setiap pagi.',
    cara: 'Pakai satu selimut ringan dan seprai pas. Tambahkan alas tahan air bila anak masih sering mengompol.',
    sumber: 'montessori-child' },
  { id: 't5', ruangan: 'tidur', kategori: 'penataan', esensial: false, judul: 'Karpet atau kursi nyaman untuk waktu bersama',
    kenapa: 'Kamar juga tempat bercerita dan bersantai berdua sebelum tidur.',
    cara: 'Karpet kecil atau kursi rendah untuk duduk bersama.',
    sumber: 'montessori-child' },
  { id: 't6', ruangan: 'tidur', kategori: 'penataan', esensial: false, judul: 'Kamar tenang, ada pilihan anak di dalamnya',
    kenapa: 'Kamar yang tenang membantu anak beristirahat, dan pilihan pribadi membuatnya merasa kamar itu miliknya.',
    cara: 'Batasi pajangan, lalu ajak anak memilih warna seprai atau satu gambar untuk dinding.',
    sumber: 'montessori-child' },
  { id: 't7', ruangan: 'tidur', kategori: 'penataan', esensial: false, judul: 'Perabot ringan yang mudah dipindah',
    kenapa: 'Membuat benteng atau tenda melatih imajinasi dan memberi rasa punya tempat sendiri.',
    cara: 'Sediakan kain besar, bantal, atau kursi ringan yang boleh dipindah.',
    sumber: 'montessori-child' },
  { id: 'p1', ruangan: 'pakaian', kategori: 'penataan', esensial: true, judul: 'Gantungan baju setinggi anak, pilihannya sedikit',
    kenapa: 'Anak bisa memilih dan mengambil pakaiannya sendiri. Pilihan yang sedikit membuat keputusan tidak membingungkan.',
    cara: 'Turunkan batang gantungan atau pasang kait rendah. Sediakan dua sampai tiga pilihan untuk tiap hari.',
    sumber: 'montessori-child' },
  { id: 'p2', ruangan: 'pakaian', kategori: 'penataan', esensial: true, judul: 'Laci atau keranjang per jenis pakaian, berlabel gambar',
    kenapa: 'Anak tahu di mana mencari dan menaruh tiap jenis pakaian.',
    cara: 'Satu laci atau keranjang per jenis, dengan gambar kaus, celana, atau kaus kaki di depannya.',
    sumber: 'montessori-child' },
  { id: 'p3', ruangan: 'pakaian', kategori: 'logistik', esensial: true, judul: 'Keranjang cucian kotor yang terjangkau',
    kenapa: 'Anak bisa menaruh pakaian kotornya sendiri, dan makin besar bisa ikut memilah.',
    cara: 'Keranjang terbuka di kamar atau kamar mandi.',
    sumber: 'montessori-child' },
  { id: 'p4', ruangan: 'pakaian', kategori: 'logistik', esensial: false, judul: 'Beberapa set pakaian yang mudah dipadukan',
    kenapa: 'Anak bisa berpakaian sendiri dan hasilnya tetap cocok.',
    cara: 'Pilih pakaian yang warnanya saling cocok dan mudah dipakai, misalnya karet pinggang atau kancing besar.',
    sumber: 'montessori-child' },
  { id: 'p5', ruangan: 'pakaian', kategori: 'penataan', esensial: false, judul: 'Bangku kecil untuk duduk saat berpakaian',
    kenapa: 'Duduk memudahkan anak memakai celana dan kaus kaki tanpa jatuh.',
    cara: 'Bangku pendek di dekat lemari.',
    sumber: 'montessori-child' },
  { id: 'p6', ruangan: 'pakaian', kategori: 'penataan', esensial: false, judul: 'Cermin seluruh badan',
    kenapa: 'Anak bisa melihat dirinya dari kepala sampai kaki dan memeriksa pakaiannya.',
    cara: 'Cermin panjang yang terpasang kuat dan tidak mudah pecah.',
    sumber: 'montessori-child' },
  { id: 'p7', ruangan: 'pakaian', kategori: 'logistik', esensial: false, judul: 'Pakaian yang tersedia sesuai cuaca dan acara',
    kenapa: 'Bila pilihannya sudah sesuai cuaca, apa pun yang dipilih anak tetap tepat.',
    cara: 'Simpan pakaian yang tidak sesuai musim atau acara di tempat lain, dan keluarkan saat dibutuhkan.',
    sumber: 'montessori-child' },
  { id: 'm1', ruangan: 'mandi', kategori: 'keamanan', esensial: true, judul: 'Bangku pijakan yang stabil',
    kenapa: 'Anak bisa menjangkau wastafel dan toilet tanpa memanjat sesuatu yang goyah.',
    cara: 'Bangku pijakan berkaki karet yang tidak mudah tergelincir di lantai basah.',
    sumber: 'montessori-child' },
  { id: 'm5', ruangan: 'mandi', kategori: 'logistik', esensial: true, judul: 'Sabun dan lap tangan terjangkau untuk cuci tangan sendiri',
    kenapa: 'Mencuci tangan sendiri adalah kebiasaan sehat yang dilatih setiap hari.',
    cara: 'Sabun pompa atau sabun batang kecil, dan lap tangan di gantungan rendah dekat wastafel.',
    sumber: 'phase27' },
  { id: 'm2', ruangan: 'mandi', kategori: 'penataan', esensial: true, judul: 'Kait rendah untuk handuk dan lap',
    kenapa: 'Anak bisa menggantung handuknya sendiri setelah mandi.',
    cara: 'Kait atau gantungan di dinding setinggi anak.',
    sumber: 'montessori-child' },
  { id: 'm3', ruangan: 'mandi', kategori: 'penataan', esensial: false, judul: 'Cermin setinggi anak',
    kenapa: 'Anak bisa melihat dirinya saat menyikat gigi dan menyisir.',
    cara: 'Cermin setinggi wajah anak di dekat wastafel.',
    sumber: 'montessori-child' },
  { id: 'm4', ruangan: 'mandi', kategori: 'penataan', esensial: false, judul: 'Wadah kecil untuk perlengkapan anak',
    kenapa: 'Sikat gigi, sisir, dan ikat rambut punya tempat yang anak ketahui.',
    cara: 'Gelas atau kotak kecil di rak rendah.',
    sumber: 'montessori-child' },
  { id: 'a1', ruangan: 'saudara', kategori: 'keamanan', esensial: true, judul: 'Rak bawah untuk barang aman semua usia, rak atas untuk komponen kecil milik kakak',
    kenapa: 'Adik tetap aman, sementara kakak tetap bisa menikmati mainan yang lebih rumit.',
    cara: 'Isi rak bawah dengan barang yang aman untuk semua usia, dan taruh komponen kecil di rak atas.',
    sumber: 'montessori-child' },
  { id: 'a2', ruangan: 'saudara', kategori: 'keamanan', esensial: true, judul: 'Wadah yang sulit dibuka untuk komponen kecil',
    kenapa: 'Komponen kecil bisa membuat adik tersedak.',
    cara: 'Simpan dalam kotak bertutup rapat yang hanya bisa dibuka anak yang lebih besar.',
    sumber: 'montessori-child' },
  { id: 'a3', ruangan: 'saudara', kategori: 'penataan', esensial: false, judul: 'Satu sudut lowong untuk menyendiri',
    kenapa: 'Setiap anak sesekali butuh waktu sendiri, jauh dari saudaranya.',
    cara: 'Tenda kecil, pojok berbantal, atau meja kecil yang bisa dipakai bergantian.',
    sumber: 'montessori-child' },
  { id: 'a4', ruangan: 'saudara', kategori: 'penataan', esensial: false, judul: 'Area milik masing-masing anak di kamar bersama',
    kenapa: 'Walau berbagi kamar, tiap anak perlu sesuatu yang benar-benar miliknya.',
    cara: 'Beri tiap anak rak, laci, atau bagian dinding sendiri untuk barang dan karyanya.',
    sumber: 'montessori-child' },
];

/** Urutan "Mulai dari sini" (setelah butir yang dipicu jawaban r_aman). */
const PRIORITAS = ['s5', 's1', 'd1', 'p1', 's4', 'k1', 'm1', 't1'];

export const SUASANA_RUMAH: { judul: string; isi: string }[] = [
  { judul: 'Kasih sayang', isi: 'Rumah jadi tempat yang aman secara perasaan: tersenyum, memeluk, mendengar, hadir sepenuhnya.' },
  { judul: 'Rasa diterima', isi: 'Anak diterima apa adanya dan dilibatkan dalam keputusan rumah yang menyangkut dirinya.' },
  { judul: 'Ramah pada kesalahan', isi: 'Tumpahan dan pecahan bagian dari belajar. Bantu memperbaiki, lalu coba lagi.' },
  { judul: 'Percaya pada kemampuan anak', isi: 'Beri kesempatan ikut berkontribusi, walau hasilnya lebih lambat dan tidak sempurna.' },
  { judul: 'Kondisi orang dewasa', isi: 'Rawat dirimu dan hubungan antar-orang dewasa di rumah. Anak belajar dari cara kita menyelesaikan perselisihan.' },
];

export const COPY_PERSIAPAN = {
  pembuka: 'Rumah yang ditata setinggi anak memberi ruang baginya untuk melakukan banyak hal sendiri. Ketuk tiap hal untuk penjelasannya.',
  mulai: 'Mulai dari sini',
  mulaiSub: 'Hal yang paling membantu untuk tahap ini.',
  lainnya: 'Lainnya di daftar',
  lihatSemua: 'Lihat semua',
  ringkas: 'Tampilkan lebih sedikit',
  mulaiKosong: 'Semua hal utama sudah kamu tangani. Lihat per ruangan untuk yang lainnya.',
  perRuangan: 'Per ruangan',
  geser: 'geser untuk melihat semua',
  sudahTertata: 'sudah tertata',
  ruangPetunjuk: 'Centang yang sudah ada, atau ketuk untuk penjelasan dan pilihan Reminder.',
  ruangKosong: 'Semua hal di sini sudah ada di Riwayat.',
  kenapa: 'KENAPA INI PENTING',
  cara: 'CARA MENYIAPKANNYA',
  sudahAda: 'Sudah ada di rumah',
  keReminder: '+ Masukkan ke Reminder di Kelola',
  keReminderPendek: '+ Masukkan ke Reminder',
  saringLabel: 'Saring menurut kategori',
  saringSemua: 'Semua',
  masihDiReminder: 'Masih ada di Reminder. Hapus dari Reminder dulu untuk mengembalikannya ke daftar.',
  hapus: 'Hapus dari daftar',
  tambahanSendiri: 'Persiapan yang kamu tambahkan sendiri.',
  tambahanNama: 'Tambahanmu',
  tambahanPetunjuk: 'Yang kamu tambahkan sendiri',
  tambahLabel: 'Tambah persiapan sendiri',
  tambahContoh: 'Mis. gantungan kunci di dekat pintu',
  riwayatPembuka: 'Yang sudah ada di rumah dan yang sudah masuk Reminder. Kembalikan ke daftar kapan saja.',
  riwayatKosong: 'Belum ada yang dipindahkan dari daftar.',
  statusAda: 'Sudah ada',
  statusReminder: 'Di Reminder',
  kembalikan: 'Kembalikan ke daftar',
  dariJawaban: 'dari jawabanmu',
  perRuanganKicker: 'PER RUANGAN',
  suasanaKicker: 'PERSIAPAN PSIKOLOGIS',
  suasanaJudul: 'Suasana rumah',
  suasanaSub: 'Untuk dibaca, bukan dicentang',
  suasanaPembuka: 'Rumah yang tertata membantu anak mandiri. Suasana di dalamnya yang membuatnya merasa aman.',
  sumber: 'Disarikan dari The Montessori Child (Davies & Uzodike) dan panduan keamanan rumah Rekah · DRAFT',
  /** Tahap di luar prasekolah: daftar belum memakai butir The Montessori Child. */
  sumberRekah: 'Disarikan dari panduan keamanan rumah Rekah · DRAFT',
};

/** Semua butir persiapan untuk tahap usia. Prasekolah: daftar per ruangan; baris admin (Supabase)
 *  untuk tahap ini yang judulnya baru ditambahkan ke "Di seluruh rumah". Tahap lain: daftar
 *  Phase 27/admin, sementara semuanya di "Di seluruh rumah". */
export function itemPersiapanRuang(usiaBulan: number | null, rowsDb?: readonly BarisAksiPersiapan[]): ItemPersiapanRuang[] {
  const dasar = persiapanRumah(usiaBulan, rowsDb);
  const keRuang = (it: (typeof dasar)[number], i: number): ItemPersiapanRuang => ({
    id: `x${i}`, ruangan: 'seluruh', kategori: it.kategori, esensial: it.esensial, judul: it.judul, sumber: 'phase27',
  });
  if (tahapRumah(usiaBulan) !== 'prasekolah') return dasar.map(keRuang);
  const dikenal = new Set(ITEM_PRASEKOLAH.flatMap(i => [i.judul, i.judulLama ?? '']));
  return [...ITEM_PRASEKOLAH, ...dasar.filter(it => !dikenal.has(it.judul)).map(keRuang)];
}

export function dipicuAman(it: ItemPersiapanRuang, jawabanAman: readonly string[]): boolean {
  return !!it.dariAman?.some(o => jawabanAman.includes(o));
}

/** "Mulai dari sini": butir esensial yang belum dipindah; yang dipicu r_aman lebih dulu. */
export function mulaiDariSini(items: ItemPersiapanRuang[], dipindah: (it: ItemPersiapanRuang) => boolean, jawabanAman: readonly string[], maks = 4): ItemPersiapanRuang[] {
  const urut = (it: ItemPersiapanRuang) => { const i = PRIORITAS.indexOf(it.id); return i < 0 ? 99 : i; };
  return items
    .filter(it => !dipindah(it) && (it.esensial || dipicuAman(it, jawabanAman)))
    .sort((a, b) => (dipicuAman(a, jawabanAman) ? 0 : 1) - (dipicuAman(b, jawabanAman) ? 0 : 1) || urut(a) - urut(b))
    .slice(0, maks);
}

/** Teks Reminder untuk opsi r_aman. Di tahap prasekolah, opsi yang punya butir di daftar memakai
 *  judul butir itu, supaya butirnya ikut pindah ke Riwayat dan tidak muncul dua kali. */
export function pengingatAman(opsi: string, usiaBulan: number | null): string | undefined {
  if (tahapRumah(usiaBulan) === 'prasekolah') {
    const it = ITEM_PRASEKOLAH.find(i => i.dariAman?.includes(opsi));
    if (it) return it.judul;
  }
  return AMAN_REMINDER[opsi];
}
