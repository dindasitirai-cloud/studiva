// =============================================================
// Contoh tata kamar bayi (Phase 53) — denah kamar per tahap 0–4, 5–8, 9–12 bln, dan kotak
// "dua pendapat" soal tempat tidur bayi. Isi disarikan dari The Montessori Baby (Davies &
// Uzodike, Bab 4); gambar ulang gaya Rekah, BUKAN salinan ilustrasi buku. No. 1 = alas tidur
// khusus bayi (pedoman tidur aman AAP 2022), kasur lantai baru mulai 12 bln.
// SEMUA copy DRAFT → tinjauan Psikolog Fitri Effendy.
// =============================================================
import React from 'react';
import { ChevronRight, ExternalLink } from 'lucide-react';
import { useTandaiFitur } from '../kenali/kenaliData';

const PLUM = '#6E3B57';
const TEKS2 = '#7A5A6C';
const BIRU = '#3F6DB0';

export type TahapKamar = 'a' | 'b' | 'c';
export interface BarisTataKamar { nama: string; /** id butir Persiapan rumah yang dijelaskan. */ butir?: string; label?: string }
export interface TataKamar { tahap: TahapKamar; usia: string; pembuka: string; baris: BarisTataKamar[] }

/** Tahap untuk usia (bulan); null = tidak ada kartu (12 bln ke atas, atau usia tak diketahui). */
export function tahapKamar(usiaBulan: number | null | undefined): TahapKamar | null {
  if (usiaBulan == null || usiaBulan < 0) return null;
  if (usiaBulan <= 4) return 'a';
  if (usiaBulan <= 8) return 'b';
  if (usiaBulan <= 11) return 'c';
  return null;
}

export const TATA_KAMAR: Record<TahapKamar, TataKamar> = {
  a: { tahap: 'a', usia: "0–4 bulan", pembuka: "Bayi lebih banyak berbaring. Kamar diatur agar ia bebas bergerak di alas dan bisa melihat orang tuanya.", baris: [
    { nama: "Tempat tidur bayi", butir: 't10', label: "Area tidur aman" },
    { nama: "Tempat ganti popok dan lemari pakaian", butir: 'p8', label: "Tempat ganti popok" },
    { nama: "Keranjang pakaian kotor" },
    { nama: "Rak rendah", butir: 'k21', label: "Rak rendah + rotasi" },
    { nama: "Kursi untuk menyusui", butir: 't12', label: "Kursi menyusui" },
    { nama: "Alas gerak dan cermin", butir: 'k18', label: "Alas gerak" },
    { nama: "Mainan gantung", butir: 'k20', label: "Mainan gantung" },
  ] },
  b: { tahap: 'b', usia: "5–8 bulan", pembuka: "Bayi mulai berguling, duduk, dan merangkak. Kini ada meja makan rendah dan pegangan untuk belajar berdiri.", baris: [
    { nama: "Tempat tidur bayi", butir: 't10', label: "Area tidur aman" },
    { nama: "Tempat ganti popok dan lemari pakaian", butir: 'p8', label: "Tempat ganti popok" },
    { nama: "Keranjang pakaian kotor" },
    { nama: "Rak rendah", butir: 'k21', label: "Rak rendah + rotasi" },
    { nama: "Kursi untuk menyusui", butir: 't12', label: "Kursi menyusui" },
    { nama: "Alas gerak dan cermin", butir: 'k18', label: "Alas gerak" },
    { nama: "Puf atau bangku empuk", butir: 'k23', label: "Berdiri berpegangan" },
    { nama: "Meja dan kursi makan rendah", butir: 'd14', label: "Meja makan rendah" },
    { nama: "Palang pegangan di dinding", butir: 'k23', label: "Berdiri berpegangan" },
  ] },
  c: { tahap: 'c', usia: "9–12 bulan", pembuka: "Bayi merangkak ke mana-mana dan berlatih berdiri. Alas gerak dilepas, seluruh lantai jadi area geraknya.", baris: [
    { nama: "Tempat tidur bayi", butir: 't10', label: "Area tidur aman" },
    { nama: "Tempat ganti popok dan lemari pakaian", butir: 'p8', label: "Tempat ganti popok" },
    { nama: "Keranjang pakaian kotor" },
    { nama: "Rak rendah", butir: 'k21', label: "Rak rendah + rotasi" },
    { nama: "Kursi untuk menyusui", butir: 't12', label: "Kursi menyusui" },
    { nama: "Puf atau bangku empuk", butir: 'k23', label: "Berdiri berpegangan" },
    { nama: "Meja dan kursi makan rendah", butir: 'd14', label: "Meja makan rendah" },
    { nama: "Palang pegangan di dinding", butir: 'k23', label: "Berdiri berpegangan" },
    { nama: "Keranjang bola" },
  ] },
};

