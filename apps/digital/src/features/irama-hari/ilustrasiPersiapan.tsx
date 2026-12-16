// =============================================================
// Ilustrasi Persiapan rumah (Phase 50) — satu gambar datar per butir, tampil di atas
// layar penjelasan. Palet Langit Peony, garis Plum. Tanpa emoji, tanpa teks di gambar
// (kecuali angka urutan). Butir tanpa ilustrasi → tidak ada gambar (layar tetap utuh).
// Dibangun bertahap per ruangan; daftar yang sudah ada: ILUSTRASI di bawah.
// =============================================================
import React from 'react';

const PLUM = '#6E3B57';
const KULIT = '#E9B48E';
const HIJAU = '#8FB84A';
const HIJAU_TUA = '#6F9E3F';
const RUMPUT = '#A7C63E';
const KAYU = '#E8B98A';
const KAYU_TUA = '#C98E5A';
const MADU = '#F6B860';
const KUNING = '#FFE29A';
const LANGIT = '#E3EEFC';
const BIRU = '#A9CBF9';
const BIRU_TUA = '#7FB0EE';
const PINK = '#F8B9D4';
const UNGU = '#C9B8F0';

const Bingkai: React.FC<{ latar: string; label: string; children: React.ReactNode }> = ({ latar, label, children }) => (
  <svg viewBox="0 0 358 200" width="100%" role="img" aria-label={label} style={{ display: 'block', borderRadius: 22, maxWidth: 420 }}>
    <rect x="0" y="0" width="358" height="200" rx="22" fill={latar} />
    {children}
  </svg>
);

const Matahari = ({ x = 306, y = 44, r = 20 }: { x?: number; y?: number; r?: number }) => <circle cx={x} cy={y} r={r} fill={KUNING} />;
const Awan = ({ x, y }: { x: number; y: number }) => (
  <g fill="#fff"><ellipse cx={x} cy={y} rx={28} ry={10} /><ellipse cx={x + 18} cy={y - 8} rx={16} ry={11} /></g>
);
/** Tanah di bawah, mengikuti sudut bawah bingkai. */
const Tanah = ({ y = 168, warna = RUMPUT }: { y?: number; warna?: string }) => (
  <path d={`M0 ${y} H358 V178 Q358 200 336 200 H22 Q0 200 0 178 Z`} fill={warna} />
);
const Bukit = () => <path d="M0 142 Q90 108 182 134 T358 122 V200 H0 Z" fill="#CDE6D5" />;
const Pohon = ({ x, y, s = 1 }: { x: number; y: number; s?: number }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-5} y={0} width={11} height={58} rx={4} fill={KAYU_TUA} />
    <circle cx={0} cy={-10} r={28} fill={HIJAU} /><circle cx={-20} cy={6} r={18} fill={HIJAU} /><circle cx={20} cy={6} r={18} fill={HIJAU_TUA} />
  </g>
);
/** Anak sederhana. pose: berdiri | lari | seimbang (tangan terentang). (x,y) = titik kepala. */
const Anak = ({ x, y, pose = 'berdiri', baju = PINK }: { x: number; y: number; pose?: 'berdiri' | 'lari' | 'seimbang'; baju?: string }) => {
  const kaki = pose === 'lari'
    ? <><path d={`M${x - 8} ${y + 44} L${x - 20} ${y + 62} L${x - 32} ${y + 64}`} /><path d={`M${x} ${y + 44} L${x + 12} ${y + 58} L${x + 22} ${y + 52}`} /></>
    : <><path d={`M${x - 6} ${y + 44} V${y + 66}`} /><path d={`M${x + 6} ${y + 44} V${y + 66}`} /></>;
  const tangan = pose === 'seimbang'
    ? <><path d={`M${x - 10} ${y + 22} L${x - 34} ${y + 16}`} /><path d={`M${x + 10} ${y + 22} L${x + 34} ${y + 16}`} /></>
    : pose === 'lari'
      ? <><path d={`M${x - 10} ${y + 22} L${x - 24} ${y + 34}`} /><path d={`M${x + 8} ${y + 20} L${x + 22} ${y + 12}`} /></>
      : <><path d={`M${x - 10} ${y + 22} L${x - 16} ${y + 40}`} /><path d={`M${x + 10} ${y + 22} L${x + 16} ${y + 40}`} /></>;
  return (
    <g strokeLinecap="round" fill="none">
      <g stroke={PLUM} strokeWidth={7}>{kaki}</g>
      <g stroke={KULIT} strokeWidth={6}>{tangan}</g>
      <rect x={x - 12} y={y + 12} width={24} height={36} rx={10} fill={baju} stroke="none" transform={pose === 'lari' ? `rotate(12 ${x} ${y + 30})` : undefined} />
      <circle cx={x} cy={y} r={12} fill={KULIT} stroke="none" />
      <path d={`M${x - 12} ${y - 2} Q${x - 10} ${y - 16} ${x + 4} ${y - 14} Q${x + 14} ${y - 12} ${x + 12} ${y - 2} Q${x + 4} ${y - 8} ${x - 12} ${y - 2} Z`} fill={PLUM} stroke="none" />
    </g>
  );
};
const Bola = ({ x, y, r = 11 }: { x: number; y: number; r?: number }) => (
  <g><circle cx={x} cy={y} r={r} fill={MADU} /><path d={`M${x - r + 2} ${y - 4} Q${x} ${y + 6} ${x + r - 2} ${y - 4}`} stroke="#fff" strokeWidth={2.5} fill="none" strokeLinecap="round" /></g>
);
const Penyiram = ({ x, y }: { x: number; y: number }) => (
  <g>
    <path d={`M${x + 10} ${y + 2} Q${x + 8} ${y - 14} ${x + 26} ${y - 14} Q${x + 40} ${y - 14} ${x + 40} ${y}`} stroke={PLUM} strokeWidth={3.5} fill="none" strokeLinecap="round" />
    <path d={`M${x + 46} ${y + 16} L${x + 66} ${y - 6}`} stroke={BIRU_TUA} strokeWidth={6} strokeLinecap="round" />
    <rect x={x} y={y} width={48} height={40} rx={10} fill={BIRU} />
  </g>
);
const Sekop = ({ x, y, rot = 18 }: { x: number; y: number; rot?: number }) => (
  <g transform={`rotate(${rot} ${x} ${y})`}>
    <rect x={x - 5} y={y - 34} width={10} height={34} rx={4} fill={MADU} />
    <path d={`M${x - 11} ${y} Q${x - 7} ${y + 26} ${x + 5} ${y + 30} Q${x + 15} ${y + 22} ${x + 11} ${y} Z`} fill={UNGU} />
  </g>
);
const Tunas = ({ x, y }: { x: number; y: number }) => (
  <g>
    <path d={`M${x} ${y} V${y - 20}`} stroke={HIJAU_TUA} strokeWidth={3} strokeLinecap="round" />
    <ellipse cx={x - 7} cy={y - 18} rx={8} ry={4.5} fill={HIJAU} transform={`rotate(-30 ${x - 7} ${y - 18})`} />
    <ellipse cx={x + 7} cy={y - 24} rx={8} ry={4.5} fill={RUMPUT} transform={`rotate(30 ${x + 7} ${y - 24})`} />
  </g>
);

// ── Luar ruangan ───────────────────────────────────────────────────────────
const Taman = () => (
  <Bingkai latar={LANGIT} label="Taman dengan pohon, jalan setapak, dan bangku">
    <Matahari /><Awan x={80} y={44} />
    <Bukit /><Tanah y={160} />
    <path d="M150 200 Q170 170 230 160 Q290 150 358 152" stroke="#F3E3C8" strokeWidth={18} fill="none" />
    <Pohon x={70} y={104} /><Pohon x={286} y={96} s={0.9} />
    <rect x={150} y={128} width={64} height={8} rx={3} fill={KAYU_TUA} /><rect x={150} y={114} width={64} height={7} rx={3} fill={KAYU} />
    <rect x={156} y={136} width={6} height={18} fill={KAYU_TUA} /><rect x={202} y={136} width={6} height={18} fill={KAYU_TUA} />
  </Bingkai>
);
const Teduh = () => (
  <Bingkai latar={LANGIT} label="Tikar di bawah pohon rindang dengan buku terbuka">
    <Matahari x={56} y={40} /><Bukit /><Tanah y={164} />
    <g transform="translate(220 66) scale(1.5)">
      <rect x={-5} y={0} width={11} height={58} rx={4} fill={KAYU_TUA} />
      <circle cx={0} cy={-10} r={28} fill={HIJAU} /><circle cx={-22} cy={4} r={20} fill={HIJAU} /><circle cx={22} cy={4} r={20} fill={HIJAU_TUA} />
    </g>
    <ellipse cx={200} cy={170} rx={110} ry={14} fill="#000" opacity={0.08} />
    <g transform="rotate(-4 170 166)">
      <rect x={110} y={150} width={130} height={30} rx={6} fill={PINK} />
      {[126, 152, 178, 204, 230].map(x => <rect key={x} x={x - 6} y={150} width={8} height={30} fill="#fff" opacity={0.6} />)}
    </g>
    <g transform="rotate(-4 170 160)">
      <path d="M146 156 Q156 152 168 156 V170 Q156 166 146 170 Z" fill="#fff" stroke={PLUM} strokeWidth={2} strokeLinejoin="round" />
      <path d="M168 156 Q180 152 190 156 V170 Q180 166 168 170 Z" fill="#fff" stroke={PLUM} strokeWidth={2} strokeLinejoin="round" />
      <path d="M152 160 H162 M174 160 H184" stroke={BIRU_TUA} strokeWidth={1.5} />
    </g>
  </Bingkai>
);
const PerlindunganLuar = () => (
  <Bingkai latar="#FFF6DC" label="Keranjang berisi topi bertepi lebar dan dua botol losion">
    <Matahari x={300} y={46} r={22} />
    <g stroke={MADU} strokeWidth={3} strokeLinecap="round"><path d="M300 12 v-6" /><path d="M334 46 h6" /><path d="M266 46 h-6" /><path d="M324 22 l4 -4" /></g>
    <Tanah y={168} warna="#E8D3B5" />
    <rect x={100} y={118} width={150} height={56} rx={12} fill={KAYU} />
    <g stroke={KAYU_TUA} strokeWidth={2.5}><path d="M100 136 H250" /><path d="M100 154 H250" /></g>
    <ellipse cx={150} cy={112} rx={44} ry={10} fill={MADU} /><path d="M128 112 Q130 88 150 88 Q170 88 172 112 Z" fill={MADU} /><path d="M130 106 H170" stroke={PINK} strokeWidth={5} />
    <rect x={196} y={86} width={20} height={34} rx={6} fill={BIRU} /><rect x={200} y={78} width={12} height={10} rx={2} fill={PLUM} />
    <rect x={222} y={94} width={18} height={26} rx={6} fill={PINK} /><rect x={226} y={87} width={10} height={9} rx={2} fill={PLUM} />
  </Bingkai>
);
const Balkon = () => (
  <Bingkai latar={LANGIT} label="Balkon berpagar tinggi dengan celah rapat, pot tanaman jauh dari pagar">
    <Awan x={250} y={40} /><Matahari x={70} y={44} />
    <rect x={0} y={150} width={358} height={50} fill="#E8D3B5" />
    <Tanah y={176} warna="#DCC3A0" />
    <rect x={24} y={62} width={310} height={8} rx={4} fill={PLUM} />
    {Array.from({ length: 21 }, (_, i) => <rect key={i} x={30 + i * 14.6} y={70} width={4} height={82} fill={PLUM} />)}
    <rect x={24} y={148} width={310} height={6} rx={3} fill={PLUM} />
    <g transform="translate(-24 14)">
      <path d="M244 176 L250 150 H286 L292 176 Z" fill={KAYU_TUA} transform="translate(0 -6)" />
      <circle cx={268} cy={126} r={16} fill={HIJAU} /><circle cx={256} cy={136} r={11} fill={HIJAU_TUA} /><circle cx={280} cy={136} r={11} fill={HIJAU} />
    </g>
  </Bingkai>
);
const Lapang = () => (
  <Bingkai latar={LANGIT} label="Anak berlari mengejar bola di halaman berumput dekat pohon">
    <Matahari /><Awan x={84} y={42} /><Awan x={196} y={62} />
    <Bukit /><Tanah y={168} />
    <Pohon x={276} y={96} />
    <g stroke={PLUM} strokeLinecap="round" strokeWidth={3} opacity={0.35}><path d="M88 108 h16" /><path d="M82 120 h18" /><path d="M90 132 h12" /></g>
    <Anak x={134} y={94} pose="lari" />
    <Bola x={190} y={152} />
  </Bingkai>
);
const KotakPasir = () => (
  <Bingkai latar="#FFF6DC" label="Kotak pasir kayu dengan ember kecil, sekop, dan tutup yang bersandar">
    <Matahari x={70} y={44} /><Tanah y={160} warna={RUMPUT} />
    <rect x={230} y={58} width={96} height={86} rx={6} fill={KAYU} transform="rotate(10 278 101)" />
    <g stroke={KAYU_TUA} strokeWidth={2.5} transform="rotate(10 278 101)"><path d="M230 86 H326" /><path d="M230 114 H326" /></g>
    <rect x={70} y={120} width={180} height={50} rx={8} fill={KAYU_TUA} />
    <path d="M78 124 Q120 98 160 116 Q200 102 242 124 Z" fill="#F3DCA8" />
    <rect x={78} y={122} width={164} height={10} fill="#F3DCA8" />
    <path d="M110 92 L114 120 H140 L144 92 Z" fill={PINK} /><path d="M108 92 Q127 74 146 92" stroke={PLUM} strokeWidth={3} fill="none" />
    <Sekop x={190} y={100} rot={-24} />
  </Bingkai>
);
const Kebun = () => (
  <Bingkai latar="#FFF6DC" label="Kotak kebun kecil berisi tunas, penyiram kecil, dan sekop ukuran anak">
    <Matahari x={300} y={46} />
    <Tanah y={172} warna="#E8D3B5" />
    {[122, 150, 178, 206, 234].map(x => <Tunas key={x} x={x} y={124} />)}
    <rect x={100} y={120} width={160} height={10} rx={3} fill="#8A5A3C" />
    <rect x={96} y={126} width={168} height={48} rx={7} fill={KAYU} />
    <g stroke={KAYU_TUA} strokeWidth={2.5}><path d="M96 142 H264" /><path d="M96 158 H264" /></g>
    <Penyiram x={30} y={134} />
    <g fill={BIRU_TUA}><circle cx={102} cy={114} r={3} /><circle cx={110} cy={106} r={2.5} /></g>
    <Sekop x={291} y={146} />
  </Bingkai>
);
const Perkakas = () => (
  <Bingkai latar="#EAF3E7" label="Penyiram, sekop, dan garu kecil tergantung rendah di dinding, keranjang di bawahnya">
    <rect x={40} y={34} width={278} height={92} rx={10} fill={KAYU} />
    {[80, 150, 220, 280].map(x => <circle key={x} cx={x} cy={50} r={4} fill={KAYU_TUA} />)}
    <Penyiram x={56} y={62} />
    <Sekop x={150} y={86} rot={0} />
    <g transform="translate(220 50)">
      <rect x={-4} y={0} width={8} height={44} rx={3} fill={MADU} />
      <path d="M-18 44 H18" stroke={PLUM} strokeWidth={4} strokeLinecap="round" />
      {[-15, -5, 5, 15].map(x => <path key={x} d={`M${x} 44 V58`} stroke={PLUM} strokeWidth={3} strokeLinecap="round" />)}
    </g>
    <g transform="translate(280 50)"><rect x={-3} y={0} width={6} height={36} rx={3} fill={PINK} /><ellipse cx={0} cy={44} rx={10} ry={8} fill={UNGU} /></g>
    <Tanah y={166} warna="#CDE6D5" />
    <rect x={130} y={140} width={98} height={36} rx={10} fill={KAYU_TUA} />
    <path d="M130 150 H228" stroke={KAYU} strokeWidth={3} />
  </Bingkai>
);
const Seimbang = () => (
  <Bingkai latar={LANGIT} label="Anak berjalan di atas balok kayu rendah dengan tangan terentang">
    <Matahari x={56} y={42} /><Awan x={250} y={44} />
    <path d="M0 150 Q60 120 120 146 Q200 170 260 140 Q310 118 358 140 V200 H0 Z" fill="#CDE6D5" />
    <Tanah y={170} />
    <rect x={90} y={156} width={190} height={12} rx={5} fill={KAYU} /><rect x={104} y={166} width={10} height={10} fill={KAYU_TUA} /><rect x={256} y={166} width={10} height={10} fill={KAYU_TUA} />
    <Anak x={180} y={88} pose="seimbang" baju={BIRU} />
  </Bingkai>
);
const AmatiAlam = () => (
  <Bingkai latar="#F1EAFB" label="Kaca pembesar, stoples berisi daun dan batu, dan buku untuk mengepres daun">
    <Tanah y={156} warna="#E8D3B5" />
    <rect x={40} y={128} width={110} height={30} rx={6} fill={MADU} /><rect x={44} y={122} width={102} height={10} rx={3} fill="#fff" />
    <ellipse cx={95} cy={112} rx={22} ry={10} fill={HIJAU} transform="rotate(-12 95 112)" /><path d="M76 116 L114 108" stroke={HIJAU_TUA} strokeWidth={2} />
    <rect x={170} y={80} width={60} height={78} rx={14} fill="#fff" opacity={0.7} stroke={BIRU_TUA} strokeWidth={3} />
    <rect x={174} y={70} width={52} height={14} rx={4} fill={PLUM} />
    <ellipse cx={192} cy={136} rx={12} ry={8} fill="#B9AFC0" /><ellipse cx={212} cy={128} rx={9} ry={14} fill={HIJAU} transform="rotate(20 212 128)" />
    <circle cx={290} cy={96} r={30} fill="#fff" opacity={0.6} stroke={PLUM} strokeWidth={6} />
    <path d="M268 120 L240 152" stroke={PLUM} strokeWidth={10} strokeLinecap="round" />
  </Bingkai>
);
const Pertukangan = () => (
  <Bingkai latar="#FFF6DC" label="Balok kayu dengan paku, palu kecil, dan kacamata pengaman">
    <Tanah y={160} warna="#E8D3B5" />
    <rect x={60} y={118} width={150} height={44} rx={6} fill={KAYU} /><path d="M60 140 H210" stroke={KAYU_TUA} strokeWidth={2} />
    {[90, 130, 170].map(x => <g key={x}><rect x={x - 2} y={104} width={4} height={16} fill="#8C8496" /><rect x={x - 7} y={100} width={14} height={5} rx={2} fill="#8C8496" /></g>)}
    <g transform="rotate(-30 260 110)"><rect x={256} y={100} width={10} height={62} rx={4} fill={MADU} /><rect x={238} y={90} width={46} height={18} rx={5} fill={PLUM} /></g>
    <g transform="translate(270 54)">
      <rect x={-34} y={-12} width={30} height={22} rx={10} fill={BIRU} stroke={PLUM} strokeWidth={3} opacity={0.9} />
      <rect x={4} y={-12} width={30} height={22} rx={10} fill={BIRU} stroke={PLUM} strokeWidth={3} opacity={0.9} />
      <path d="M-4 -2 H4" stroke={PLUM} strokeWidth={3} />
    </g>
  </Bingkai>
);