/** Denah statis (SVG buatan sendiri, tanpa masukan pengguna). */
const DENAH: Record<TahapKamar, string> = {
  a: "<rect x=\"0\" y=\"0\" width=\"354\" height=\"150\" fill=\"#FDF1F6\"></rect><rect x=\"0\" y=\"150\" width=\"354\" height=\"80\" fill=\"#EBD9C6\"></rect><rect x=\"160\" y=\"20\" width=\"72\" height=\"62\" rx=\"5\" fill=\"#E8B98A\"></rect><rect x=\"166\" y=\"26\" width=\"60\" height=\"50\" rx=\"3\" fill=\"#E3EEFC\"></rect><path d=\"M196 26 V76\" stroke=\"#E8B98A\" stroke-width=\"4\"></path><rect x=\"94\" y=\"64\" width=\"34\" height=\"26\" rx=\"2\" fill=\"#fff\" stroke=\"#E7DCE3\" stroke-width=\"1.5\"></rect><path d=\"M98 86 L108 74 L118 86 Z\" fill=\"#8FB84A\"></path><circle cx=\"121\" cy=\"71\" r=\"3.5\" fill=\"#FFE29A\"></circle><rect x=\"12\" y=\"96\" width=\"52\" height=\"40\" rx=\"14\" fill=\"#C9B8F0\"></rect><rect x=\"6\" y=\"116\" width=\"64\" height=\"26\" rx=\"10\" fill=\"#B3A0E6\"></rect><rect x=\"12\" y=\"142\" width=\"5\" height=\"8\" fill=\"#6E3B57\"></rect><rect x=\"59\" y=\"142\" width=\"5\" height=\"8\" fill=\"#6E3B57\"></rect><rect x=\"76\" y=\"110\" width=\"74\" height=\"40\" rx=\"4\" fill=\"#E8B98A\"></rect><rect x=\"80\" y=\"114\" width=\"66\" height=\"32\" rx=\"2\" fill=\"#F6E2CC\"></rect><rect x=\"79\" y=\"128\" width=\"68\" height=\"4\" fill=\"#E8B98A\"></rect><circle cx=\"90\" cy=\"122\" r=\"5\" fill=\"#F6B860\"></circle><rect x=\"104\" y=\"117\" width=\"10\" height=\"10\" rx=\"2\" fill=\"#A9CBF9\"></rect><rect x=\"124\" y=\"119\" width=\"14\" height=\"7\" rx=\"3.5\" fill=\"#F8B9D4\"></rect><rect x=\"88\" y=\"135\" width=\"12\" height=\"9\" rx=\"2\" fill=\"#C9B8F0\"></rect><circle cx=\"128\" cy=\"140\" r=\"4.5\" fill=\"#8FB84A\"></circle><rect x=\"156\" y=\"112\" width=\"80\" height=\"26\" rx=\"3\" fill=\"#E8B98A\"></rect><rect x=\"159\" y=\"115\" width=\"74\" height=\"20\" rx=\"2\" fill=\"#E6F0FA\"></rect><path d=\"M166 132 L176 118 M174 132 L184 118\" stroke=\"#fff\" stroke-width=\"2.5\" stroke-linecap=\"round\"></path><rect x=\"242\" y=\"124\" width=\"22\" height=\"26\" rx=\"5\" fill=\"#C98E5A\"></rect><path d=\"M242 135 H264\" stroke=\"#fff\" stroke-width=\"1.5\" opacity=\".4\"></path><rect x=\"246\" y=\"118\" width=\"14\" height=\"8\" rx=\"3\" fill=\"#A9CBF9\"></rect><rect x=\"270\" y=\"98\" width=\"76\" height=\"52\" rx=\"4\" fill=\"#E8B98A\"></rect><rect x=\"275\" y=\"104\" width=\"66\" height=\"19\" rx=\"2\" fill=\"#C98E5A\" opacity=\".55\"></rect><rect x=\"275\" y=\"126\" width=\"66\" height=\"19\" rx=\"2\" fill=\"#C98E5A\" opacity=\".55\"></rect><rect x=\"272\" y=\"90\" width=\"72\" height=\"9\" rx=\"4\" fill=\"#F8B9D4\"></rect><circle cx=\"308\" cy=\"114\" r=\"2\" fill=\"#6E3B57\"></circle><circle cx=\"308\" cy=\"136\" r=\"2\" fill=\"#6E3B57\"></circle><rect x=\"146\" y=\"176\" width=\"88\" height=\"10\" rx=\"4\" fill=\"#CDE6D5\"></rect><rect x=\"146\" y=\"184\" width=\"88\" height=\"3\" rx=\"1.5\" fill=\"#000\" opacity=\".06\"></rect><path d=\"M150 182 L162 146 H214\" stroke=\"#C98E5A\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill=\"none\"></path><path d=\"M196 146 V154 M186 154 H206 M186 154 V158 M196 154 V162 M206 154 V158\" stroke=\"#6E3B57\" stroke-width=\"1.5\"></path><circle cx=\"186\" cy=\"162\" r=\"4.5\" fill=\"#F8B9D4\"></circle><circle cx=\"196\" cy=\"166\" r=\"4.5\" fill=\"#A9CBF9\"></circle><circle cx=\"206\" cy=\"162\" r=\"4.5\" fill=\"#F6B860\"></circle><rect x=\"246\" y=\"160\" width=\"96\" height=\"6\" rx=\"3\" fill=\"#E8B98A\"></rect><rect x=\"246\" y=\"198\" width=\"96\" height=\"7\" rx=\"3\" fill=\"#E8B98A\"></rect><rect x=\"252\" y=\"166\" width=\"3\" height=\"34\" fill=\"#E8B98A\"></rect><rect x=\"261\" y=\"166\" width=\"3\" height=\"34\" fill=\"#E8B98A\"></rect><rect x=\"270\" y=\"166\" width=\"3\" height=\"34\" fill=\"#E8B98A\"></rect><rect x=\"279\" y=\"166\" width=\"3\" height=\"34\" fill=\"#E8B98A\"></rect><rect x=\"288\" y=\"166\" width=\"3\" height=\"34\" fill=\"#E8B98A\"></rect><rect x=\"297\" y=\"166\" width=\"3\" height=\"34\" fill=\"#E8B98A\"></rect><rect x=\"306\" y=\"166\" width=\"3\" height=\"34\" fill=\"#E8B98A\"></rect><rect x=\"315\" y=\"166\" width=\"3\" height=\"34\" fill=\"#E8B98A\"></rect><rect x=\"324\" y=\"166\" width=\"3\" height=\"34\" fill=\"#E8B98A\"></rect><rect x=\"333\" y=\"166\" width=\"3\" height=\"34\" fill=\"#E8B98A\"></rect><rect x=\"242\" y=\"154\" width=\"7\" height=\"68\" rx=\"3\" fill=\"#C98E5A\"></rect><rect x=\"339\" y=\"154\" width=\"7\" height=\"68\" rx=\"3\" fill=\"#C98E5A\"></rect><rect x=\"250\" y=\"190\" width=\"88\" height=\"8\" rx=\"3\" fill=\"#fff\"></rect><circle cx=\"294\" cy=\"148\" r=\"10\" fill=\"#3F6DB0\"></circle><text x=\"294\" y=\"152\" text-anchor=\"middle\" font-family=\"Nunito, sans-serif\" font-weight=\"800\" font-size=\"12\" fill=\"#fff\">1</text><circle cx=\"332\" cy=\"82\" r=\"10\" fill=\"#3F6DB0\"></circle><text x=\"332\" y=\"86\" text-anchor=\"middle\" font-family=\"Nunito, sans-serif\" font-weight=\"800\" font-size=\"12\" fill=\"#fff\">2</text><circle cx=\"253\" cy=\"108\" r=\"10\" fill=\"#3F6DB0\"></circle><text x=\"253\" y=\"112\" text-anchor=\"middle\" font-family=\"Nunito, sans-serif\" font-weight=\"800\" font-size=\"12\" fill=\"#fff\">3</text><circle cx=\"113\" cy=\"100\" r=\"10\" fill=\"#3F6DB0\"></circle><text x=\"113\" y=\"104\" text-anchor=\"middle\" font-family=\"Nunito, sans-serif\" font-weight=\"800\" font-size=\"12\" fill=\"#fff\">4</text><circle cx=\"38\" cy=\"86\" r=\"10\" fill=\"#3F6DB0\"></circle><text x=\"38\" y=\"90\" text-anchor=\"middle\" font-family=\"Nunito, sans-serif\" font-weight=\"800\" font-size=\"12\" fill=\"#fff\">5</text><circle cx=\"240\" cy=\"180\" r=\"10\" fill=\"#3F6DB0\"></circle><text x=\"240\" y=\"184\" text-anchor=\"middle\" font-family=\"Nunito, sans-serif\" font-weight=\"800\" font-size=\"12\" fill=\"#fff\">6</text><circle cx=\"226\" cy=\"146\" r=\"10\" fill=\"#3F6DB0\"></circle><text x=\"226\" y=\"150\" text-anchor=\"middle\" font-family=\"Nunito, sans-serif\" font-weight=\"800\" font-size=\"12\" fill=\"#fff\">7</text>",
  b: "<rect x=\"0\" y=\"0\" width=\"354\" height=\"150\" fill=\"#FDF1F6\"></rect><rect x=\"0\" y=\"150\" width=\"354\" height=\"80\" fill=\"#EBD9C6\"></rect><rect x=\"160\" y=\"20\" width=\"72\" height=\"62\" rx=\"5\" fill=\"#E8B98A\"></rect><rect x=\"166\" y=\"26\" width=\"60\" height=\"50\" rx=\"3\" fill=\"#E3EEFC\"></rect><path d=\"M196 26 V76\" stroke=\"#E8B98A\" stroke-width=\"4\"></path><rect x=\"94\" y=\"64\" width=\"34\" height=\"26\" rx=\"2\" fill=\"#fff\" stroke=\"#E7DCE3\" stroke-width=\"1.5\"></rect><path d=\"M98 86 L108 74 L118 86 Z\" fill=\"#8FB84A\"></path><circle cx=\"121\" cy=\"71\" r=\"3.5\" fill=\"#FFE29A\"></circle><rect x=\"12\" y=\"96\" width=\"52\" height=\"40\" rx=\"14\" fill=\"#C9B8F0\"></rect><rect x=\"6\" y=\"116\" width=\"64\" height=\"26\" rx=\"10\" fill=\"#B3A0E6\"></rect><rect x=\"12\" y=\"142\" width=\"5\" height=\"8\" fill=\"#6E3B57\"></rect><rect x=\"59\" y=\"142\" width=\"5\" height=\"8\" fill=\"#6E3B57\"></rect><rect x=\"76\" y=\"110\" width=\"74\" height=\"40\" rx=\"4\" fill=\"#E8B98A\"></rect><rect x=\"80\" y=\"114\" width=\"66\" height=\"32\" rx=\"2\" fill=\"#F6E2CC\"></rect><rect x=\"79\" y=\"128\" width=\"68\" height=\"4\" fill=\"#E8B98A\"></rect><circle cx=\"90\" cy=\"122\" r=\"5\" fill=\"#F6B860\"></circle><rect x=\"104\" y=\"117\" width=\"10\" height=\"10\" rx=\"2\" fill=\"#A9CBF9\"></rect><rect x=\"124\" y=\"119\" width=\"14\" height=\"7\" rx=\"3.5\" fill=\"#F8B9D4\"></rect><rect x=\"88\" y=\"135\" width=\"12\" height=\"9\" rx=\"2\" fill=\"#C9B8F0\"></rect><circle cx=\"128\" cy=\"140\" r=\"4.5\" fill=\"#8FB84A\"></circle><rect x=\"156\" y=\"112\" width=\"80\" height=\"26\" rx=\"3\" fill=\"#E8B98A\"></rect><rect x=\"159\" y=\"115\" width=\"74\" height=\"20\" rx=\"2\" fill=\"#E6F0FA\"></rect><path d=\"M166 132 L176 118 M174 132 L184 118\" stroke=\"#fff\" stroke-width=\"2.5\" stroke-linecap=\"round\"></path><rect x=\"152\" y=\"126\" width=\"88\" height=\"5\" rx=\"2.5\" fill=\"#C98E5A\"></rect><rect x=\"154\" y=\"122\" width=\"4\" height=\"12\" rx=\"2\" fill=\"#C98E5A\"></rect><rect x=\"234\" y=\"122\" width=\"4\" height=\"12\" rx=\"2\" fill=\"#C98E5A\"></rect><rect x=\"242\" y=\"124\" width=\"22\" height=\"26\" rx=\"5\" fill=\"#C98E5A\"></rect><path d=\"M242 135 H264\" stroke=\"#fff\" stroke-width=\"1.5\" opacity=\".4\"></path><rect x=\"246\" y=\"118\" width=\"14\" height=\"8\" rx=\"3\" fill=\"#A9CBF9\"></rect><rect x=\"270\" y=\"98\" width=\"76\" height=\"52\" rx=\"4\" fill=\"#E8B98A\"></rect><rect x=\"275\" y=\"104\" width=\"66\" height=\"19\" rx=\"2\" fill=\"#C98E5A\" opacity=\".55\"></rect><rect x=\"275\" y=\"126\" width=\"66\" height=\"19\" rx=\"2\" fill=\"#C98E5A\" opacity=\".55\"></rect><rect x=\"272\" y=\"90\" width=\"72\" height=\"9\" rx=\"4\" fill=\"#F8B9D4\"></rect><circle cx=\"308\" cy=\"114\" r=\"2\" fill=\"#6E3B57\"></circle><circle cx=\"308\" cy=\"136\" r=\"2\" fill=\"#6E3B57\"></circle><rect x=\"146\" y=\"176\" width=\"88\" height=\"10\" rx=\"4\" fill=\"#CDE6D5\"></rect><rect x=\"146\" y=\"184\" width=\"88\" height=\"3\" rx=\"1.5\" fill=\"#000\" opacity=\".06\"></rect><rect x=\"22\" y=\"176\" width=\"58\" height=\"7\" rx=\"3\" fill=\"#F6B860\"></rect><rect x=\"27\" y=\"183\" width=\"5\" height=\"26\" fill=\"#E39A3C\"></rect><rect x=\"70\" y=\"183\" width=\"5\" height=\"26\" fill=\"#E39A3C\"></rect><rect x=\"84\" y=\"190\" width=\"22\" height=\"6\" rx=\"3\" fill=\"#F8B9D4\"></rect><rect x=\"100\" y=\"172\" width=\"6\" height=\"22\" rx=\"3\" fill=\"#F8B9D4\"></rect><rect x=\"86\" y=\"196\" width=\"4\" height=\"13\" fill=\"#E895BB\"></rect><rect x=\"100\" y=\"196\" width=\"4\" height=\"13\" fill=\"#E895BB\"></rect><ellipse cx=\"44\" cy=\"174\" rx=\"9\" ry=\"3\" fill=\"#fff\" stroke=\"#D8CCD6\" stroke-width=\"1\"></ellipse><rect x=\"62\" y=\"164\" width=\"5\" height=\"11\" rx=\"2\" fill=\"#A9CBF9\"></rect><circle cx=\"64.5\" cy=\"161\" r=\"3.5\" fill=\"#F8B9D4\"></circle><ellipse cx=\"126\" cy=\"206\" rx=\"16\" ry=\"5\" fill=\"#D9C6F2\"></ellipse><rect x=\"110\" y=\"190\" width=\"32\" height=\"16\" rx=\"6\" fill=\"#C9B8F0\"></rect><ellipse cx=\"126\" cy=\"190\" rx=\"16\" ry=\"5\" fill=\"#D9C6F2\"></ellipse><rect x=\"246\" y=\"160\" width=\"96\" height=\"6\" rx=\"3\" fill=\"#E8B98A\"></rect><rect x=\"246\" y=\"198\" width=\"96\" height=\"7\" rx=\"3\" fill=\"#E8B98A\"></rect><rect x=\"252\" y=\"166\" width=\"3\" height=\"34\" fill=\"#E8B98A\"></rect><rect x=\"261\" y=\"166\" width=\"3\" height=\"34\" fill=\"#E8B98A\"></rect><rect x=\"270\" y=\"166\" width=\"3\" height=\"34\" fill=\"#E8B98A\"></rect><rect x=\"279\" y=\"166\" width=\"3\" height=\"34\" fill=\"#E8B98A\"></rect><rect x=\"288\" y=\"166\" width=\"3\" height=\"34\" fill=\"#E8B98A\"></rect><rect x=\"297\" y=\"166\" width=\"3\" height=\"34\" fill=\"#E8B98A\"></rect><rect x=\"306\" y=\"166\" width=\"3\" height=\"34\" fill=\"#E8B98A\"></rect><rect x=\"315\" y=\"166\" width=\"3\" height=\"34\" fill=\"#E8B98A\"></rect><rect x=\"324\" y=\"166\" width=\"3\" height=\"34\" fill=\"#E8B98A\"></rect><rect x=\"333\" y=\"166\" width=\"3\" height=\"34\" fill=\"#E8B98A\"></rect><rect x=\"242\" y=\"154\" width=\"7\" height=\"68\" rx=\"3\" fill=\"#C98E5A\"></rect><rect x=\"339\" y=\"154\" width=\"7\" height=\"68\" rx=\"3\" fill=\"#C98E5A\"></rect><rect x=\"250\" y=\"190\" width=\"88\" height=\"8\" rx=\"3\" fill=\"#fff\"></rect><circle cx=\"294\" cy=\"148\" r=\"10\" fill=\"#3F6DB0\"></circle><text x=\"294\" y=\"152\" text-anchor=\"middle\" font-family=\"Nunito, sans-serif\" font-weight=\"800\" font-size=\"12\" fill=\"#fff\">1</text><circle cx=\"332\" cy=\"82\" r=\"10\" fill=\"#3F6DB0\"></circle><text x=\"332\" y=\"86\" text-anchor=\"middle\" font-family=\"Nunito, sans-serif\" font-weight=\"800\" font-size=\"12\" fill=\"#fff\">2</text><circle cx=\"253\" cy=\"108\" r=\"10\" fill=\"#3F6DB0\"></circle><text x=\"253\" y=\"112\" text-anchor=\"middle\" font-family=\"Nunito, sans-serif\" font-weight=\"800\" font-size=\"12\" fill=\"#fff\">3</text><circle cx=\"113\" cy=\"100\" r=\"10\" fill=\"#3F6DB0\"></circle><text x=\"113\" y=\"104\" text-anchor=\"middle\" font-family=\"Nunito, sans-serif\" font-weight=\"800\" font-size=\"12\" fill=\"#fff\">4</text><circle cx=\"38\" cy=\"86\" r=\"10\" fill=\"#3F6DB0\"></circle><text x=\"38\" y=\"90\" text-anchor=\"middle\" font-family=\"Nunito, sans-serif\" font-weight=\"800\" font-size=\"12\" fill=\"#fff\">5</text><circle cx=\"222\" cy=\"164\" r=\"10\" fill=\"#3F6DB0\"></circle><text x=\"222\" y=\"168\" text-anchor=\"middle\" font-family=\"Nunito, sans-serif\" font-weight=\"800\" font-size=\"12\" fill=\"#fff\">6</text><circle cx=\"146\" cy=\"184\" r=\"10\" fill=\"#3F6DB0\"></circle><text x=\"146\" y=\"188\" text-anchor=\"middle\" font-family=\"Nunito, sans-serif\" font-weight=\"800\" font-size=\"12\" fill=\"#fff\">7</text><circle cx=\"52\" cy=\"160\" r=\"10\" fill=\"#3F6DB0\"></circle><text x=\"52\" y=\"164\" text-anchor=\"middle\" font-family=\"Nunito, sans-serif\" font-weight=\"800\" font-size=\"12\" fill=\"#fff\">8</text><circle cx=\"196\" cy=\"148\" r=\"10\" fill=\"#3F6DB0\"></circle><text x=\"196\" y=\"152\" text-anchor=\"middle\" font-family=\"Nunito, sans-serif\" font-weight=\"800\" font-size=\"12\" fill=\"#fff\">9</text>",
  c: "<rect x=\"0\" y=\"0\" width=\"354\" height=\"150\" fill=\"#FDF1F6\"></rect><rect x=\"0\" y=\"150\" width=\"354\" height=\"80\" fill=\"#EBD9C6\"></rect><rect x=\"160\" y=\"20\" width=\"72\" height=\"62\" rx=\"5\" fill=\"#E8B98A\"></rect><rect x=\"166\" y=\"26\" width=\"60\" height=\"50\" rx=\"3\" fill=\"#E3EEFC\"></rect><path d=\"M196 26 V76\" stroke=\"#E8B98A\" stroke-width=\"4\"></path><rect x=\"94\" y=\"64\" width=\"34\" height=\"26\" rx=\"2\" fill=\"#fff\" stroke=\"#E7DCE3\" stroke-width=\"1.5\"></rect><path d=\"M98 86 L108 74 L118 86 Z\" fill=\"#8FB84A\"></path><circle cx=\"121\" cy=\"71\" r=\"3.5\" fill=\"#FFE29A\"></circle><rect x=\"12\" y=\"96\" width=\"52\" height=\"40\" rx=\"14\" fill=\"#C9B8F0\"></rect><rect x=\"6\" y=\"116\" width=\"64\" height=\"26\" rx=\"10\" fill=\"#B3A0E6\"></rect><rect x=\"12\" y=\"142\" width=\"5\" height=\"8\" fill=\"#6E3B57\"></rect><rect x=\"59\" y=\"142\" width=\"5\" height=\"8\" fill=\"#6E3B57\"></rect><rect x=\"76\" y=\"110\" width=\"74\" height=\"40\" rx=\"4\" fill=\"#E8B98A\"></rect><rect x=\"80\" y=\"114\" width=\"66\" height=\"32\" rx=\"2\" fill=\"#F6E2CC\"></rect><rect x=\"79\" y=\"128\" width=\"68\" height=\"4\" fill=\"#E8B98A\"></rect><circle cx=\"90\" cy=\"122\" r=\"5\" fill=\"#F6B860\"></circle><rect x=\"104\" y=\"117\" width=\"10\" height=\"10\" rx=\"2\" fill=\"#A9CBF9\"></rect><rect x=\"124\" y=\"119\" width=\"14\" height=\"7\" rx=\"3.5\" fill=\"#F8B9D4\"></rect><rect x=\"88\" y=\"135\" width=\"12\" height=\"9\" rx=\"2\" fill=\"#C9B8F0\"></rect><circle cx=\"128\" cy=\"140\" r=\"4.5\" fill=\"#8FB84A\"></circle><rect x=\"156\" y=\"104\" width=\"80\" height=\"34\" rx=\"3\" fill=\"#E8B98A\"></rect><rect x=\"159\" y=\"107\" width=\"74\" height=\"28\" rx=\"2\" fill=\"#E6F0FA\"></rect><path d=\"M166 130 L178 112 M176 130 L188 112\" stroke=\"#fff\" stroke-width=\"2.5\" stroke-linecap=\"round\"></path><rect x=\"152\" y=\"126\" width=\"88\" height=\"5\" rx=\"2.5\" fill=\"#C98E5A\"></rect><rect x=\"154\" y=\"122\" width=\"4\" height=\"12\" rx=\"2\" fill=\"#C98E5A\"></rect><rect x=\"234\" y=\"122\" width=\"4\" height=\"12\" rx=\"2\" fill=\"#C98E5A\"></rect><rect x=\"242\" y=\"124\" width=\"22\" height=\"26\" rx=\"5\" fill=\"#C98E5A\"></rect><path d=\"M242 135 H264\" stroke=\"#fff\" stroke-width=\"1.5\" opacity=\".4\"></path><rect x=\"246\" y=\"118\" width=\"14\" height=\"8\" rx=\"3\" fill=\"#A9CBF9\"></rect><rect x=\"270\" y=\"98\" width=\"76\" height=\"52\" rx=\"4\" fill=\"#E8B98A\"></rect><rect x=\"275\" y=\"104\" width=\"66\" height=\"19\" rx=\"2\" fill=\"#C98E5A\" opacity=\".55\"></rect><rect x=\"275\" y=\"126\" width=\"66\" height=\"19\" rx=\"2\" fill=\"#C98E5A\" opacity=\".55\"></rect><rect x=\"272\" y=\"90\" width=\"72\" height=\"9\" rx=\"4\" fill=\"#F8B9D4\"></rect><circle cx=\"308\" cy=\"114\" r=\"2\" fill=\"#6E3B57\"></circle><circle cx=\"308\" cy=\"136\" r=\"2\" fill=\"#6E3B57\"></circle><rect x=\"22\" y=\"176\" width=\"58\" height=\"7\" rx=\"3\" fill=\"#F6B860\"></rect><rect x=\"27\" y=\"183\" width=\"5\" height=\"26\" fill=\"#E39A3C\"></rect><rect x=\"70\" y=\"183\" width=\"5\" height=\"26\" fill=\"#E39A3C\"></rect><rect x=\"84\" y=\"190\" width=\"22\" height=\"6\" rx=\"3\" fill=\"#F8B9D4\"></rect><rect x=\"100\" y=\"172\" width=\"6\" height=\"22\" rx=\"3\" fill=\"#F8B9D4\"></rect><rect x=\"86\" y=\"196\" width=\"4\" height=\"13\" fill=\"#E895BB\"></rect><rect x=\"100\" y=\"196\" width=\"4\" height=\"13\" fill=\"#E895BB\"></rect><ellipse cx=\"44\" cy=\"174\" rx=\"9\" ry=\"3\" fill=\"#fff\" stroke=\"#D8CCD6\" stroke-width=\"1\"></ellipse><rect x=\"62\" y=\"164\" width=\"5\" height=\"11\" rx=\"2\" fill=\"#A9CBF9\"></rect><circle cx=\"64.5\" cy=\"161\" r=\"3.5\" fill=\"#F8B9D4\"></circle><ellipse cx=\"126\" cy=\"206\" rx=\"16\" ry=\"5\" fill=\"#D9C6F2\"></ellipse><rect x=\"110\" y=\"190\" width=\"32\" height=\"16\" rx=\"6\" fill=\"#C9B8F0\"></rect><ellipse cx=\"126\" cy=\"190\" rx=\"16\" ry=\"5\" fill=\"#D9C6F2\"></ellipse><rect x=\"168\" y=\"196\" width=\"34\" height=\"20\" rx=\"6\" fill=\"#C98E5A\"></rect><circle cx=\"176\" cy=\"194\" r=\"6\" fill=\"#F6B860\"></circle><circle cx=\"188\" cy=\"192\" r=\"6\" fill=\"#F8B9D4\"></circle><circle cx=\"196\" cy=\"196\" r=\"5\" fill=\"#A9CBF9\"></circle><rect x=\"246\" y=\"160\" width=\"96\" height=\"6\" rx=\"3\" fill=\"#E8B98A\"></rect><rect x=\"246\" y=\"198\" width=\"96\" height=\"7\" rx=\"3\" fill=\"#E8B98A\"></rect><rect x=\"252\" y=\"166\" width=\"3\" height=\"34\" fill=\"#E8B98A\"></rect><rect x=\"261\" y=\"166\" width=\"3\" height=\"34\" fill=\"#E8B98A\"></rect><rect x=\"270\" y=\"166\" width=\"3\" height=\"34\" fill=\"#E8B98A\"></rect><rect x=\"279\" y=\"166\" width=\"3\" height=\"34\" fill=\"#E8B98A\"></rect><rect x=\"288\" y=\"166\" width=\"3\" height=\"34\" fill=\"#E8B98A\"></rect><rect x=\"297\" y=\"166\" width=\"3\" height=\"34\" fill=\"#E8B98A\"></rect><rect x=\"306\" y=\"166\" width=\"3\" height=\"34\" fill=\"#E8B98A\"></rect><rect x=\"315\" y=\"166\" width=\"3\" height=\"34\" fill=\"#E8B98A\"></rect><rect x=\"324\" y=\"166\" width=\"3\" height=\"34\" fill=\"#E8B98A\"></rect><rect x=\"333\" y=\"166\" width=\"3\" height=\"34\" fill=\"#E8B98A\"></rect><rect x=\"242\" y=\"154\" width=\"7\" height=\"68\" rx=\"3\" fill=\"#C98E5A\"></rect><rect x=\"339\" y=\"154\" width=\"7\" height=\"68\" rx=\"3\" fill=\"#C98E5A\"></rect><rect x=\"250\" y=\"190\" width=\"88\" height=\"8\" rx=\"3\" fill=\"#fff\"></rect><circle cx=\"294\" cy=\"148\" r=\"10\" fill=\"#3F6DB0\"></circle><text x=\"294\" y=\"152\" text-anchor=\"middle\" font-family=\"Nunito, sans-serif\" font-weight=\"800\" font-size=\"12\" fill=\"#fff\">1</text><circle cx=\"332\" cy=\"82\" r=\"10\" fill=\"#3F6DB0\"></circle><text x=\"332\" y=\"86\" text-anchor=\"middle\" font-family=\"Nunito, sans-serif\" font-weight=\"800\" font-size=\"12\" fill=\"#fff\">2</text><circle cx=\"253\" cy=\"108\" r=\"10\" fill=\"#3F6DB0\"></circle><text x=\"253\" y=\"112\" text-anchor=\"middle\" font-family=\"Nunito, sans-serif\" font-weight=\"800\" font-size=\"12\" fill=\"#fff\">3</text><circle cx=\"113\" cy=\"100\" r=\"10\" fill=\"#3F6DB0\"></circle><text x=\"113\" y=\"104\" text-anchor=\"middle\" font-family=\"Nunito, sans-serif\" font-weight=\"800\" font-size=\"12\" fill=\"#fff\">4</text><circle cx=\"38\" cy=\"86\" r=\"10\" fill=\"#3F6DB0\"></circle><text x=\"38\" y=\"90\" text-anchor=\"middle\" font-family=\"Nunito, sans-serif\" font-weight=\"800\" font-size=\"12\" fill=\"#fff\">5</text><circle cx=\"146\" cy=\"184\" r=\"10\" fill=\"#3F6DB0\"></circle><text x=\"146\" y=\"188\" text-anchor=\"middle\" font-family=\"Nunito, sans-serif\" font-weight=\"800\" font-size=\"12\" fill=\"#fff\">6</text><circle cx=\"52\" cy=\"160\" r=\"10\" fill=\"#3F6DB0\"></circle><text x=\"52\" y=\"164\" text-anchor=\"middle\" font-family=\"Nunito, sans-serif\" font-weight=\"800\" font-size=\"12\" fill=\"#fff\">7</text><circle cx=\"196\" cy=\"96\" r=\"10\" fill=\"#3F6DB0\"></circle><text x=\"196\" y=\"100\" text-anchor=\"middle\" font-family=\"Nunito, sans-serif\" font-weight=\"800\" font-size=\"12\" fill=\"#fff\">8</text><circle cx=\"214\" cy=\"190\" r=\"10\" fill=\"#3F6DB0\"></circle><text x=\"214\" y=\"194\" text-anchor=\"middle\" font-family=\"Nunito, sans-serif\" font-weight=\"800\" font-size=\"12\" fill=\"#fff\">9</text>",
};

export const COPY_TATA_KAMAR = {
  kicker: 'CONTOH TATA KAMAR',
  judul: (usia: string) => `Kamar bayi ${usia}`,
  petunjuk: 'Ketuk keterangan untuk penjelasannya',
  baca: 'Baca',
  sumber: 'Disarikan dari The Montessori Baby (Davies & Uzodike), disesuaikan dengan pedoman tidur aman. Gambar ulang Rekah · DRAFT',
  duaJudul: 'Tempat tidur bayi: ada dua pendapat',
  montessoriLabel: 'MONTESSORI',
  montessori: 'Kasur lantai sejak lahir, agar bayi bebas bergerak dan kelak bisa naik dan turun sendiri.',
  aapLabel: 'PEDOMAN TIDUR AMAN (AAP)',
  aap: 'Alas tidur khusus bayi yang terpisah, di kamar orang tua, setidaknya selama 6 bulan pertama.',
  pilihanRekah: 'Rekah mengikuti pedoman tidur aman sampai 12 bulan, lalu kasur lantai. Bila memilih kasur lantai lebih awal: kasur padat dan rata, tanpa bantal, selimut, atau boneka di sekitarnya, tanpa celah antara kasur dan dinding, dan seluruh kamar aman dijelajahi.',
  sumberLabel: 'SUMBER',
};