// ── Kamar mandi ────────────────────────────────────────────────────────────
const Kartu = ({ x, n, children }: { x: number; n: number; children: React.ReactNode }) => (
  <g>
    <rect x={x + 30} y={22} width={22} height={8} rx={2} fill={KUNING} transform={`rotate(-6 ${x + 41} 26)`} />
    <rect x={x} y={26} width={82} height={74} rx={12} fill="#fff" stroke="#C9D8EE" strokeWidth={2} />
    <circle cx={x + 12} cy={38} r={9} fill="#E0418F" />
    <text x={x + 12} y={42} textAnchor="middle" fontFamily="Nunito, sans-serif" fontWeight={800} fontSize={11} fill="#fff">{n}</text>
    <g transform={`translate(${x + 22} 40)`} fill="none" stroke={PLUM} strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round">{children}</g>
  </g>
);
const Kloset = ({ tutup = false }: { tutup?: boolean }) => (
  <>
    <rect x={10} y={2} width={20} height={13} rx={3} fill="#fff" />
    {tutup && <path d="M4 17 H36" strokeWidth={3.5} />}
    <path d={tutup ? 'M5 20 H35 A15 13 0 0 1 5 22 Z' : 'M5 18 H35 V22 A15 13 0 0 1 5 22 Z'} fill="#fff" />
    <path d="M14 35 h12 v6 h-12 Z" fill="#fff" />
  </>
);
const PanduanToilet = () => (
  <Bingkai latar="#DCEBFB" label="Tiga kartu bergambar di dinding kamar mandi: siram, tutup kloset, cuci tangan, di atas bangku pijakan">
    {[40, 80, 120].map(y => <path key={y} d={`M0 ${y} H358`} stroke="#fff" strokeWidth={2} opacity={0.7} />)}
    {[60, 120, 180, 240, 300].map(x => <path key={x} d={`M${x} 0 V150`} stroke="#fff" strokeWidth={2} opacity={0.7} />)}
    <path d="M0 150 H358 V178 Q358 200 336 200 H22 Q0 200 0 178 Z" fill={UNGU} opacity={0.55} />
    <Kartu x={46} n={1}><Kloset /><path d="M33 7 a5 5 0 1 1 -5 -5" /><path d="M28 0 l1 3 l-3 1" /></Kartu>
    <Kartu x={138} n={2}><Kloset tutup /></Kartu>
    <Kartu x={230} n={3}>
      <path d="M2 8 h18 q8 0 8 8 v3" /><path d="M10 4 h8" /><path d="M14 4 v4" />
      <path d="M28 24 q-2 3 0 5 q2 -2 0 -5 Z" fill={BIRU} stroke={BIRU_TUA} strokeWidth={1.5} />
      <path d="M24 31 q-2 3 0 5 q2 -2 0 -5 Z" fill={BIRU} stroke={BIRU_TUA} strokeWidth={1.5} />
      <rect x={2} y={30} width={15} height={9} rx={3} fill={PINK} />
    </Kartu>
    <rect x={140} y={146} width={78} height={14} rx={5} fill={MADU} />
    <rect x={148} y={160} width={10} height={26} rx={3} fill="#E39A3C" /><rect x={200} y={160} width={10} height={26} rx={3} fill="#E39A3C" />
  </Bingkai>
);

// ── Di seluruh rumah (Phase 50 Tahap 2) ────────────────────────────────────
const DINDING = '#FDF1F6';
const LANTAI = '#EBD9C6';
/** Dinding + lantai ruangan dalam rumah. */
const Ruang: React.FC<{ latar?: string; lantai?: string; label: string; children: React.ReactNode }> = ({ latar = DINDING, lantai = LANTAI, label, children }) => (
  <Bingkai latar={latar} label={label}>
    <path d="M0 158 H358 V178 Q358 200 336 200 H22 Q0 200 0 178 Z" fill={lantai} />
    {children}
  </Bingkai>
);
/** Rak kayu rendah terbuka. (x,y) = sudut kiri atas; tingkat = jumlah papan. */
const Rak = ({ x, y, w, h, tingkat = 2 }: { x: number; y: number; w: number; h: number; tingkat?: number }) => (
  <g>
    <rect x={x} y={y} width={w} height={h} rx={5} fill={KAYU} />
    <rect x={x + 7} y={y + 7} width={w - 14} height={h - 14} rx={3} fill="#F6E2CC" />
    {Array.from({ length: tingkat - 1 }, (_, i) => <rect key={i} x={x + 5} y={y + ((i + 1) * h) / tingkat - 3} width={w - 10} height={6} fill={KAYU} />)}
  </g>
);
const Keranjang = ({ x, y, w = 40, h = 24, warna = KAYU_TUA }: { x: number; y: number; w?: number; h?: number; warna?: string }) => (
  <g><rect x={x} y={y} width={w} height={h} rx={6} fill={warna} /><path d={`M${x} ${y + h / 2} H${x + w}`} stroke="#fff" strokeWidth={2} opacity={0.4} /></g>
);
const Balok = ({ x, y, s = 16, warna = PINK }: { x: number; y: number; s?: number; warna?: string }) => <rect x={x} y={y} width={s} height={s} rx={3} fill={warna} />;
const Buku = ({ x, y, h = 30, warna = BIRU }: { x: number; y: number; h?: number; warna?: string }) => <rect x={x} y={y} width={9} height={h} rx={2} fill={warna} />;
const Gembok = ({ x, y }: { x: number; y: number }) => (
  <g><path d={`M${x - 6} ${y} V${y - 6} a6 6 0 0 1 12 0 V${y}`} stroke={PLUM} strokeWidth={3} fill="none" /><rect x={x - 9} y={y} width={18} height={14} rx={3} fill={MADU} /><circle cx={x} cy={y + 7} r={2} fill={PLUM} /></g>
);
const Botol = ({ x, y, warna = BIRU }: { x: number; y: number; warna?: string }) => (
  <g><rect x={x} y={y + 8} width={16} height={26} rx={5} fill={warna} /><rect x={x + 4} y={y} width={8} height={9} rx={2} fill={PLUM} /></g>
);
const Jendela = ({ x, y, w, h, teralis = false }: { x: number; y: number; w: number; h: number; teralis?: boolean }) => (
  <g>
    <rect x={x} y={y} width={w} height={h} rx={6} fill={KAYU} />
    <rect x={x + 7} y={y + 7} width={w - 14} height={h - 14} rx={3} fill={LANGIT} />
    <path d={`M${x + w / 2} ${y + 7} V${y + h - 7}`} stroke={KAYU} strokeWidth={5} />
    {teralis && Array.from({ length: 6 }, (_, i) => <path key={i} d={`M${x + 14 + i * ((w - 28) / 5)} ${y + 7} V${y + h - 7}`} stroke={PLUM} strokeWidth={3} />)}
  </g>
);
const KotakP3K = ({ x, y, w = 70, h = 50 }: { x: number; y: number; w?: number; h?: number }) => (
  <g>
    <rect x={x + w / 2 - 12} y={y - 8} width={24} height={10} rx={4} fill="none" stroke={PLUM} strokeWidth={3} />
    <rect x={x} y={y} width={w} height={h} rx={8} fill="#fff" stroke="#E0418F" strokeWidth={3} />
    <rect x={x + w / 2 - 5} y={y + h / 2 - 14} width={10} height={28} rx={2} fill="#E0418F" />
    <rect x={x + w / 2 - 14} y={y + h / 2 - 5} width={28} height={10} rx={2} fill="#E0418F" />
  </g>
);
/** Garis putus-putus batas jangkauan tangan anak. */
const BatasJangkau = ({ y }: { y: number }) => <path d={`M24 ${y} H334`} stroke={PLUM} strokeWidth={2} strokeDasharray="6 6" opacity={0.35} />;

const TempatTetap = () => (
  <Ruang label="Rak rendah dengan keranjang berlabel gambar, tiap mainan di tempatnya">
    <Rak x={70} y={70} w={220} h={96} />
    <Keranjang x={90} y={84} /><circle cx={110} cy={80} r={9} fill={MADU} />
    <Keranjang x={160} y={84} warna={BIRU_TUA} /><Balok x={170} y={70} /><Balok x={184} y={74} s={12} warna={KUNING} />
    <Keranjang x={230} y={84} warna={HIJAU} /><Buku x={240} y={66} h={22} warna={UNGU} /><Buku x={251} y={68} h={20} warna={PINK} />
    {[110, 180, 250].map(x => <rect key={x} x={x - 9} y={136} width={18} height={14} rx={3} fill="#fff" stroke={PLUM} strokeWidth={1.5} />)}
    <circle cx={110} cy={143} r={4} fill={MADU} /><rect x={176} y={139} width={8} height={8} fill={PINK} /><rect x={247} y={139} width={6} height={8} fill={UNGU} />
  </Ruang>
);
const Secukupnya = () => (
  <Ruang label="Rak rendah yang lapang, hanya berisi tiga barang">
    <Rak x={60} y={78} w={240} h={88} />
    <Bola x={110} y={108} r={14} />
    <g><rect x={170} y={102} width={22} height={20} rx={4} fill={PINK} /><rect x={194} y={110} width={14} height={12} rx={3} fill={KUNING} /></g>
    <path d="M250 122 L256 100 H274 L280 122 Z" fill={KAYU_TUA} /><circle cx={265} cy={90} r={12} fill={HIJAU} />
    <path d="M90 148 H270" stroke={KAYU} strokeWidth={3} opacity={0.6} />
  </Ruang>
);
const Rotasi = () => (
  <Ruang label="Sebagian mainan di rak, sisanya di kotak simpan, ditukar bergantian">
    <Rak x={40} y={82} w={140} h={84} />
    <Bola x={78} y={110} r={12} /><Balok x={118} y={100} s={20} warna={BIRU} />
    <rect x={222} y={110} width={100} height={56} rx={8} fill={UNGU} /><rect x={216} y={100} width={112} height={14} rx={5} fill="#B3A0E6" />
    <Balok x={240} y={86} s={14} warna={PINK} /><Buku x={262} y={80} h={22} warna={KUNING} />
    <g fill="none" stroke={PLUM} strokeWidth={3} strokeLinecap="round">
      <path d="M168 60 Q200 36 232 60" /><path d="M226 52 L232 60 L222 62" />
      <path d="M232 74 Q200 96 168 74" /><path d="M174 82 L168 74 L178 72" />
    </g>
  </Ruang>
);
const LuarJangkauan = () => (
  <Ruang label="Lemari tinggi berkunci untuk obat dan cairan pembersih, mainan di rak bawah yang terjangkau anak">
    <rect x={190} y={20} width={120} height={150} rx={6} fill={KAYU} />
    <rect x={198} y={28} width={104} height={56} rx={4} fill={KAYU_TUA} />
    <Botol x={210} y={34} warna={BIRU} /><Botol x={232} y={34} warna={PINK} /><Botol x={254} y={38} warna={HIJAU} />
    <rect x={198} y={28} width={104} height={56} rx={4} fill={LANGIT} opacity={0.35} />
    <Gembok x={286} y={58} />
    <rect x={198} y={92} width={104} height={70} rx={4} fill="#F6E2CC" />
    <Bola x={222} y={148} r={11} /><Balok x={250} y={136} s={20} warna={BIRU} />
    <BatasJangkau y={96} />
    <Anak x={110} y={110} pose="berdiri" baju={KUNING} />
  </Ruang>
);
const KorekTerkunci = () => (
  <Ruang label="Kotak berkunci untuk korek dan pemantik di atas lemari tinggi">
    <rect x={130} y={84} width={150} height={86} rx={6} fill={KAYU} /><path d="M205 92 V162" stroke={KAYU_TUA} strokeWidth={3} />
    <circle cx={196} cy={128} r={3} fill={PLUM} /><circle cx={214} cy={128} r={3} fill={PLUM} />
    <rect x={160} y={44} width={90} height={40} rx={6} fill="#B9AFC0" /><rect x={160} y={44} width={90} height={12} rx={5} fill="#A39AB0" />
    <path d="M190 66 q-8 10 0 16 q8 -6 0 -16 Z" fill={MADU} /><path d="M190 72 q-3 5 0 8 q3 -3 0 -8 Z" fill={KUNING} />
    <Gembok x={228} y={64} />
    <BatasJangkau y={100} />
  </Ruang>
);
const Jangkar = () => (
  <Ruang label="Rak tinggi diikat ke dinding dengan braket, dan jendela berpengaman">
    <rect x={36} y={30} width={84} height={136} rx={5} fill={KAYU} />
    {[62, 96, 130].map(y => <rect key={y} x={41} y={y} width={74} height={5} fill={KAYU_TUA} />)}
    <Buku x={48} y={36} h={24} /><Buku x={59} y={38} h={22} warna={PINK} /><Balok x={86} y={72} s={18} warna={KUNING} />
    <path d="M78 30 V18 H100" stroke={PLUM} strokeWidth={4} fill="none" strokeLinecap="round" /><circle cx={100} cy={18} r={4} fill={PLUM} />
    <Jendela x={196} y={30} w={120} h={92} teralis />
  </Ruang>
);
const TandaiBoleh = () => (
  <Ruang label="Rak atas berisi kotak bertanda untuk orang dewasa, rak bawah berisi barang anak bertanda centang">
    <Rak x={70} y={30} w={220} h={136} tingkat={2} />
    <rect x={96} y={48} width={60} height={38} rx={6} fill="#B9AFC0" /><circle cx={126} cy={67} r={9} fill="#fff" /><path d="M120 67 H132" stroke={PLUM} strokeWidth={3} />
    <rect x={190} y={50} width={60} height={36} rx={6} fill="#B9AFC0" /><circle cx={220} cy={68} r={9} fill="#fff" /><path d="M214 68 H226" stroke={PLUM} strokeWidth={3} />
    <Keranjang x={92} y={124} w={56} h={30} warna={HIJAU} /><Keranjang x={196} y={124} w={56} h={30} warna={BIRU_TUA} />
    <Bola x={120} y={118} r={10} /><Balok x={214} y={108} warna={PINK} />
    {[120, 224].map(x => <g key={x}><circle cx={x} cy={150} r={9} fill="#fff" /><path d={`M${x - 4} ${150} l3 3 l5 -6`} stroke="#2C6E47" strokeWidth={2.5} fill="none" strokeLinecap="round" strokeLinejoin="round" /></g>)}
  </Ruang>
);
const SudutDekat = () => (
  <Ruang label="Meja kerja orang dewasa dengan meja dan kursi kecil anak di sebelahnya">
    <rect x={40} y={92} width={150} height={10} rx={3} fill={KAYU_TUA} /><rect x={50} y={102} width={8} height={56} fill={KAYU_TUA} /><rect x={172} y={102} width={8} height={56} fill={KAYU_TUA} />
    <rect x={84} y={60} width={56} height={34} rx={4} fill={PLUM} /><rect x={88} y={64} width={48} height={24} rx={2} fill={BIRU} /><rect x={104} y={94} width={16} height={4} fill={PLUM} />
    <path d="M154 92 L158 76 H174 L178 92 Z" fill={KAYU} /><circle cx={166} cy={68} r={10} fill={HIJAU} />
    <rect x={220} y={118} width={80} height={8} rx={3} fill={MADU} /><rect x={226} y={126} width={6} height={32} fill="#E39A3C" /><rect x={288} y={126} width={6} height={32} fill="#E39A3C" />
    <rect x={250} y={106} width={26} height={12} rx={2} fill="#fff" stroke={PLUM} strokeWidth={1.5} /><path d="M263 106 V118" stroke={PLUM} strokeWidth={1.5} />
    <rect x={306} y={130} width={30} height={7} rx={3} fill={PINK} /><rect x={310} y={137} width={5} height={21} fill="#E895BB" /><rect x={327} y={137} width={5} height={21} fill="#E895BB" />
  </Ruang>
);
const Budaya = () => (
  <Ruang label="Kain bermotif kawung berbingkai, foto keluarga, dan tikar anyaman di ruang keluarga">
    <rect x={40} y={28} width={130} height={88} rx={6} fill={KAYU_TUA} /><rect x={48} y={36} width={114} height={72} rx={3} fill="#F3DCA8" />
    {[0, 1, 2].map(r => [0, 1, 2, 3].map(c => {
      const cx = 64 + c * 28, cy = 52 + r * 22;
      return <g key={`${r}${c}`} fill={KAYU_TUA} opacity={0.8}><ellipse cx={cx} cy={cy - 5} rx={4} ry={6} /><ellipse cx={cx} cy={cy + 5} rx={4} ry={6} /><ellipse cx={cx - 5} cy={cy} rx={6} ry={4} /><ellipse cx={cx + 5} cy={cy} rx={6} ry={4} /></g>;
    }))}
    <rect x={204} y={40} width={50} height={40} rx={4} fill="#fff" stroke={KAYU} strokeWidth={4} />
    <circle cx={222} cy={56} r={6} fill={KULIT} /><circle cx={238} cy={58} r={5} fill={KULIT} /><path d="M212 76 Q222 64 232 76 Q238 68 246 76 Z" fill={PINK} />
    <rect x={266} y={50} width={44} height={56} rx={4} fill="#fff" stroke={KAYU} strokeWidth={4} /><path d="M274 96 L286 76 L294 88 L298 82 L304 96 Z" fill={HIJAU} /><circle cx={296} cy={64} r={5} fill={KUNING} />
    <ellipse cx={200} cy={176} rx={120} ry={14} fill={MADU} />
    {[-90, -60, -30, 0, 30, 60, 90].map(d => <path key={d} d={`M${200 + d} 164 V188`} stroke="#E39A3C" strokeWidth={3} />)}
  </Ruang>
);
const Tekstur = () => (
  <Ruang label="Keranjang berisi benda beragam tekstur: balok kayu, bola rajut, kerang, dan potongan kain">
    <path d="M100 110 H260 L248 168 H112 Z" fill={KAYU} />
    {[122, 142, 162].map(y => <path key={y} d={`M${100 + (y - 110) / 5} ${y} H${260 - (y - 110) / 5}`} stroke={KAYU_TUA} strokeWidth={2} />)}
    <rect x={118} y={78} width={34} height={34} rx={4} fill={KAYU_TUA} />
    <circle cx={182} cy={92} r={20} fill={PINK} />
    {[-12, -4, 4, 12].map(d => <path key={d} d={`M${182 + d} 74 Q${182 + d * 1.6} 92 ${182 + d} 110`} stroke="#E895BB" strokeWidth={2} fill="none" />)}
    <path d="M214 108 Q222 78 246 86 Q252 100 238 110 Z" fill="#F7E4D2" /><path d="M222 104 L232 88 M228 106 L240 92" stroke={KAYU} strokeWidth={2} />
    <path d="M58 168 L72 128 L92 168 Z" fill={UNGU} /><rect x={272} y={132} width={52} height={36} rx={4} fill={BIRU} />
    {[282, 294, 306, 318].map(x => <path key={x} d={`M${x} 132 V168`} stroke="#fff" strokeWidth={3} opacity={0.6} />)}
  </Ruang>
);
const Ventilasi = () => (
  <Ruang label="Jendela terbuka dengan tirai tertiup angin, cahaya matahari masuk, dan tanaman di dekatnya">
    <path d="M110 24 L40 158 H180 Z" fill={KUNING} opacity={0.45} />
    <Jendela x={90} y={24} w={140} h={100} />
    <circle cx={200} cy={52} r={12} fill={KUNING} />
    <path d="M82 18 Q70 60 90 100 Q72 110 64 124 L82 124 Q96 70 96 18 Z" fill={PINK} />
    <path d="M238 18 Q262 56 250 96 Q270 110 280 124 L262 124 Q232 70 224 18 Z" fill={PINK} />
    <rect x={76} y={14} width={168} height={6} rx={3} fill={PLUM} />
    <g stroke={BIRU_TUA} strokeWidth={3} strokeLinecap="round" fill="none"><path d="M270 60 q12 -6 24 0" /><path d="M276 76 q12 -6 24 0" /></g>
    <path d="M286 158 L292 128 H318 L324 158 Z" fill={KAYU_TUA} /><circle cx={305} cy={116} r={16} fill={HIJAU} /><circle cx={292} cy={124} r={10} fill={HIJAU_TUA} />
  </Ruang>
);
const P3K = () => (
  <Ruang label="Kotak P3K di rak tinggi dan kertas nomor darurat tertempel di dinding di sebelahnya">
    <rect x={60} y={98} width={150} height={10} rx={3} fill={KAYU} /><path d="M80 108 V122 M190 108 V122" stroke={KAYU_TUA} strokeWidth={4} />
    <KotakP3K x={100} y={46} />
    <rect x={240} y={34} width={76} height={92} rx={4} fill="#fff" stroke="#C9D8EE" strokeWidth={2} />
    <rect x={266} y={28} width={24} height={9} rx={2} fill={KUNING} />
    {[52, 70, 88, 106].map(y => <g key={y}><circle cx={254} cy={y} r={4} fill={y === 52 ? '#E0418F' : BIRU_TUA} /><path d={`M264 ${y} H304`} stroke={PLUM} strokeWidth={3} strokeLinecap="round" opacity={0.6} /></g>)}
    <BatasJangkau y={130} />
  </Ruang>
);
const LabelGambar = () => (
  <Ruang label="Laci dan kotak dengan label berisi gambar dan kata">
    <rect x={70} y={40} width={220} height={124} rx={6} fill={KAYU} />
    {[0, 1, 2].map(i => (
      <g key={i}>
        <rect x={80} y={50 + i * 38} width={200} height={32} rx={4} fill="#F6E2CC" />
        <rect x={150} y={58 + i * 38} width={60} height={16} rx={3} fill="#fff" stroke={PLUM} strokeWidth={1.5} />
        <path d={`M176 ${66 + i * 38} H204`} stroke={PLUM} strokeWidth={2} opacity={0.5} />
        <circle cx={226} cy={66 + i * 38} r={3} fill={KAYU_TUA} />
      </g>
    ))}
    <path d="M155 61 h10 v6 l-3 5 h-5 l1 -5 Z" fill={PINK} />
    <path d="M154 98 l4 -3 h4 l4 3 l-2 3 h-1 v7 h-8 v-7 h-1 Z" fill={BIRU} />
    <circle cx={160} cy={142} r={6} fill={MADU} />
  </Ruang>
);