/** Sumber pedoman tidur aman (dibuka di tab baru). */
export const SUMBER_TIDUR_AMAN = [
  { label: 'AAP (2022). Sleep-Related Infant Deaths: Updated 2022 Recommendations. Pediatrics 150(1).', url: 'https://doi.org/10.1542/peds.2022-057990' },
  { label: 'Panduan tidur aman untuk orang tua dari AAP (HealthyChildren.org, bahasa Inggris)', url: 'https://www.healthychildren.org/English/ages-stages/baby/sleep/Pages/A-Parents-Guide-to-Safe-Sleep.aspx' },
];

const nomor = (n: number, besar = 24): React.ReactNode => (
  <span aria-hidden="true" style={{ flex: 'none', width: besar, height: besar, borderRadius: 999, background: BIRU, color: '#fff', fontFamily: 'Nunito, sans-serif', fontWeight: 800, fontSize: besar === 24 ? 12 : 11.5, display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>{n}</span>
);

/** Kotak "dua pendapat" tentang tempat tidur bayi, dengan sumber AAP. */
export function DuaPendapatTidur({ denganNomor = false }: { denganNomor?: boolean }) {
  const C = COPY_TATA_KAMAR;
  const blok = (label: string, isi: string) => (
    <div style={{ background: '#fff', borderRadius: 12, padding: '8px 10px' }}>
      <p style={{ margin: 0, fontFamily: 'Nunito, sans-serif', fontWeight: 800, fontSize: 11, letterSpacing: '.05em', color: '#8A5A74' }}>{label}</p>
      <p style={{ margin: '2px 0 0', fontFamily: 'Nunito, sans-serif', fontWeight: 600, fontSize: 13, lineHeight: 1.45, color: PLUM }}>{isi}</p>
    </div>
  );
  return (
    <div style={{ background: '#FFF6DC', border: '1.5px solid #F3D88E', borderRadius: 16, padding: '12px 12px 10px', display: 'flex', flexDirection: 'column', gap: 8 }}>
      <p style={{ margin: 0, display: 'flex', alignItems: 'center', gap: 8, fontFamily: 'Nunito, sans-serif', fontWeight: 800, fontSize: 14, color: PLUM }}>
        {denganNomor && nomor(1, 22)}{C.duaJudul}
      </p>
      {blok(C.montessoriLabel, C.montessori)}
      {blok(C.aapLabel, C.aap)}
      <p style={{ margin: 0, fontFamily: 'Nunito, sans-serif', fontWeight: 600, fontSize: 13, lineHeight: 1.5, color: PLUM }}>{C.pilihanRekah}</p>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
        <span style={{ fontFamily: 'Nunito, sans-serif', fontWeight: 800, fontSize: 11, letterSpacing: '.05em', color: '#8A5A74' }}>{C.sumberLabel}</span>
        {SUMBER_TIDUR_AMAN.map(s => (
          <a key={s.url} href={s.url} target="_blank" rel="noopener noreferrer"
            style={{ display: 'inline-flex', alignItems: 'flex-start', gap: 5, fontFamily: 'Nunito, sans-serif', fontWeight: 700, fontSize: 12, lineHeight: 1.4, color: BIRU }}>
            <span>{s.label}</span><ExternalLink size={13} strokeWidth={2.4} aria-hidden="true" style={{ flexShrink: 0, marginTop: 2 }} />
          </a>
        ))}
      </div>
    </div>
  );
}

/** Kartu "Contoh tata kamar" untuk tahap usia anak. Baris yang butirnya ada di daftar bisa diketuk. */
export function KartuTataKamar({ tahap, bisaDibuka, onBuka }: { tahap: TahapKamar; bisaDibuka: (butir: string) => boolean; onBuka: (butir: string) => void }) {
  useTandaiFitur('tata-kamar'); // Phase 65: Kenali Rekah
  const C = COPY_TATA_KAMAR;
  const k = TATA_KAMAR[tahap];
  return (
    <div style={{ background: '#fff', border: '1.5px solid #E9DDF4', borderRadius: 22, padding: '14px 14px 12px', display: 'flex', flexDirection: 'column', gap: 10, minWidth: 0 }}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
        <span style={{ fontFamily: 'Nunito, sans-serif', fontWeight: 800, fontSize: 11.5, letterSpacing: '.06em', color: '#8A5A74' }}>{C.kicker}</span>
        <span style={{ fontFamily: 'Fredoka, sans-serif', fontWeight: 600, fontSize: 18, color: PLUM }}>{C.judul(k.usia)}</span>
        <span style={{ fontFamily: 'Nunito, sans-serif', fontWeight: 600, fontSize: 12.5, lineHeight: 1.45, color: TEKS2 }}>{k.pembuka}</span>
      </div>
      <svg viewBox="0 0 354 230" width="100%" role="img" aria-label={`Denah kamar bayi ${k.usia} dengan nomor tiap perabot`}
        style={{ display: 'block', borderRadius: 16, maxWidth: 420 }} dangerouslySetInnerHTML={{ __html: DENAH[tahap] }} />
      <DuaPendapatTidur denganNomor />
      <span style={{ fontFamily: 'Nunito, sans-serif', fontWeight: 800, fontSize: 12, color: BIRU }}>{C.petunjuk}</span>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
        {k.baris.map((b, i) => {
          const buka = !!b.butir && bisaDibuka(b.butir);
          return buka ? (
            <button key={i} type="button" onClick={() => onBuka(b.butir!)} className="rk-pr-baris"
              style={{ display: 'flex', alignItems: 'center', gap: 10, width: '100%', minHeight: 44, padding: '6px 10px', boxSizing: 'border-box', border: '1.5px solid #DCE6F3', borderRadius: 14, background: '#fff', textAlign: 'left', cursor: 'pointer', color: PLUM }}>
              {nomor(i + 1)}
              <span style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column', gap: 1 }}>
                <span style={{ fontFamily: 'Nunito, sans-serif', fontWeight: 700, fontSize: 13.5, lineHeight: 1.3 }}>{b.nama}</span>
                <span className="rk-pr-baca" style={{ fontFamily: 'Nunito, sans-serif', fontWeight: 800, fontSize: 11.5, color: BIRU }}>{C.baca}: {b.label}</span>
              </span>
              <ChevronRight size={18} strokeWidth={2.6} color={BIRU} aria-hidden="true" style={{ flexShrink: 0 }} />
            </button>
          ) : (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10, minHeight: 44, padding: '6px 10px', boxSizing: 'border-box', borderRadius: 14, background: '#F7F2F6', color: PLUM }}>
              {nomor(i + 1)}
              <span style={{ fontFamily: 'Nunito, sans-serif', fontWeight: 700, fontSize: 13.5, lineHeight: 1.3 }}>{b.nama}</span>
            </div>
          );
        })}
      </div>
      <p style={{ margin: 0, fontFamily: 'Nunito, sans-serif', fontWeight: 600, fontSize: 11, lineHeight: 1.45, color: TEKS2 }}>{C.sumber}</p>
    </div>
  );
}