// Daftar keamanan Phase 27 (di bawah 3 thn) — dikenali lewat judul karena id-nya x0, x1, …
const TidurAman = () => (
  <Ruang latar="#E9E4FA" label="Bayi tidur telentang di boks dengan kasur rata, tanpa bantal dan boneka">
    <circle cx={300} cy={44} r={16} fill={KUNING} /><circle cx={308} cy={38} r={14} fill="#E9E4FA" />
    <rect x={70} y={70} width={220} height={8} rx={4} fill={KAYU} />
    <rect x={70} y={126} width={220} height={10} rx={4} fill={KAYU} />
    {Array.from({ length: 12 }, (_, i) => <rect key={i} x={76 + i * 18.5} y={78} width={4} height={48} fill={KAYU} />)}
    <rect x={64} y={60} width={10} height={98} rx={4} fill={KAYU_TUA} /><rect x={286} y={60} width={10} height={98} rx={4} fill={KAYU_TUA} />
    <rect x={80} y={112} width={200} height={14} rx={4} fill="#fff" />
    <ellipse cx={170} cy={108} rx={36} ry={9} fill={BIRU} />
    <circle cx={128} cy={104} r={11} fill={KULIT} /><path d="M120 104 h6 M131 104 h6" stroke={PLUM} strokeWidth={1.5} strokeLinecap="round" />
  </Ruang>
);
const AirMatang = () => (
  <Ruang label="Ceret berisi air mendidih dan botol susu bayi di sebelahnya">
    <rect x={40} y={128} width={280} height={10} rx={3} fill={KAYU} />
    <path d="M92 128 Q86 82 128 78 Q170 82 164 128 Z" fill={BIRU_TUA} /><path d="M162 104 L190 86" stroke={BIRU_TUA} strokeWidth={8} strokeLinecap="round" />
    <path d="M104 80 Q128 54 152 80" stroke={PLUM} strokeWidth={4} fill="none" />
    <g stroke="#fff" strokeWidth={4} strokeLinecap="round" fill="none" opacity={0.9}><path d="M194 72 q-6 -8 0 -16 q6 -8 0 -16" /><path d="M208 76 q-6 -8 0 -16" /></g>
    <rect x={236} y={78} width={34} height={50} rx={10} fill="#fff" stroke={BIRU} strokeWidth={3} />
    <rect x={236} y={98} width={34} height={30} rx={8} fill="#F7F3EC" />
    <rect x={240} y={68} width={26} height={12} rx={3} fill={PINK} /><path d="M246 68 Q253 50 260 68 Z" fill={MADU} />
  </Ruang>
);
const BebasAsap = () => (
  <Ruang label="Pintu rumah dengan tanda dilarang merokok">
    <rect x={130} y={26} width={100} height={132} rx={6} fill={KAYU_TUA} /><rect x={140} y={36} width={80} height={122} rx={4} fill={KAYU} />
    <circle cx={210} cy={100} r={4} fill={PLUM} />
    <circle cx={180} cy={72} r={24} fill="#fff" stroke="#E0418F" strokeWidth={5} />
    <rect x={164} y={69} width={28} height={7} rx={2} fill="#B9AFC0" /><rect x={190} y={69} width={6} height={7} fill={MADU} />
    <path d="M163 89 L197 55" stroke="#E0418F" strokeWidth={5} strokeLinecap="round" />
    <path d="M60 158 L66 130 H90 L96 158 Z" fill={KAYU_TUA} /><circle cx={78} cy={118} r={14} fill={HIJAU} />
    <path d="M264 158 L270 130 H294 L300 158 Z" fill={KAYU_TUA} /><circle cx={282} cy={118} r={14} fill={HIJAU_TUA} />
  </Ruang>
);
const JangkarTv = () => (
  <Ruang label="TV dan lemari rendah diikat ke dinding dengan tali pengaman">
    <rect x={90} y={40} width={150} height={88} rx={6} fill={PLUM} /><rect x={96} y={46} width={138} height={76} rx={3} fill={BIRU} />
    <path d="M110 40 V22 H130" stroke={MADU} strokeWidth={4} fill="none" strokeLinecap="round" /><path d="M220 40 V22 H200" stroke={MADU} strokeWidth={4} fill="none" strokeLinecap="round" />
    <circle cx={130} cy={22} r={4} fill={MADU} /><circle cx={200} cy={22} r={4} fill={MADU} />
    <rect x={70} y={128} width={190} height={30} rx={4} fill={KAYU} /><path d="M165 132 V154" stroke={KAYU_TUA} strokeWidth={3} />
    <rect x={280} y={50} width={44} height={108} rx={4} fill={KAYU} /><path d="M302 50 V36 H324" stroke={MADU} strokeWidth={4} fill="none" strokeLinecap="round" /><circle cx={324} cy={36} r={4} fill={MADU} />
  </Ruang>
);
const GerbangTangga = () => (
  <Ruang label="Gerbang pengaman di bawah tangga">
    <path d="M150 158 V134 H190 V110 H230 V86 H270 V62 H310 V38 H358 V158 Z" fill={KAYU} />
    <path d="M150 134 H190 M190 110 H230 M230 86 H270 M270 62 H310 M310 38 H358" stroke={KAYU_TUA} strokeWidth={4} />
    <rect x={64} y={84} width={84} height={6} rx={3} fill="#fff" stroke={PLUM} strokeWidth={2} />
    <rect x={64} y={152} width={84} height={6} rx={3} fill="#fff" stroke={PLUM} strokeWidth={2} />
    {Array.from({ length: 8 }, (_, i) => <rect key={i} x={68 + i * 10.5} y={90} width={4} height={62} fill="#fff" stroke={PLUM} strokeWidth={1} />)}
    <rect x={58} y={80} width={8} height={78} rx={3} fill={PLUM} /><rect x={146} y={80} width={8} height={78} rx={3} fill={PLUM} />
  </Ruang>
);
const EmberKosong = () => (
  <Ruang lantai="#CFE1EE" label="Ember tertelungkup dan bak mandi kosong di kamar mandi">
    {[40, 80, 120].map(y => <path key={y} d={`M0 ${y} H358`} stroke="#fff" strokeWidth={2} opacity={0.6} />)}
    <path d="M66 158 L84 108 H146 L164 158 Z" fill={BIRU} />
    <rect x={80} y={102} width={70} height={10} rx={4} fill={BIRU_TUA} />
    <path d="M70 146 H160" stroke="#fff" strokeWidth={3} opacity={0.6} />
    <rect x={200} y={84} width={120} height={74} rx={8} fill="#fff" stroke={BIRU_TUA} strokeWidth={3} />
    <rect x={208} y={92} width={104} height={58} rx={5} fill="#EEF4FB" />
    <path d="M296 84 V70 H310" stroke={PLUM} strokeWidth={4} fill="none" strokeLinecap="round" />
    <g fill="none" stroke="#2C6E47" strokeWidth={4} strokeLinecap="round" strokeLinejoin="round"><path d="M248 120 l8 8 l16 -18" /></g>
  </Ruang>
);
const KursiMpasi = () => (
  <Ruang label="Kursi makan bayi dengan mangkuk dan sendok kecil di nampannya">
    <rect x={130} y={40} width={80} height={70} rx={16} fill={MADU} />
    <rect x={112} y={96} width={116} height={14} rx={6} fill="#fff" stroke={PLUM} strokeWidth={2} />
    <path d="M140 110 L124 158 M200 110 L216 158 M150 110 L146 158 M190 110 L194 158" stroke="#E39A3C" strokeWidth={6} strokeLinecap="round" />
    <path d="M148 96 Q160 112 172 96 Z" fill={PINK} transform="translate(-4 -6)" />
    <ellipse cx={160} cy={90} rx={14} ry={4} fill="#fff" stroke={PINK} strokeWidth={2} />
    <path d="M188 86 L206 76" stroke={BIRU_TUA} strokeWidth={4} strokeLinecap="round" /><ellipse cx={186} cy={88} rx={5} ry={3} fill={BIRU_TUA} />
  </Ruang>
);
const P3KOralit = () => (
  <Ruang label="Kotak P3K terbuka berisi sachet oralit dan zinc">
    <rect x={60} y={128} width={240} height={10} rx={3} fill={KAYU} />
    <rect x={110} y={80} width={140} height={48} rx={8} fill="#fff" stroke="#E0418F" strokeWidth={3} />
    <path d="M110 80 L130 44 H270 L250 80" fill="#FDE9F2" stroke="#E0418F" strokeWidth={3} strokeLinejoin="round" />
    <rect x={190} y={52} width={8} height={20} rx={2} fill="#E0418F" /><rect x={184} y={58} width={20} height={8} rx={2} fill="#E0418F" />
    <rect x={124} y={88} width={30} height={34} rx={3} fill={BIRU} /><path d="M124 96 H154" stroke="#fff" strokeWidth={2} />
    <rect x={160} y={88} width={30} height={34} rx={3} fill={BIRU} /><path d="M160 96 H190" stroke="#fff" strokeWidth={2} />
    <rect x={200} y={94} width={36} height={28} rx={6} fill={KUNING} /><circle cx={218} cy={108} r={5} fill="#fff" />
  </Ruang>
);
const AntiJentik = () => (
  <Ruang label="Tempayan air tertutup rapat dan tanda nyamuk dicoret">
    <path d="M110 158 Q90 110 120 82 H220 Q250 110 230 158 Z" fill={KAYU_TUA} />
    <rect x={112} y={70} width={116} height={16} rx={6} fill={KAYU} />
    <path d="M122 110 H218" stroke={KAYU} strokeWidth={3} opacity={0.7} />
    <circle cx={290} cy={70} r={24} fill="#fff" stroke="#E0418F" strokeWidth={4} />
    <ellipse cx={290} cy={72} rx={8} ry={4} fill={PLUM} /><path d="M284 68 l-6 -8 M296 68 l6 -8 M284 76 l-6 6 M296 76 l6 6" stroke={PLUM} strokeWidth={1.5} />
    <path d="M273 87 L307 53" stroke="#E0418F" strokeWidth={4} strokeLinecap="round" />
  </Ruang>
);
const JendelaKursi = () => (
  <Ruang label="Jendela berteralis, kursi diletakkan jauh dari jendela">
    <Jendela x={40} y={30} w={130} h={96} teralis />
    <g transform="translate(250 108)"><rect x={0} y={20} width={46} height={8} rx={3} fill={MADU} /><rect x={36} y={-4} width={8} height={32} rx={3} fill={MADU} /><rect x={2} y={28} width={6} height={22} fill="#E39A3C" /><rect x={36} y={28} width={6} height={22} fill="#E39A3C" /></g>
    <g stroke={PLUM} strokeWidth={3} strokeLinecap="round" fill="none" opacity={0.6}><path d="M190 120 H236" /><path d="M228 112 L236 120 L228 128" /></g>
  </Ruang>
);

// ── Ruang depan & Ruang keluarga (Phase 50 Tahap 3) ────────────────────────
const Sepatu = ({ x, y, warna = PINK }: { x: number; y: number; warna?: string }) => (
  <g><path d={`M${x} ${y} V${y - 10} H${x + 10} Q${x + 12} ${y - 4} ${x + 24} ${y - 3} Q${x + 28} ${y - 2} ${x + 28} ${y} Z`} fill={warna} /><rect x={x} y={y - 2} width={28} height={3} rx={1.5} fill={PLUM} /></g>
);
const SepasangSepatu = ({ x, y, warna }: { x: number; y: number; warna?: string }) => (<g><Sepatu x={x} y={y} warna={warna} /><Sepatu x={x + 30} y={y} warna={warna} /></g>);
const Pintu = ({ x = 250, y = 24 }: { x?: number; y?: number }) => (
  <g><rect x={x} y={y} width={80} height={134} rx={5} fill={KAYU_TUA} /><rect x={x + 8} y={y + 8} width={64} height={126} rx={3} fill={KAYU} /><circle cx={x + 62} cy={y + 76} r={4} fill={PLUM} /></g>
);
const Kait = ({ x, y }: { x: number; y: number }) => <g><rect x={x - 3} y={y - 4} width={6} height={10} rx={2} fill={PLUM} /><path d={`M${x} ${y + 4} q0 8 7 6`} stroke={PLUM} strokeWidth={3} fill="none" strokeLinecap="round" /></g>;
const Bantal = ({ x, y, w = 48, h = 22, warna = PINK }: { x: number; y: number; w?: number; h?: number; warna?: string }) => <rect x={x} y={y} width={w} height={h} rx={h / 2} fill={warna} />;
const Gambar = ({ x, y, w = 40, h = 32, isi = 0 }: { x: number; y: number; w?: number; h?: number; isi?: number }) => (
  <g>
    <rect x={x} y={y} width={w} height={h} rx={2} fill="#fff" stroke="#E7DCE3" strokeWidth={1.5} />
    {isi === 0 && <><circle cx={x + w * 0.7} cy={y + h * 0.3} r={5} fill={KUNING} /><path d={`M${x + 4} ${y + h - 4} L${x + w * 0.35} ${y + h * 0.45} L${x + w * 0.6} ${y + h - 4} Z`} fill={HIJAU} /></>}
    {isi === 1 && <><circle cx={x + w / 2} cy={y + h / 2 - 2} r={8} fill={PINK} /><path d={`M${x + 6} ${y + h - 5} Q${x + w / 2} ${y + h - 14} ${x + w - 6} ${y + h - 5}`} stroke={BIRU_TUA} strokeWidth={2.5} fill="none" /></>}
    {isi === 2 && <><path d={`M${x + 6} ${y + h - 6} Q${x + 12} ${y + 6} ${x + 20} ${y + h - 8} T${x + w - 6} ${y + 8}`} stroke="#E0418F" strokeWidth={2.5} fill="none" /></>}
  </g>
);
const Karpet = ({ x, y, w, h = 18, warna = UNGU }: { x: number; y: number; w: number; h?: number; warna?: string }) => (
  <g><ellipse cx={x + w / 2} cy={y} rx={w / 2} ry={h / 2} fill={warna} /><ellipse cx={x + w / 2} cy={y} rx={w / 2 - 10} ry={h / 2 - 4} fill="none" stroke="#fff" strokeWidth={2} opacity={0.6} /></g>
);
const MejaKecil = ({ x, y, w = 90, warna = MADU }: { x: number; y: number; w?: number; warna?: string }) => (
  <g><rect x={x} y={y} width={w} height={8} rx={3} fill={warna} /><rect x={x + 6} y={y + 8} width={6} height={158 - y - 8} fill="#E39A3C" /><rect x={x + w - 12} y={y + 8} width={6} height={158 - y - 8} fill="#E39A3C" /></g>
);
const KursiKecil = ({ x, y, warna = PINK }: { x: number; y: number; warna?: string }) => (
  <g><rect x={x} y={y} width={30} height={7} rx={3} fill={warna} /><rect x={x + 22} y={y - 24} width={7} height={28} rx={3} fill={warna} /><rect x={x + 3} y={y + 7} width={5} height={158 - y - 7} fill="#E895BB" /><rect x={x + 22} y={y + 7} width={5} height={158 - y - 7} fill="#E895BB" /></g>
);
const BukuDepan = ({ x, y, warna = BIRU, w = 26, h = 32 }: { x: number; y: number; warna?: string; w?: number; h?: number }) => (
  <g><rect x={x} y={y} width={w} height={h} rx={3} fill={warna} /><circle cx={x + w / 2} cy={y + h / 2 - 2} r={6} fill="#fff" opacity={0.75} /></g>
);
const Nada = ({ x, y }: { x: number; y: number }) => (
  <g fill={PLUM}><ellipse cx={x} cy={y} rx={5} ry={4} /><rect x={x + 3} y={y - 20} width={2.5} height={20} /><path d={`M${x + 5} ${y - 20} q8 4 6 12`} stroke={PLUM} strokeWidth={2.5} fill="none" /></g>
);

const DudukSepatu = () => (
  <Ruang label="Bangku rendah di dekat pintu untuk duduk saat memakai sepatu, sepasang sepatu di lantai">
    <Pintu />
    <rect x={70} y={116} width={120} height={12} rx={4} fill={KAYU} /><rect x={78} y={128} width={8} height={30} fill={KAYU_TUA} /><rect x={174} y={128} width={8} height={30} fill={KAYU_TUA} />
    <Bantal x={96} y={102} w={50} h={14} warna={BIRU} />
    <SepasangSepatu x={100} y={168} warna={MADU} />
  </Ruang>
);
const RakSepatu = () => (
  <Ruang label="Rak sepatu dua tingkat yang rendah, sepatu anak tersusun berpasangan">
    <Pintu />
    <Rak x={50} y={92} w={170} h={66} />
    <SepasangSepatu x={66} y={120} warna={PINK} /><SepasangSepatu x={140} y={120} warna={BIRU} />
    <SepasangSepatu x={66} y={152} warna={MADU} /><SepasangSepatu x={140} y={152} warna={HIJAU} />
  </Ruang>
);
const GantunganRendah = () => (
  <Ruang label="Kait rendah di dinding untuk tas dan jaket anak">
    <Pintu />
    <rect x={40} y={70} width={170} height={10} rx={4} fill={KAYU} />
    <Kait x={70} y={80} /><Kait x={130} y={80} /><Kait x={190} y={80} />
    <rect x={58} y={92} width={34} height={42} rx={10} fill={MADU} /><path d="M66 92 Q75 80 84 92" stroke={PLUM} strokeWidth={3} fill="none" /><rect x={64} y={110} width={22} height={12} rx={4} fill="#E39A3C" />
    <path d="M118 90 H146 L156 140 H108 Z" fill={BIRU} /><path d="M132 90 V140" stroke="#fff" strokeWidth={2} opacity={0.6} />
    <Anak x={180} y={108} baju={PINK} />
  </Ruang>
);
const Payung = () => (
  <Ruang label="Keranjang tinggi berisi dua payung di dekat pintu">
    <Pintu />
    <path d="M118 66 Q120 44 142 46" stroke={PLUM} strokeWidth={4} fill="none" strokeLinecap="round" />
    <path d="M150 74 Q152 54 172 56" stroke={PLUM} strokeWidth={4} fill="none" strokeLinecap="round" />
    <path d="M134 60 L120 130 L148 130 Z" fill={PINK} /><path d="M166 66 L152 130 L180 130 Z" fill={BIRU_TUA} />
    <path d="M110 112 H196 L188 160 H118 Z" fill={KAYU_TUA} />
    {[124, 136, 148].map(y => <path key={y} d={`M${110 + (y - 112) / 6} ${y} H${196 - (y - 112) / 6}`} stroke={KAYU} strokeWidth={2} />)}
  </Ruang>
);
const CerminAnak = () => (
  <Ruang label="Cermin dipasang setinggi anak, anak berdiri di depannya">
    <ellipse cx={210} cy={112} rx={42} ry={50} fill={KAYU} /><ellipse cx={210} cy={112} rx={34} ry={42} fill="#E6F0FA" />
    <path d="M190 92 L200 82 M196 106 L214 88" stroke="#fff" strokeWidth={4} strokeLinecap="round" opacity={0.9} />
    <g opacity={0.35}><circle cx={214} cy={110} r={9} fill={KULIT} /><rect x={205} y={120} width={18} height={26} rx={7} fill={PINK} /></g>
    <Anak x={130} y={96} baju={PINK} />
  </Ruang>
);
const TisuTabir = () => (
  <Ruang label="Rak rendah dekat pintu berisi kotak tisu dan tabir surya">
    <Pintu />
    <rect x={60} y={110} width={150} height={10} rx={3} fill={KAYU} /><path d="M80 120 V134 M190 120 V134" stroke={KAYU_TUA} strokeWidth={4} />
    <rect x={76} y={84} width={56} height={26} rx={5} fill={BIRU} /><path d="M96 84 Q104 66 112 84" fill="#fff" stroke="#DCE6F2" strokeWidth={1.5} />
    <rect x={150} y={72} width={18} height={38} rx={6} fill={KUNING} /><rect x={154} y={64} width={10} height={10} rx={2} fill={MADU} />
    <rect x={174} y={86} width={22} height={24} rx={4} fill={MADU} /><circle cx={185} cy={98} r={5} fill={KUNING} />
  </Ruang>
);
const TanamanDepan = () => (
  <Ruang label="Dua pot tanaman di dekat pintu dan penyiram kecil untuk anak">
    <Pintu />
    <path d="M70 158 L78 116 H114 L122 158 Z" fill={KAYU_TUA} /><circle cx={96} cy={100} r={20} fill={HIJAU} /><circle cx={80} cy={112} r={12} fill={HIJAU_TUA} /><circle cx={112} cy={112} r={12} fill={HIJAU} />
    <path d="M150 158 L156 130 H184 L190 158 Z" fill={KAYU_TUA} /><Tunas x={162} y={130} /><Tunas x={178} y={130} />
    <g transform="translate(196 132) scale(0.6)"><Penyiram x={0} y={0} /></g>
  </Ruang>
);
const TempatBurung = () => (
  <Ruang label="Dari jendela terlihat tempat makan burung tergantung di dahan, seekor burung hinggap">
    <Jendela x={60} y={24} w={240} h={120} />
    <path d="M67 60 Q180 46 293 56" stroke={KAYU_TUA} strokeWidth={6} fill="none" />
    <ellipse cx={120} cy={56} rx={14} ry={7} fill={HIJAU} /><ellipse cx={250} cy={52} rx={12} ry={6} fill={HIJAU_TUA} />
    <path d="M180 54 V70" stroke={PLUM} strokeWidth={2} />
    <path d="M160 74 L180 64 L200 74 Z" fill={PINK} /><rect x={164} y={74} width={32} height={22} rx={3} fill={KAYU} /><rect x={160} y={96} width={40} height={5} rx={2} fill={KAYU_TUA} />
    <g transform="translate(214 92)"><ellipse cx={0} cy={0} rx={12} ry={8} fill={BIRU_TUA} /><circle cx={9} cy={-6} r={6} fill={BIRU_TUA} /><path d="M14 -6 l6 2 l-6 2" fill={MADU} /><circle cx={10} cy={-7} r={1.5} fill="#fff" /><path d="M-10 0 l-8 -4" stroke={BIRU_TUA} strokeWidth={4} strokeLinecap="round" /></g>
    <rect x={70} y={144} width={220} height={8} rx={3} fill={KAYU_TUA} />
  </Ruang>
);

const SudutBelajar = () => (
  <Ruang label="Sudut main dan belajar: rak rendah berlabel, meja dan kursi kecil, karpet">
    <Karpet x={60} y={164} w={240} />
    <Rak x={30} y={82} w={140} h={76} />
    <Keranjang x={44} y={98} w={36} h={20} warna={HIJAU} /><Keranjang x={92} y={98} w={36} h={20} warna={BIRU_TUA} />
    <Bola x={150} y={104} r={9} /><Balok x={50} y={134} warna={PINK} /><Buku x={100} y={128} h={24} warna={UNGU} /><Buku x={111} y={130} h={22} warna={KUNING} />
    <MejaKecil x={200} y={118} w={86} /><KursiKecil x={296} y={128} />
    <rect x={226} y={106} width={30} height={12} rx={2} fill="#fff" stroke={PLUM} strokeWidth={1.5} />
  </Ruang>
);
const LantaiMain = () => (
  <Ruang label="Area lantai lapang dengan karpet tempat anak menyusun balok">
    <Karpet x={50} y={166} w={260} h={26} warna={BIRU} />
    <Balok x={140} y={142} s={20} warna={PINK} /><Balok x={162} y={142} s={20} warna={KUNING} /><Balok x={151} y={122} s={20} warna={HIJAU} /><Balok x={151} y={102} s={20} warna={UNGU} />
    <Balok x={210} y={150} s={14} warna={MADU} /><Bola x={98} y={152} r={10} />
  </Ruang>
);
const Membaca = () => (
  <Ruang label="Rak buku rendah dengan sampul menghadap depan dan bantal duduk untuk membaca bersama">
    <rect x={40} y={70} width={160} height={8} rx={3} fill={KAYU} /><rect x={40} y={116} width={160} height={8} rx={3} fill={KAYU} />
    <rect x={36} y={60} width={8} height={98} rx={3} fill={KAYU_TUA} /><rect x={196} y={60} width={8} height={98} rx={3} fill={KAYU_TUA} />
    <BukuDepan x={56} y={40} warna={PINK} /><BukuDepan x={96} y={42} warna={BIRU} w={24} h={30} /><BukuDepan x={140} y={40} warna={KUNING} />
    <BukuDepan x={60} y={86} warna={HIJAU} /><BukuDepan x={104} y={88} warna={UNGU} w={24} h={30} /><BukuDepan x={146} y={86} warna={MADU} />
    <Bantal x={226} y={136} w={92} h={30} warna={PINK} /><Bantal x={244} y={120} w={60} h={22} warna={UNGU} />
  </Ruang>
);
const MejaBersama = () => (
  <Ruang label="Meja rendah dengan puzel, dikelilingi bantal duduk untuk kegiatan bersama">
    <rect x={90} y={112} width={180} height={12} rx={5} fill={KAYU} /><rect x={104} y={124} width={8} height={30} fill={KAYU_TUA} /><rect x={248} y={124} width={8} height={30} fill={KAYU_TUA} />
    {[0, 1, 2, 3].map(i => <rect key={i} x={140 + (i % 2) * 22} y={92 + Math.floor(i / 2) * 10} width={20} height={9} rx={2} fill={[PINK, BIRU, KUNING, HIJAU][i]} />)}
    <rect x={212} y={98} width={30} height={14} rx={3} fill={MADU} />
    <Bantal x={36} y={144} w={60} h={20} warna={BIRU} /><Bantal x={264} y={144} w={60} h={20} warna={PINK} />
  </Ruang>
);
const PajangKarya = () => (
  <Ruang label="Tali di dinding dengan jepitan berisi gambar-gambar karya anak">
    <path d="M30 40 Q180 70 328 40" stroke={PLUM} strokeWidth={2.5} fill="none" />
    {[[56, 46, 0], [116, 56, 1], [180, 60, 2], [244, 56, 0], [300, 46, 1]].map(([x, y, i]) => (
      <g key={x}><rect x={x - 3} y={y - 6} width={6} height={10} rx={1.5} fill={MADU} /><Gambar x={x - 20} y={y + 2} isi={i} /></g>
    ))}
    <Rak x={110} y={118} w={140} h={40} tingkat={1} /><Balok x={130} y={102} warna={HIJAU} /><path d="M196 118 L202 98 H222 L228 118 Z" fill={UNGU} />
  </Ruang>
);
const Musik = () => (
  <Ruang label="Pemutar musik di rak rendah, kecrekan dan gendang kecil, nada mengalun">
    <rect x={60} y={118} width={160} height={10} rx={3} fill={KAYU} /><path d="M80 128 V158 M200 128 V158" stroke={KAYU_TUA} strokeWidth={5} />
    <rect x={88} y={80} width={70} height={38} rx={8} fill={PLUM} /><circle cx={108} cy={99} r={11} fill={BIRU} /><circle cx={138} cy={99} r={11} fill={BIRU} /><circle cx={108} cy={99} r={4} fill={PLUM} /><circle cx={138} cy={99} r={4} fill={PLUM} />
    <ellipse cx={268} cy={134} rx={30} ry={8} fill={PINK} /><rect x={238} y={134} width={60} height={24} fill={PINK} /><ellipse cx={268} cy={158} rx={30} ry={8} fill="#E895BB" />
    <path d="M244 140 L260 152 L276 140 L292 152" stroke="#fff" strokeWidth={2} fill="none" />
    <circle cx={196} cy={104} r={10} fill={MADU} /><rect x={194} y={110} width={4} height={10} fill={KAYU_TUA} />
    <Nada x={176} y={64} /><Nada x={210} y={48} /><Nada x={244} y={70} />
  </Ruang>
);
const LayarSamping = () => (
  <Ruang label="TV disimpan di lemari berpintu di sisi ruangan, bagian tengah untuk karpet, buku, dan tanaman">
    <rect x={250} y={70} width={84} height={88} rx={5} fill={KAYU} /><path d="M292 76 V152" stroke={KAYU_TUA} strokeWidth={3} />
    <circle cx={284} cy={114} r={3} fill={PLUM} /><circle cx={300} cy={114} r={3} fill={PLUM} />
    <Karpet x={60} y={166} w={170} />
    <Bantal x={70} y={140} w={56} h={20} warna={BIRU} /><BukuDepan x={140} y={130} warna={KUNING} w={24} h={28} />
    <path d="M190 158 L196 128 H222 L228 158 Z" fill={KAYU_TUA} /><circle cx={209} cy={116} r={16} fill={HIJAU} />
    <Jendela x={60} y={26} w={120} h={76} />
  </Ruang>
);
const Betah = () => (
  <Ruang label="Sofa dengan bantal-bantal dan selimut terlipat">
    <rect x={60} y={86} width={240} height={50} rx={14} fill={UNGU} /><rect x={48} y={110} width={264} height={36} rx={14} fill="#B3A0E6" />
    <rect x={60} y={146} width={10} height={12} fill={PLUM} /><rect x={290} y={146} width={10} height={12} fill={PLUM} />
    <Bantal x={80} y={90} w={44} h={30} warna={PINK} /><Bantal x={236} y={90} w={44} h={30} warna={KUNING} />
    <rect x={140} y={100} width={70} height={18} rx={6} fill={HIJAU} /><rect x={140} y={110} width={70} height={8} rx={4} fill={HIJAU_TUA} />
  </Ruang>
);
const HalangRintang = () => (
  <Ruang label="Ruang lowong dengan bantal, terowongan, dan papan rendah untuk bergerak">
    <path d="M60 158 V128 Q100 96 140 128 V158 Z" fill={BIRU} /><path d="M78 158 V134 Q100 114 122 134 V158 Z" fill={LANGIT} />
    <rect x={160} y={146} width={80} height={10} rx={4} fill={KAYU} />
    <Bantal x={252} y={140} w={64} h={18} warna={PINK} /><Bantal x={258} y={124} w={52} h={16} warna={KUNING} />
    <Anak x={200} y={80} pose="seimbang" baju={MADU} />
  </Ruang>
);
const RakSeni = () => (
  <Ruang label="Rak rendah berisi kertas, krayon, gunting kecil, dan lem yang bisa diambil sendiri">
    <Rak x={60} y={78} w={240} h={80} />
    <rect x={80} y={100} width={44} height={14} rx={2} fill="#fff" stroke="#E7DCE3" strokeWidth={1.5} /><rect x={82} y={94} width={44} height={8} rx={2} fill={PINK} />
    <rect x={146} y={90} width={30} height={24} rx={6} fill={BIRU} />{[150, 158, 166].map((x, i) => <rect key={x} x={x} y={80} width={5} height={14} rx={2} fill={[PINK, KUNING, HIJAU][i]} />)}
    <rect x={196} y={94} width={16} height={20} rx={4} fill={KUNING} /><rect x={200} y={88} width={8} height={7} rx={2} fill={PLUM} />
    <rect x={232} y={98} width={46} height={16} rx={4} fill={KAYU_TUA} />
    <Keranjang x={90} y={134} w={60} h={20} warna={HIJAU} /><Keranjang x={200} y={134} w={60} h={20} warna={UNGU} />
  </Ruang>
);
const PapanTulis = () => (
  <Ruang label="Papan tulis kecil berkaki dan nampan pasir untuk latihan menulis dengan jari">
    <path d="M90 40 L70 158 M170 40 L190 158" stroke={KAYU_TUA} strokeWidth={6} strokeLinecap="round" />
    <rect x={72} y={40} width={116} height={78} rx={4} fill={HIJAU_TUA} stroke={KAYU} strokeWidth={5} />
    <path d="M90 78 Q100 58 110 78 T130 78" stroke="#fff" strokeWidth={3} fill="none" strokeLinecap="round" /><path d="M140 64 V92 M140 64 Q160 64 140 78" stroke="#fff" strokeWidth={3} fill="none" strokeLinecap="round" />
    <rect x={80} y={118} width={100} height={6} rx={2} fill={KAYU} />
    <rect x={216} y={124} width={110} height={30} rx={8} fill={KAYU} /><rect x={224} y={128} width={94} height={22} rx={5} fill="#F3DCA8" />
    <path d="M240 142 Q256 130 268 142 T296 140" stroke={KAYU_TUA} strokeWidth={3} fill="none" strokeLinecap="round" />
  </Ruang>
);
const AlbumKarya = () => (
  <Ruang label="Map besar berisi gambar-gambar karya anak yang disimpan">
    <rect x={90} y={150} width={180} height={8} rx={3} fill={KAYU} />
    <Gambar x={118} y={58} w={64} h={52} isi={0} /><Gambar x={170} y={52} w={64} h={52} isi={2} />
    <path d="M96 150 L100 80 H180 L188 70 H262 L266 150 Z" fill={MADU} />
    <path d="M96 150 L104 96 H270 L266 150 Z" fill={KUNING} />
    <rect x={160} y={114} width={40} height={14} rx={3} fill="#fff" /><path d="M168 121 H192" stroke={PLUM} strokeWidth={2} opacity={0.5} />
  </Ruang>
);
const SatuWadah = () => (
  <Ruang label="Rak rendah dengan nampan dan keranjang, tiap mainan beserta semua bagiannya di satu wadah">
    <Rak x={50} y={80} w={260} h={78} tingkat={1} />
    <rect x={70} y={120} width={60} height={14} rx={4} fill={KAYU_TUA} />{[0, 1, 2].map(i => <circle key={i} cx={82 + i * 18} cy={114} r={7} fill={[PINK, BIRU, KUNING][i]} />)}
    <rect x={150} y={120} width={60} height={14} rx={4} fill={KAYU_TUA} /><rect x={162} y={96} width={6} height={24} fill={PLUM} />{[0, 1, 2].map(i => <ellipse key={i} cx={165} cy={116 - i * 7} rx={16 - i * 4} ry={3.5} fill={[HIJAU, MADU, PINK][i]} />)}
    <Keranjang x={230} y={108} w={62} h={26} warna={UNGU} />{[0, 1, 2].map(i => <rect key={i} x={238 + i * 16} y={100} width={12} height={12} rx={2} fill={[BIRU, PINK, HIJAU][i]} />)}
  </Ruang>
);
const SudutMenyiku = () => (
  <Ruang label="Dua rak rendah disusun menyiku membentuk sudut kecil berisi bantal dan buku">
    <path d="M70 150 L70 96 L160 112 L160 166 Z" fill={KAYU} /><path d="M78 146 L78 104 L152 118 L152 158 Z" fill="#F6E2CC" />
    <path d="M78 126 L152 140" stroke={KAYU} strokeWidth={5} />
    <rect x={160} y={96} width={140} height={66} rx={5} fill={KAYU} /><rect x={167} y={103} width={126} height={52} rx={3} fill="#F6E2CC" /><rect x={165} y={126} width={130} height={5} fill={KAYU} />
    <Buku x={176} y={106} h={20} warna={PINK} /><Buku x={187} y={108} h={18} warna={BIRU} /><Balok x={250} y={108} warna={KUNING} />
    <Bantal x={140} y={164} w={70} h={22} warna={PINK} /><BukuDepan x={98} y={110} warna={HIJAU} w={20} h={24} />
  </Ruang>
);
const BantalBola = () => (
  <Ruang label="Bantal dan kasur lipat disusun jadi jalur rendah, bola lembut di dekatnya">
    <rect x={40} y={142} width={90} height={16} rx={6} fill={BIRU} /><rect x={130} y={130} width={80} height={28} rx={8} fill={UNGU} /><rect x={210} y={142} width={70} height={16} rx={6} fill={BIRU} />
    <Bantal x={150} y={110} w={44} h={20} warna={PINK} />
    <circle cx={306} cy={142} r={16} fill={KUNING} /><path d="M292 136 Q306 150 320 136" stroke="#fff" strokeWidth={3} fill="none" />
  </Ruang>
);
const LantaiSebagian = () => (
  <Ruang label="Separuh lantai berkarpet untuk membaca, separuh beralas plastik untuk melukis">
    <Karpet x={30} y={166} w={150} warna={UNGU} />
    <Bantal x={70} y={146} w={56} h={18} warna={PINK} />
    <rect x={190} y={160} width={150} height={20} rx={4} fill="#E6F0FA" stroke={BIRU_TUA} strokeWidth={2} />
    <path d="M232 70 L214 160 M290 70 L308 160" stroke={KAYU_TUA} strokeWidth={5} strokeLinecap="round" />
    <rect x={216} y={62} width={90} height={70} rx={3} fill="#fff" stroke={KAYU} strokeWidth={4} />
    <circle cx={244} cy={92} r={12} fill={KUNING} /><path d="M226 120 Q260 96 296 120" stroke={HIJAU} strokeWidth={6} fill="none" strokeLinecap="round" />
    <circle cx={330} cy={150} r={5} fill="#E0418F" /><circle cx={204} cy={154} r={4} fill={BIRU_TUA} />
  </Ruang>
);
const TemuanAlam = () => (
  <Ruang label="Nampan di rak rendah berisi batu, kerang, daun, dan buah pinus, dengan kertas gambar di sebelahnya">
    <Rak x={50} y={96} w={260} h={62} tingkat={1} />
    <rect x={76} y={118} width={130} height={12} rx={5} fill={KAYU_TUA} />
    <ellipse cx={96} cy={112} rx={12} ry={8} fill="#B9AFC0" /><path d="M118 118 Q124 98 140 106 Q144 116 134 120 Z" fill="#F7E4D2" />
    <ellipse cx={164} cy={110} rx={14} ry={6} fill={HIJAU} transform="rotate(-20 164 110)" />
    <ellipse cx={192} cy={110} rx={8} ry={11} fill={KAYU_TUA} />{[-5, 0, 5].map(d => <path key={d} d={`M186 ${110 + d} H198`} stroke={KAYU} strokeWidth={1.5} />)}
    <Gambar x={226} y={92} w={58} h={38} isi={2} />
  </Ruang>
);

/** id butir → ilustrasi. Butir lain belum punya gambar (menyusul per ruangan). */
const ILUSTRASI: Record<string, React.FC> = {
  o1: Taman, o2: Teduh, o3: PerlindunganLuar, o4: Balkon, o5: Lapang, o6: KotakPasir,
  o7: Kebun, o8: Perkakas, o9: Seimbang, o10: AmatiAlam, o11: Pertukangan,
  m8: PanduanToilet,
  s1: TempatTetap, s2: Secukupnya, s3: Rotasi, s4: LuarJangkauan, s5: KorekTerkunci, s6: Jangkar,
  s7: TandaiBoleh, s8: SudutDekat, s9: Budaya, s10: Tekstur, s11: Ventilasi, s12: P3K, s13: LabelGambar,
  r1: DudukSepatu, r2: RakSepatu, r3: GantunganRendah, r4: Payung, r5: CerminAnak, r6: TisuTabir, r7: TanamanDepan, r8: TempatBurung,
  k1: SudutBelajar, k2: LantaiMain, k3: Membaca, k4: MejaBersama, k5: PajangKarya, k6: Musik, k7: LayarSamping, k8: Betah,
  k9: HalangRintang, k10: RakSeni, k11: PapanTulis, k12: AlbumKarya, k13: SatuWadah, k14: SudutMenyiku, k15: BantalBola,
  k16: LantaiSebagian, k17: TemuanAlam,
};

/** Daftar keamanan Phase 27 (tahap di bawah 3 thn, id x0…): dikenali lewat judulnya. */
const ILUSTRASI_JUDUL: Record<string, React.FC> = {
  'Pastikan tempat tidur bayi aman: telentang, kasur keras, area kosong': TidurAman,
  'Gunakan air matang untuk menyiapkan susu': AirMatang,
  'Jadikan rumah bebas asap rokok': BebasAsap,
  'Jangkar lemari, rak & TV ke dinding': JangkarTv,
  'Pasang gerbang di atas & bawah tangga': GerbangTangga,
  'Kosongkan ember/bak setelah dipakai': EmberKosong,
  'Siapkan kursi & area makan MPASI': KursiMpasi,
  'Sediakan oralit + zinc di kotak P3K': P3KOralit,
  'Pasang pengaman jendela; jauhkan kursi dari jendela': JendelaKursi,
  'Kunci obat & bahan kimia di tempat tinggi': LuarJangkauan,
  'Rak mainan rendah agar anak bisa ambil & beres sendiri': TempatTetap,
  'Perketat PSN 3M Plus (anti-jentik)': AntiJentik,
};

const pilih = (id: string, judul?: string): React.FC | undefined => ILUSTRASI[id] ?? (judul ? ILUSTRASI_JUDUL[judul] : undefined);

export function adaIlustrasi(id: string, judul?: string): boolean { return !!pilih(id, judul); }

export default function IlustrasiPersiapan({ id, judul }: { id: string; judul?: string }) {
  const G = pilih(id, judul);
  return G ? <G /> : null;
}
