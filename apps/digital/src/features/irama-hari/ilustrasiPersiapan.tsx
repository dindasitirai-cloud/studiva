// =============================================================
// Ilustrasi Persiapan rumah (Phase 50) — satu gambar datar per butir, tampil di atas
// layar penjelasan. Palet Langit Peony, garis Plum. Tanpa emoji, tanpa teks di gambar
// (kecuali angka urutan). Butir tanpa ilustrasi → tidak ada gambar (layar tetap utuh).
// Semua butir Persiapan rumah punya ilustrasi (ILUSTRASI per id, ILUSTRASI_JUDUL untuk daftar Phase 27).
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

// ── Dapur, Kamar tidur, Berpakaian, Kamar mandi, Lebih dari satu anak (Phase 50 Tahap 4) ──
const Dewasa = ({ x, y, baju = HIJAU }: { x: number; y: number; baju?: string }) => (
  <g transform={`translate(${x} ${y}) scale(1.45)`}><Anak x={0} y={0} baju={baju} /></g>
);
const Meja = ({ x, y, w }: { x: number; y: number; w: number }) => (
  <g><rect x={x} y={y} width={w} height={10} rx={3} fill={KAYU} /><rect x={x + 6} y={y + 10} width={7} height={148 - y} fill={KAYU_TUA} /><rect x={x + w - 13} y={y + 10} width={7} height={148 - y} fill={KAYU_TUA} /></g>
);
const Konter = ({ x = 150, w = 208 }: { x?: number; w?: number }) => (
  <g><rect x={x} y={96} width={w} height={62} fill={KAYU} /><rect x={x - 4} y={88} width={w + 4} height={10} rx={3} fill="#F3EDE6" stroke="#E2D6CA" strokeWidth={1.5} /><path d={`M${x + w / 2} 104 V152`} stroke={KAYU_TUA} strokeWidth={2.5} /></g>
);
const Piring = ({ x, y, r = 12, warna = '#fff' }: { x: number; y: number; r?: number; warna?: string }) => (
  <g><ellipse cx={x} cy={y} rx={r} ry={r * 0.35} fill={warna} stroke="#D8CCD6" strokeWidth={1.5} /></g>
);
const Gelas = ({ x, y, warna = BIRU }: { x: number; y: number; warna?: string }) => <path d={`M${x} ${y} h16 l-2 20 h-12 Z`} fill={warna} />;
const Sendok = ({ x, y }: { x: number; y: number }) => <g><ellipse cx={x} cy={y} rx={4} ry={6} fill="#B9AFC0" /><rect x={x - 1.5} y={y + 5} width={3} height={18} rx={1.5} fill="#B9AFC0" /></g>;
const KasurRendah = ({ x, y, w = 160, warna = BIRU }: { x: number; y: number; w?: number; warna?: string }) => (
  <g><rect x={x} y={y} width={w} height={22} rx={6} fill="#fff" stroke="#E2D6CA" strokeWidth={2} /><rect x={x + 40} y={y - 4} width={w - 40} height={16} rx={6} fill={warna} /><rect x={x + 6} y={y - 6} width={34} height={14} rx={6} fill="#fff" stroke="#E2D6CA" strokeWidth={1.5} /></g>
);
const Lampu = ({ x, y }: { x: number; y: number }) => (
  <g><path d={`M${x - 16} ${y} L${x - 10} ${y - 22} H${x + 10} L${x + 16} ${y} Z`} fill={KUNING} /><rect x={x - 2} y={y} width={4} height={20} fill={PLUM} /><rect x={x - 10} y={y + 20} width={20} height={5} rx={2} fill={PLUM} /></g>
);
const Baju = ({ x, y, warna = PINK }: { x: number; y: number; warna?: string }) => (
  <path d={`M${x - 14} ${y + 6} L${x - 6} ${y} H${x + 6} L${x + 14} ${y + 6} L${x + 10} ${y + 14} L${x + 8} ${y + 12} V${y + 34} H${x - 8} V${y + 12} L${x - 10} ${y + 14} Z`} fill={warna} />
);
const Celana = ({ x, y, warna = BIRU }: { x: number; y: number; warna?: string }) => (
  <path d={`M${x - 10} ${y} H${x + 10} L${x + 12} ${y + 30} H${x + 3} L${x} ${y + 12} L${x - 3} ${y + 30} H${x - 12} Z`} fill={warna} />
);
const Gantungan = ({ x, y, children }: { x: number; y: number; children: React.ReactNode }) => (
  <g><path d={`M${x} ${y} q0 -8 6 -8`} stroke={PLUM} strokeWidth={2} fill="none" /><path d={`M${x - 14} ${y + 6} L${x} ${y} L${x + 14} ${y + 6}`} stroke={PLUM} strokeWidth={2} fill="none" />{children}</g>
);
const Mandi: React.FC<{ label: string; children: React.ReactNode }> = ({ label, children }) => (
  <Ruang latar="#E6F0FA" lantai="#CFE1EE" label={label}>
    {[40, 80, 120].map(y => <path key={y} d={`M0 ${y} H358`} stroke="#fff" strokeWidth={2} opacity={0.6} />)}
    {[60, 120, 180, 240, 300].map(x => <path key={x} d={`M${x} 0 V158`} stroke="#fff" strokeWidth={2} opacity={0.6} />)}
    {children}
  </Ruang>
);
const Wastafel = ({ x, y = 96 }: { x: number; y?: number }) => (
  <g>
    <path d={`M${x} ${y} H${x + 90} Q${x + 86} ${y + 26} ${x + 45} ${y + 28} Q${x + 4} ${y + 26} ${x} ${y} Z`} fill="#fff" stroke="#C9D8EE" strokeWidth={2} />
    <rect x={x + 39} y={y + 28} width={12} height={158 - y - 28} fill="#fff" stroke="#C9D8EE" strokeWidth={2} />
    <path d={`M${x + 45} ${y} V${y - 14} H${x + 58}`} stroke="#B9AFC0" strokeWidth={5} fill="none" strokeLinecap="round" />
  </g>
);
const Bangku = ({ x, y, w = 60, warna = MADU }: { x: number; y: number; w?: number; warna?: string }) => (
  <g><rect x={x} y={y} width={w} height={12} rx={4} fill={warna} /><rect x={x + 6} y={y + 12} width={8} height={158 - y - 12} rx={2} fill="#E39A3C" /><rect x={x + w - 14} y={y + 12} width={8} height={158 - y - 12} rx={2} fill="#E39A3C" /></g>
);
const Handuk = ({ x, y, warna = PINK }: { x: number; y: number; warna?: string }) => (
  <g><path d={`M${x - 14} ${y} H${x + 14} V${y + 34} H${x - 14} Z`} fill={warna} /><path d={`M${x - 14} ${y + 26} H${x + 14}`} stroke="#fff" strokeWidth={2.5} opacity={0.7} /></g>
);
const SikatGigi = ({ x, y, warna = PINK }: { x: number; y: number; warna?: string }) => (
  <g><rect x={x - 2} y={y} width={4} height={30} rx={2} fill={warna} /><rect x={x - 3} y={y - 8} width={6} height={9} rx={2} fill="#fff" stroke={warna} strokeWidth={1.5} /></g>
);

// Dapur
const AreaKerjaDapur = () => (
  <Ruang label="Anak berdiri di bangku pijakan berpagar di depan konter dapur, mencuci sayur">
    <Konter />
    <rect x={186} y={78} width={40} height={10} rx={4} fill={HIJAU} /><circle cx={196} cy={74} r={6} fill={HIJAU_TUA} /><circle cx={212} cy={74} r={6} fill={RUMPUT} />
    <rect x={92} y={118} width={56} height={40} fill="none" stroke={MADU} strokeWidth={5} /><rect x={92} y={118} width={56} height={8} fill={MADU} />
    <path d="M92 80 V158 M148 80 V158" stroke={MADU} strokeWidth={5} />
    <Anak x={120} y={60} baju={PINK} />
  </Ruang>
);
const AlatDapurAnak = () => (
  <Ruang label="Talenan kecil, pisau bergerigi anak, pengocok kecil, dan mangkuk di meja">
    <Meja x={50} y={118} w={260} />
    <rect x={70} y={104} width={80} height={14} rx={5} fill={KAYU_TUA} /><ellipse cx={92} cy={102} rx={10} ry={5} fill={MADU} /><ellipse cx={116} cy={102} rx={8} ry={4} fill={MADU} />
    <path d="M160 112 L196 98" stroke="#B9AFC0" strokeWidth={6} strokeLinecap="round" /><path d="M160 112 L176 106" stroke={PINK} strokeWidth={8} strokeLinecap="round" />
    <path d="M214 118 L222 90" stroke={PLUM} strokeWidth={3} /><ellipse cx={224} cy={82} rx={8} ry={12} fill="none" stroke="#B9AFC0" strokeWidth={2.5} />
    <path d="M244 96 H300 Q296 118 272 118 Q248 118 244 96 Z" fill={BIRU} />
  </Ruang>
);
const KomporDiawasi = () => (
  <Ruang label="Orang dewasa mendampingi anak di dekat kompor dengan panci">
    <Konter x={150} w={208} />
    <rect x={200} y={80} width={70} height={8} rx={2} fill={PLUM} /><path d="M206 80 Q208 58 236 58 Q264 58 266 80 Z" fill="#B9AFC0" /><rect x={262} y={64} width={22} height={5} rx={2} fill={PLUM} />
    <g stroke="#fff" strokeWidth={3} strokeLinecap="round" fill="none" opacity={0.9}><path d="M226 52 q-4 -6 0 -12" /><path d="M240 50 q-4 -6 0 -12" /></g>
    <Dewasa x={104} y={42} baju={HIJAU} />
    <Anak x={152} y={102} baju={PINK} />
  </Ruang>
);
const PiringTerjangkau = () => (
  <Ruang label="Rak rendah terbuka berisi piring, gelas, dan sendok ukuran anak">
    <Rak x={70} y={88} w={220} h={70} />
    {[100, 130, 160].map(x => <Piring key={x} x={x} y={112} warna={[PINK, BIRU, KUNING][(x - 100) / 30]} />)}
    <Gelas x={196} y={98} warna={BIRU} /><Gelas x={218} y={98} warna={PINK} /><Gelas x={240} y={98} warna={HIJAU} />
    <rect x={94} y={134} width={44} height={18} rx={4} fill={KAYU_TUA} /><Sendok x={106} y={128} /><Sendok x={118} y={128} />
    <Keranjang x={196} y={132} w={70} h={20} warna={UNGU} />
  </Ruang>
);
const AirMinum = () => (
  <Ruang label="Wadah air berkeran di meja rendah dan gelas kecil yang bisa diambil sendiri">
    <MejaKecil x={110} y={118} w={140} />
    <rect x={140} y={64} width={50} height={54} rx={10} fill="#fff" opacity={0.8} stroke={BIRU_TUA} strokeWidth={3} />
    <rect x={144} y={84} width={42} height={30} rx={6} fill={BIRU} opacity={0.6} /><rect x={150} y={56} width={30} height={10} rx={3} fill={BIRU_TUA} />
    <rect x={186} y={98} width={14} height={6} rx={2} fill={PLUM} /><circle cx={198} cy={110} r={2.5} fill={BIRU_TUA} />
    <Gelas x={210} y={98} warna={PINK} /><Gelas x={230} y={98} warna={KUNING} />
  </Ruang>
);
const AlatBersih = () => (
  <Ruang label="Sapu kecil, pengki, dan pel kecil tergantung rendah di dinding">
    <rect x={60} y={56} width={240} height={8} rx={3} fill={KAYU} />
    <Kait x={110} y={64} /><Kait x={180} y={64} /><Kait x={250} y={64} />
    <rect x={108} y={72} width={6} height={60} rx={2} fill={KAYU_TUA} /><path d="M96 132 H126 L130 156 H92 Z" fill={MADU} />
    <rect x={164} y={76} width={34} height={26} rx={4} fill={BIRU} /><rect x={178} y={102} width={6} height={16} fill={BIRU_TUA} />
    <rect x={248} y={72} width={6} height={64} rx={2} fill={KAYU_TUA} /><path d="M234 136 H268 V146 Q251 160 234 146 Z" fill={PINK} />
  </Ruang>
);
const MakanSemeja = () => (
  <Ruang label="Meja makan dengan kursi orang dewasa dan kursi anak yang lebih tinggi, piring di depan tiap kursi">
    <Meja x={70} y={96} w={220} />
    <Piring x={120} y={92} r={14} /><Piring x={240} y={92} r={14} /><Gelas x={150} y={74} /><Gelas x={210} y={74} warna={PINK} />
    <rect x={30} y={60} width={10} height={98} rx={3} fill={KAYU_TUA} /><rect x={30} y={112} width={44} height={9} rx={3} fill={KAYU_TUA} />
    <rect x={314} y={50} width={10} height={108} rx={3} fill={MADU} /><rect x={286} y={96} width={38} height={9} rx={3} fill={MADU} /><rect x={286} y={132} width={30} height={6} rx={2} fill={MADU} />
    <Bantal x={288} y={86} w={32} h={10} warna={PINK} />
  </Ruang>
);
const LaciCamilan = () => (
  <Ruang label="Laci rendah terbuka berisi buah dan wadah camilan berlabel">
    <rect x={80} y={70} width={200} height={88} rx={5} fill={KAYU} /><rect x={88} y={78} width={184} height={30} rx={3} fill="#F6E2CC" /><circle cx={180} cy={93} r={3} fill={KAYU_TUA} />
    <rect x={70} y={118} width={220} height={34} rx={4} fill={KAYU_TUA} /><rect x={76} y={114} width={208} height={8} rx={2} fill={KAYU} />
    <circle cx={104} cy={112} r={10} fill="#E0418F" /><circle cx={122} cy={114} r={9} fill={MADU} /><path d="M140 116 Q150 96 166 108" stroke={KUNING} strokeWidth={10} fill="none" strokeLinecap="round" />
    <rect x={196} y={98} width={30} height={22} rx={4} fill="#fff" opacity={0.85} stroke={BIRU_TUA} strokeWidth={2} /><rect x={236} y={98} width={30} height={22} rx={4} fill="#fff" opacity={0.85} stroke={BIRU_TUA} strokeWidth={2} />
    <circle cx={211} cy={110} r={4} fill={MADU} /><circle cx={251} cy={110} r={4} fill={HIJAU} />
  </Ruang>
);
const TataMeja = () => (
  <Ruang label="Alas makan bergambar garis bantu tempat piring, sendok, garpu, dan gelas">
    <Meja x={40} y={118} w={280} />
    <rect x={100} y={70} width={160} height={46} rx={8} fill={PINK} opacity={0.7} />
    <ellipse cx={180} cy={94} rx={26} ry={14} fill="none" stroke="#fff" strokeWidth={2.5} strokeDasharray="4 4" />
    <ellipse cx={180} cy={94} rx={20} ry={10} fill="#fff" />
    <path d="M136 80 V108 M132 80 V88 M140 80 V88" stroke="#B9AFC0" strokeWidth={2.5} strokeLinecap="round" />
    <Sendok x={224} y={84} /><Gelas x={238} y={72} warna={BIRU} />
  </Ruang>
);
const MenemaniDapur = () => (
  <Ruang label="Anak duduk di bangku tinggi di dekat konter dapur sambil memperhatikan">
    <Konter />
    <rect x={190} y={74} width={50} height={14} rx={6} fill={BIRU} /><path d="M196 74 Q215 62 234 74" fill={BIRU_TUA} />
    <rect x={80} y={112} width={50} height={10} rx={4} fill={MADU} /><path d="M86 122 L80 158 M124 122 L130 158" stroke="#E39A3C" strokeWidth={5} strokeLinecap="round" /><path d="M84 144 H126" stroke="#E39A3C" strokeWidth={3} />
    <g transform="translate(104 58)"><circle cx={0} cy={0} r={12} fill={KULIT} /><path d="M-12 -2 Q-10 -16 4 -14 Q14 -12 12 -2 Q4 -8 -12 -2 Z" fill={PLUM} /><rect x={-12} y={12} width={24} height={36} rx={10} fill={PINK} /><path d="M-6 50 L-10 78 M6 50 L12 78" stroke={PLUM} strokeWidth={7} strokeLinecap="round" /><path d="M10 22 L28 30" stroke={KULIT} strokeWidth={6} strokeLinecap="round" /></g>
  </Ruang>
);
const KalenderJam = () => (
  <Ruang label="Kalender mingguan bergambar dan jam dinding di area makan">
    <rect x={70} y={32} width={150} height={104} rx={6} fill="#fff" stroke="#C9D8EE" strokeWidth={2} />
    <rect x={70} y={32} width={150} height={18} rx={6} fill={PINK} />
    {Array.from({ length: 14 }, (_, i) => <rect key={i} x={78 + (i % 7) * 20} y={58 + Math.floor(i / 7) * 36} width={16} height={30} rx={3} fill={['#FDF1F6', LANGIT, '#FFF6DC'][i % 3]} />)}
    <circle cx={86} cy={72} r={5} fill={MADU} /><circle cx={146} cy={108} r={5} fill={HIJAU} />
    <circle cx={276} cy={70} r={34} fill="#fff" stroke={KAYU} strokeWidth={5} /><path d="M276 70 V48 M276 70 L292 78" stroke={PLUM} strokeWidth={3.5} strokeLinecap="round" />
    {[0, 90, 180, 270].map(d => <circle key={d} cx={276 + 26 * Math.cos((d * Math.PI) / 180)} cy={70 + 26 * Math.sin((d * Math.PI) / 180)} r={2.5} fill={PLUM} />)}
  </Ruang>
);
const PotRempah = () => (
  <Ruang label="Tiga pot rempah di birai jendela dapur">
    <Jendela x={70} y={20} w={220} h={104} />
    <rect x={60} y={124} width={240} height={10} rx={3} fill={KAYU_TUA} />
    {[110, 180, 250].map((x, i) => (
      <g key={x}><path d={`M${x - 16} 124 L${x - 12} 100 H${x + 12} L${x + 16} 124 Z`} fill={[MADU, PINK, BIRU][i]} />
        {[-8, 0, 8].map(d => <ellipse key={d} cx={x + d} cy={88 - Math.abs(d) / 2} rx={5} ry={10} fill={i === 1 ? HIJAU_TUA : HIJAU} transform={`rotate(${d * 2} ${x + d} 92)`} />)}</g>
    ))}
  </Ruang>
);
const Kompos = () => (
  <Ruang label="Wadah kompos bertutup berisi kulit buah dan sayur">
    <rect x={130} y={82} width={100} height={76} rx={10} fill={HIJAU_TUA} /><rect x={124} y={72} width={112} height={14} rx={6} fill={HIJAU} transform="rotate(-14 130 80)" />
    <path d="M150 90 Q160 70 172 86" stroke={MADU} strokeWidth={8} fill="none" strokeLinecap="round" /><ellipse cx={192} cy={84} rx={10} ry={6} fill="#E0418F" /><ellipse cx={210} cy={88} rx={8} ry={5} fill={RUMPUT} />
    <g fill="none" stroke="#fff" strokeWidth={3} strokeLinecap="round" opacity={0.6}><path d="M150 120 a12 12 0 1 0 20 -8" /><path d="M166 108 l4 4 l-6 2" /></g>
  </Ruang>
);

// Kamar tidur
const KasurLantai = () => (
  <Ruang latar="#EFE9FB" label="Kasur rendah di lantai yang bisa dinaiki anak sendiri">
    <rect x={60} y={132} width={240} height={26} rx={6} fill={KAYU} />
    <KasurRendah x={66} y={112} w={228} />
    <circle cx={300} cy={42} r={14} fill={KUNING} /><circle cx={307} cy={37} r={12} fill="#EFE9FB" />
  </Ruang>
);
const LampuMalam = () => (
  <Ruang latar="#D9D0F3" lantai="#C8BEE6" label="Lampu di samping kasur dan lampu malam kecil di dekat pintu menuju kamar mandi">
    <KasurRendah x={40} y={136} w={150} />
    <rect x={200} y={124} width={40} height={34} rx={4} fill={KAYU} /><Lampu x={220} y={98} />
    <path d="M220 76 L190 120 H250 Z" fill={KUNING} opacity={0.25} />
    <rect x={272} y={36} width={66} height={122} rx={4} fill={KAYU_TUA} opacity={0.6} />
    <circle cx={286} cy={140} r={7} fill={KUNING} /><circle cx={286} cy={140} r={16} fill={KUNING} opacity={0.3} />
  </Ruang>
);
const MejaSamping = () => (
  <Ruang latar="#EFE9FB" label="Meja kecil di samping kasur dengan buku dan gelas air">
    <KasurRendah x={50} y={136} w={170} />
    <rect x={236} y={104} width={70} height={10} rx={3} fill={KAYU} /><rect x={242} y={114} width={58} height={44} rx={3} fill={KAYU_TUA} />
    <rect x={248} y={92} width={34} height={12} rx={2} fill={PINK} /><Gelas x={284} y={84} />
  </Ruang>
);
const SelimutRapi = () => (
  <Ruang latar="#EFE9FB" label="Kasur dengan selimut sederhana yang mudah dirapikan anak sendiri">
    <rect x={70} y={128} width={220} height={30} rx={6} fill={KAYU} />
    <rect x={76} y={110} width={208} height={22} rx={6} fill="#fff" stroke="#E2D6CA" strokeWidth={2} />
    <rect x={84} y={100} width={44} height={16} rx={7} fill="#fff" stroke="#E2D6CA" strokeWidth={1.5} />
    <path d="M140 104 H282 V122 H140 Z" fill={HIJAU} /><path d="M140 104 Q132 112 140 122" fill={HIJAU_TUA} />
    <g stroke={PLUM} strokeWidth={3} strokeLinecap="round" fill="none" opacity={0.5}><path d="M232 82 Q250 70 268 82" /><path d="M262 76 L268 82 L260 84" /></g>
  </Ruang>
);
const KursiNyaman = () => (
  <Ruang latar="#EFE9FB" label="Karpet bulat dan kursi empuk di kamar untuk membaca bersama">
    <Karpet x={60} y={166} w={240} h={22} warna={PINK} />
    <rect x={150} y={84} width={100} height={60} rx={20} fill={UNGU} /><rect x={138} y={112} width={124} height={40} rx={16} fill="#B3A0E6" />
    <Bantal x={176} y={102} w={48} h={20} warna={KUNING} /><rect x={150} y={152} width={8} height={10} fill={PLUM} /><rect x={242} y={152} width={8} height={10} fill={PLUM} />
    <BukuDepan x={90} y={130} warna={BIRU} w={24} h={28} />
  </Ruang>
);
const KamarTenang = () => (
  <Ruang latar="#EFE9FB" label="Kamar tenang dengan sedikit barang dan gambar pilihan anak di dinding">
    <KasurRendah x={50} y={136} w={170} warna={UNGU} />
    <Gambar x={110} y={44} w={64} h={50} isi={1} />
    <path d="M250 158 L256 130 H284 L290 158 Z" fill={KAYU_TUA} /><circle cx={270} cy={118} r={16} fill={HIJAU} />
    <rect x={300} y={128} width={34} height={30} rx={6} fill={KAYU} />
  </Ruang>
);
const PerabotRingan = () => (
  <Ruang latar="#EFE9FB" label="Bangku kecil dan keranjang ringan yang bisa dipindah anak">
    <Bangku x={110} y={120} w={60} warna={MADU} /><Keranjang x={216} y={126} w={70} h={32} warna={HIJAU} />
    <g stroke={PLUM} strokeWidth={3} strokeLinecap="round" fill="none" opacity={0.5}><path d="M96 100 H70" /><path d="M78 92 L70 100 L78 108" /><path d="M300 110 H326" /><path d="M318 102 L326 110 L318 118" /></g>
  </Ruang>
);
const KasurPojok = () => (
  <Ruang latar="#EFE9FB" label="Kasur besar orang tua dan kasur lipat kecil di pojok kamar">
    <rect x={30} y={100} width={190} height={50} rx={6} fill={KAYU} /><rect x={30} y={70} width={14} height={88} rx={4} fill={KAYU_TUA} />
    <rect x={44} y={92} width={176} height={20} rx={6} fill="#fff" stroke="#E2D6CA" strokeWidth={2} /><rect x={96} y={88} width={124} height={22} rx={6} fill={BIRU} />
    <rect x={50} y={82} width={38} height={14} rx={6} fill="#fff" stroke="#E2D6CA" strokeWidth={1.5} />
    <KasurRendah x={238} y={140} w={100} warna={PINK} />
  </Ruang>
);
const KetukPintu = () => (
  <Ruang label="Pintu kamar orang tua dengan papan tanda dua sisi dan anak mengetuk pintu">
    <Pintu x={180} y={24} />
    <rect x={202} y={50} width={36} height={26} rx={4} fill={HIJAU} /><path d="M210 44 L220 36 L230 44" stroke={PLUM} strokeWidth={2} fill="none" />
    <path d="M212 63 l5 5 l10 -10" stroke="#fff" strokeWidth={3} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    <Anak x={120} y={96} baju={KUNING} />
    <g stroke={PLUM} strokeWidth={2.5} strokeLinecap="round" opacity={0.5}><path d="M150 102 l8 -4" /><path d="M152 112 l9 0" /></g>
  </Ruang>
);

// Berpakaian
const GantungRendah = () => (
  <Ruang label="Gantungan baju rendah dengan tiga pilihan pakaian">
    <rect x={70} y={60} width={6} height={98} rx={3} fill={KAYU_TUA} /><rect x={284} y={60} width={6} height={98} rx={3} fill={KAYU_TUA} /><rect x={70} y={60} width={220} height={6} rx={3} fill={KAYU_TUA} />
    <Gantungan x={130} y={72}><Baju x={130} y={76} warna={PINK} /></Gantungan>
    <Gantungan x={180} y={72}><Baju x={180} y={76} warna={KUNING} /></Gantungan>
    <Gantungan x={230} y={72}><Baju x={230} y={76} warna={BIRU} /></Gantungan>
  </Ruang>
);
const KeranjangLabel = () => (
  <Ruang label="Keranjang pakaian per jenis dengan label gambar baju, celana, dan kaus kaki">
    <Rak x={60} y={70} w={240} h={88} tingkat={1} />
    {[100, 180, 260].map((x, i) => (
      <g key={x}><Keranjang x={x - 32} y={110} w={64} h={36} warna={[PINK, BIRU, KUNING][i]} />
        <rect x={x - 14} y={116} width={28} height={22} rx={3} fill="#fff" />
        {i === 0 && <g transform={`translate(${x} 118) scale(0.55) translate(${-x} -118)`}><Baju x={x} y={118} warna="#E0418F" /></g>}
        {i === 1 && <g transform={`translate(${x} 118) scale(0.55) translate(${-x} -118)`}><Celana x={x} y={118} warna={BIRU_TUA} /></g>}
        {i === 2 && <path d={`M${x - 4} ${119} V${130} Q${x - 4} ${135} ${x + 3} ${135} H${x + 7} V${131} H${x + 2} V${119} Z`} fill={MADU} />}
      </g>
    ))}
  </Ruang>
);
const CucianKotor = () => (
  <Ruang label="Keranjang cucian rendah berisi pakaian kotor">
    <path d="M120 90 H240 L230 158 H130 Z" fill={UNGU} />
    {[106, 122, 138].map(y => <path key={y} d={`M${122 + (y - 90) / 7} ${y} H${238 - (y - 90) / 7}`} stroke="#fff" strokeWidth={2} opacity={0.5} />)}
    <path d="M136 92 Q150 70 172 84 Q186 66 206 80 Q226 70 230 92 Z" fill={PINK} /><path d="M176 86 Q190 74 206 86" fill={BIRU} />
    <Sepatu x={250} y={158} warna={MADU} />
  </Ruang>
);
const SetPadu = () => (
  <Ruang label="Dua atasan dan dua bawahan berwarna serasi yang mudah dipadukan">
    <Baju x={110} y={50} warna={PINK} /><Baju x={160} y={50} warna={KUNING} />
    <Celana x={210} y={56} warna={BIRU} /><Celana x={250} y={56} warna={UNGU} />
    <g stroke={PLUM} strokeWidth={2.5} strokeLinecap="round" opacity={0.4} fill="none"><path d="M120 112 Q180 140 240 112" /><path d="M170 112 Q220 136 260 112" /></g>
  </Ruang>
);
const BangkuPakaian = () => (
  <Ruang label="Bangku kecil untuk duduk saat memakai kaus kaki dan sepatu">
    <Bangku x={140} y={118} w={80} warna={PINK} />
    <path d="M160 106 V114 Q160 118 166 118 H176 V114 H168 V106 Z" fill={MADU} /><path d="M188 106 V114 Q188 118 194 118 H204 V114 H196 V106 Z" fill={MADU} />
    <SepasangSepatu x={238} y={158} warna={BIRU} />
  </Ruang>
);
const CerminBadan = () => (
  <Ruang label="Cermin seluruh badan bersandar di dinding, anak berdiri di depannya">
    <rect x={200} y={20} width={70} height={138} rx={8} fill={KAYU} /><rect x={207} y={27} width={56} height={124} rx={4} fill="#E6F0FA" />
    <path d="M216 50 L230 36 M218 70 L244 44" stroke="#fff" strokeWidth={4} strokeLinecap="round" />
    <g opacity={0.35}><circle cx={236} cy={86} r={9} fill={KULIT} /><rect x={227} y={96} width={18} height={28} rx={7} fill={KUNING} /></g>
    <Anak x={140} y={94} baju={KUNING} />
  </Ruang>
);
const SesuaiCuaca = () => (
  <Ruang label="Jas hujan dan sepatu bot untuk hari hujan, topi dan sandal untuk hari cerah">
    <path d="M90 26 L84 32 M70 40 L66 46 M108 34 L104 40" stroke={BIRU_TUA} strokeWidth={3} strokeLinecap="round" />
    <path d="M60 56 L80 50 H100 L120 56 L116 112 H64 Z" fill={KUNING} /><path d="M90 50 V112" stroke={MADU} strokeWidth={2} />
    <path d="M70 158 V130 H82 V150 H94 V158 Z" fill={MADU} /><path d="M100 158 V130 H112 V150 H124 V158 Z" fill={MADU} />
    <path d="M180 30 V140" stroke={PLUM} strokeWidth={2} opacity={0.25} strokeDasharray="5 5" />
    <circle cx={300} cy={40} r={14} fill={KUNING} />
    <ellipse cx={256} cy={78} rx={40} ry={9} fill={MADU} /><path d="M234 78 Q236 54 256 54 Q276 54 278 78 Z" fill={MADU} /><path d="M236 72 H276" stroke={PINK} strokeWidth={5} />
    <rect x={226} y={150} width={30} height={8} rx={4} fill={PINK} /><path d="M232 150 L240 142 L248 150" stroke={PINK} strokeWidth={3} fill="none" />
    <rect x={264} y={150} width={30} height={8} rx={4} fill={PINK} /><path d="M270 150 L278 142 L286 150" stroke={PINK} strokeWidth={3} fill="none" />
  </Ruang>
);

// Kamar mandi
const PijakanWastafel = () => (
  <Mandi label="Anak berdiri di bangku pijakan yang stabil di depan wastafel">
    <Wastafel x={150} />
    <Bangku x={120} y={134} w={70} warna={MADU} />
    <Anak x={152} y={66} baju={PINK} />
  </Mandi>
);
const KaitHanduk = () => (
  <Mandi label="Kait rendah di dinding dengan handuk kecil dan lap tangan">
    <rect x={90} y={70} width={180} height={8} rx={3} fill={KAYU} />
    <Kait x={130} y={78} /><Kait x={200} y={78} /><Kait x={250} y={78} />
    <Handuk x={134} y={88} warna={PINK} /><Handuk x={204} y={88} warna={HIJAU} /><rect x={244} y={88} width={18} height={22} rx={3} fill={KUNING} />
  </Mandi>
);
const CerminMandi = () => (
  <Mandi label="Cermin kecil dipasang setinggi anak di atas wastafel rendah">
    <rect x={150} y={30} width={90} height={56} rx={10} fill={KAYU} /><rect x={157} y={37} width={76} height={42} rx={6} fill="#F4F8FD" />
    <path d="M168 52 L180 40 M172 66 L194 44" stroke="#fff" strokeWidth={4} strokeLinecap="round" />
    <Wastafel x={150} y={110} />
  </Mandi>
);
const WadahMandi = () => (
  <Mandi label="Wadah kecil berisi sikat gigi, pasta gigi, sabun, dan sisir di rak rendah">
    <rect x={90} y={112} width={180} height={10} rx={3} fill="#fff" stroke="#C9D8EE" strokeWidth={2} />
    <rect x={130} y={80} width={100} height={32} rx={8} fill={BIRU} />
    <SikatGigi x={146} y={56} warna={PINK} /><rect x={160} y={60} width={10} height={24} rx={3} fill="#fff" stroke={HIJAU} strokeWidth={2} />
    <rect x={180} y={68} width={24} height={14} rx={6} fill={KUNING} />
    <rect x={210} y={58} width={8} height={26} rx={2} fill={PLUM} />{[62, 68, 74, 80].map(y => <path key={y} d={`M218 ${y} H226`} stroke={PLUM} strokeWidth={2} />)}
  </Mandi>
);
const SabunLap = () => (
  <Mandi label="Sabun pompa di tepi wastafel rendah dan lap tangan di kait sebelahnya">
    <Wastafel x={130} y={104} />
    <rect x={186} y={76} width={18} height={28} rx={5} fill={PINK} /><path d="M195 76 V66 H206" stroke={PLUM} strokeWidth={4} fill="none" strokeLinecap="round" />
    <Kait x={260} y={84} /><Handuk x={264} y={94} warna={KUNING} />
  </Mandi>
);
const MainanMandi = () => (
  <Mandi label="Bak mandi kecil dengan bebek karet dan gelas tuang, keranjang berlubang untuk mengeringkan mainan">
    <path d="M60 100 H220 V130 Q220 158 192 158 H88 Q60 158 60 130 Z" fill="#fff" stroke="#C9D8EE" strokeWidth={3} />
    <path d="M64 108 H216" stroke={BIRU} strokeWidth={6} opacity={0.6} />
    <g transform="translate(120 96)"><ellipse cx={0} cy={0} rx={14} ry={9} fill={KUNING} /><circle cx={10} cy={-10} r={7} fill={KUNING} /><path d="M16 -10 l7 2 l-7 2" fill={MADU} /></g>
    <Gelas x={166} y={84} warna={PINK} />
    <rect x={248} y={110} width={70} height={48} rx={8} fill={HIJAU} />{[258, 274, 290, 306].map(x => <circle key={x} cx={x} cy={128} r={3.5} fill="#fff" opacity={0.7} />)}
  </Mandi>
);
const SampahKecil = () => (
  <Mandi label="Tempat sampah kecil berpedal di sudut kamar mandi">
    <path d="M150 158 L146 96 H214 L210 158 Z" fill={HIJAU} /><rect x={142} y={86} width={76} height={12} rx={5} fill={HIJAU_TUA} />
    <rect x={156} y={150} width={20} height={6} rx={2} fill={PLUM} />
    <path d="M240 158 Q244 140 256 142 Q262 130 274 140 Q284 136 286 158 Z" fill="#fff" opacity={0.8} />
  </Mandi>
);
const BersihMandi = () => (
  <Mandi label="Lap, sikat kecil, dan pel kecil tergantung rendah, cairan pembersih tersimpan di rak tinggi">
    <rect x={220} y={48} width={100} height={8} rx={3} fill="#fff" stroke="#C9D8EE" strokeWidth={2} /><Botol x={248} y={14} warna={BIRU} /><Gembok x={300} y={32} />
    <rect x={60} y={86} width={150} height={8} rx={3} fill={KAYU} />
    <Kait x={90} y={94} /><Kait x={140} y={94} /><Kait x={190} y={94} />
    <rect x={80} y={104} width={22} height={28} rx={3} fill={PINK} />
    <rect x={134} y={104} width={12} height={20} rx={3} fill={MADU} /><rect x={128} y={124} width={24} height={10} rx={3} fill={PLUM} />
    <rect x={187} y={104} width={6} height={36} rx={2} fill={KAYU_TUA} /><path d="M176 140 H204 V148 Q190 158 176 148 Z" fill={UNGU} />
    <BatasJangkau y={70} />
  </Mandi>
);

// Lebih dari satu anak
const RakBertingkat = () => (
  <Ruang label="Rak atas untuk wadah berisi komponen kecil milik kakak, rak bawah untuk mainan besar yang aman bagi adik">
    <Rak x={80} y={28} w={200} h={130} tingkat={3} />
    <rect x={104} y={44} width={40} height={24} rx={5} fill="#fff" opacity={0.85} stroke={BIRU_TUA} strokeWidth={2} />
    {[0, 1, 2, 3, 4].map(i => <circle key={i} cx={112 + i * 6} cy={60} r={2.5} fill={['#E0418F', MADU, HIJAU, BIRU_TUA, PLUM][i]} />)}
    <rect x={190} y={46} width={46} height={22} rx={5} fill={UNGU} />
    <Balok x={104} y={126} s={22} warna={PINK} /><Bola x={170} y={140} r={13} /><Balok x={214} y={126} s={22} warna={KUNING} />
    <BatasJangkau y={86} />
  </Ruang>
);
const WadahKunci = () => (
  <Ruang label="Wadah bertutup kunci berisi manik-manik kecil, sulit dibuka anak kecil">
    <rect x={130} y={136} width={100} height={8} rx={3} fill={KAYU} />
    <rect x={146} y={80} width={68} height={56} rx={10} fill="#fff" opacity={0.85} stroke={BIRU_TUA} strokeWidth={3} />
    <rect x={142} y={70} width={76} height={14} rx={5} fill={PLUM} />
    <rect x={172} y={64} width={16} height={8} rx={2} fill={MADU} /><path d="M176 64 V58 a4 4 0 0 1 8 0 V64" stroke={MADU} strokeWidth={2.5} fill="none" />
    {Array.from({ length: 10 }, (_, i) => <circle key={i} cx={158 + (i % 5) * 11} cy={108 + Math.floor(i / 5) * 12} r={4} fill={['#E0418F', MADU, HIJAU, BIRU_TUA, UNGU][i % 5]} />)}
  </Ruang>
);
const SudutSendiri = () => (
  <Ruang label="Tenda kecil dengan bantal di sudut ruangan untuk menyendiri">
    <path d="M110 158 L170 40 L230 158 Z" fill={KUNING} /><path d="M170 40 L196 158 H146 Z" fill="#fff" opacity={0.6} />
    <path d="M160 52 L170 34 L180 52" stroke={KAYU_TUA} strokeWidth={4} fill="none" strokeLinecap="round" />
    <Bantal x={150} y={140} w={42} h={16} warna={PINK} />
    <path d="M260 158 L266 130 H290 L296 158 Z" fill={KAYU_TUA} /><circle cx={278} cy={118} r={14} fill={HIJAU} />
  </Ruang>
);
const AreaMasing = () => (
  <Ruang latar="#EFE9FB" label="Dua kasur rendah berdampingan, masing-masing dengan rak dan warna sendiri">
    <KasurRendah x={20} y={136} w={140} warna={PINK} /><KasurRendah x={198} y={136} w={140} warna={BIRU} />
    <rect x={40} y={60} width={90} height={40} rx={4} fill={KAYU} /><rect x={46} y={66} width={78} height={28} rx={2} fill="#FCE3EE" /><Buku x={56} y={68} h={22} warna={PINK} /><Balok x={96} y={76} warna={PINK} />
    <rect x={228} y={60} width={90} height={40} rx={4} fill={KAYU} /><rect x={234} y={66} width={78} height={28} rx={2} fill="#DCEBFB" /><Buku x={244} y={68} h={22} warna={BIRU} /><Bola x={292} y={82} r={8} />
  </Ruang>
);
const WarnaMasing = () => (
  <Mandi label="Dua gelas berisi sikat gigi dan dua handuk, merah muda untuk satu anak dan biru untuk yang lain">
    <rect x={80} y={100} width={120} height={8} rx={3} fill="#fff" stroke="#C9D8EE" strokeWidth={2} />
    <Gelas x={100} y={80} warna={PINK} /><SikatGigi x={108} y={58} warna="#E0418F" />
    <Gelas x={160} y={80} warna={BIRU} /><SikatGigi x={168} y={58} warna={BIRU_TUA} />
    <rect x={220} y={60} width={110} height={6} rx={3} fill={KAYU} />
    <Handuk x={250} y={66} warna={PINK} /><Handuk x={300} y={66} warna={BIRU} />
  </Mandi>
);

// ── Bayi & batita awal (Phase 52, The Montessori Baby) ─────────────────────
/** Bayi berbaring telentang; (x,y) = pusat kepala, badan ke kanan. */
const BayiBaring = ({ x, y, baju = KUNING }: { x: number; y: number; baju?: string }) => (
  <g strokeLinecap="round" fill="none">
    <g stroke={KULIT} strokeWidth={5}><path d={`M${x + 14} ${y - 4} L${x + 20} ${y - 18}`} /><path d={`M${x + 26} ${y - 4} L${x + 30} ${y - 20}`} /></g>
    <g stroke={KULIT} strokeWidth={6}><path d={`M${x + 42} ${y - 2} L${x + 54} ${y - 14}`} /><path d={`M${x + 44} ${y + 3} L${x + 58} ${y - 2}`} /></g>
    <ellipse cx={x + 28} cy={y + 1} rx={17} ry={10} fill={baju} stroke="none" />
    <circle cx={x} cy={y} r={11} fill={KULIT} stroke="none" />
    <path d={`M${x - 8} ${y - 6} Q${x - 2} ${y - 12} ${x + 6} ${y - 8}`} stroke={PLUM} strokeWidth={3} />
  </g>
);
/** Bayi duduk menghadap kanan; (x,y) = pusat kepala, lantai di y+40. */
const BayiDuduk = ({ x, y, baju = KUNING, raih = false }: { x: number; y: number; baju?: string; raih?: boolean }) => (
  <g strokeLinecap="round" fill="none">
    <path d={`M${x - 2} ${y + 34} H${x + 26}`} stroke={PLUM} strokeWidth={8} />
    <rect x={x - 12} y={y + 10} width={22} height={28} rx={10} fill={baju} stroke="none" />
    <path d={raih ? `M${x + 4} ${y + 18} L${x + 26} ${y + 10}` : `M${x + 4} ${y + 18} L${x + 18} ${y + 30}`} stroke={KULIT} strokeWidth={6} />
    <circle cx={x} cy={y} r={11} fill={KULIT} stroke="none" />
    <path d={`M${x - 10} ${y - 3} Q${x - 4} ${y - 14} ${x + 8} ${y - 8}`} stroke={PLUM} strokeWidth={3} />
  </g>
);
/** Bayi merangkak ke kiri; (x,y) = pusat kepala, lantai di y+28. */
const BayiMerangkak = ({ x, y, baju = KUNING }: { x: number; y: number; baju?: string }) => (
  <g strokeLinecap="round" fill="none">
    <path d={`M${x + 12} ${y + 8} L${x + 12} ${y + 28}`} stroke={KULIT} strokeWidth={6} />
    <path d={`M${x + 38} ${y + 10} L${x + 40} ${y + 28} L${x + 56} ${y + 28}`} stroke={PLUM} strokeWidth={7} />
    <ellipse cx={x + 28} cy={y + 8} rx={20} ry={11} fill={baju} stroke="none" />
    <circle cx={x} cy={y} r={11} fill={KULIT} stroke="none" />
    <path d={`M${x - 6} ${y - 9} Q${x + 4} ${y - 14} ${x + 10} ${y - 4}`} stroke={PLUM} strokeWidth={3} />
  </g>
);
/** Bayi berdiri kecil (lebih pendek dari Anak); (x,y) = pusat kepala, lantai di y+54. */
const BayiBerdiri = ({ x, y, baju = KUNING, tangan = 0 }: { x: number; y: number; baju?: string; tangan?: number }) => (
  <g strokeLinecap="round" fill="none">
    <g stroke={PLUM} strokeWidth={7}><path d={`M${x - 5} ${y + 36} V${y + 54}`} /><path d={`M${x + 5} ${y + 36} V${y + 54}`} /></g>
    <path d={`M${x + 6} ${y + 18} L${x + 24} ${y + 18 + tangan}`} stroke={KULIT} strokeWidth={6} />
    <rect x={x - 11} y={y + 10} width={22} height={30} rx={10} fill={baju} stroke="none" />
    <circle cx={x} cy={y} r={11} fill={KULIT} stroke="none" />
    <path d={`M${x - 10} ${y - 3} Q${x - 4} ${y - 14} ${x + 8} ${y - 8}`} stroke={PLUM} strokeWidth={3} />
  </g>
);
const Matras = ({ x, y, w, warna = '#CDE6D5' }: { x: number; y: number; w: number; warna?: string }) => (
  <g><rect x={x} y={y} width={w} height={10} rx={4} fill={warna} /><rect x={x} y={y + 8} width={w} height={4} rx={2} fill="#000" opacity={0.06} /></g>
);
const Stopkontak = ({ x, y, tutup = false }: { x: number; y: number; tutup?: boolean }) => (
  <g><rect x={x} y={y} width={22} height={22} rx={4} fill="#fff" stroke="#D8CCD6" strokeWidth={2} />
    {tutup ? <rect x={x + 4} y={y + 4} width={14} height={14} rx={3} fill={UNGU} /> : <><circle cx={x + 7} cy={y + 11} r={2} fill={PLUM} /><circle cx={x + 15} cy={y + 11} r={2} fill={PLUM} /></>}
  </g>
);

const AreaAman = () => (
  <Ruang label="Area main lapang berbatas rak rendah dan pagar ringan, bayi merangkak di dalamnya">
    <Karpet x={60} y={160} w={240} h={22} warna={PINK} />
    <Rak x={34} y={110} w={90} h={48} />
    <Bola x={60} y={130} r={9} /><Balok x={90} y={124} s={14} warna={BIRU} />
    <g stroke={KAYU_TUA} strokeWidth={4}><path d="M240 104 H334" /><path d="M240 150 H334" />{[244, 262, 280, 298, 316, 334].map(x => <path key={x} d={`M${x} 102 V156`} />)}</g>
    <BayiMerangkak x={156} y={132} />
  </Ruang>
);
const KabelTirai = () => (
  <Ruang label="Tali tirai diikat tinggi, kabel masuk pelindung di dinding, stopkontak tertutup">
    <Jendela x={40} y={28} w={120} h={96} />
    <rect x={34} y={20} width={20} height={120} rx={6} fill={PINK} /><rect x={146} y={20} width={20} height={120} rx={6} fill={PINK} />
    <path d="M172 26 V60" stroke={PLUM} strokeWidth={2.5} /><circle cx={172} cy={62} r={4} fill={PLUM} />
    <rect x={226} y={30} width={10} height={102} rx={3} fill="#fff" stroke="#D8CCD6" strokeWidth={1.5} />
    <rect x={226} y={128} width={86} height={10} rx={3} fill="#fff" stroke="#D8CCD6" strokeWidth={1.5} />
    <Stopkontak x={300} y={104} tutup />
    <BatasJangkau y={96} />
  </Ruang>
);
const LantaiLapang = () => (
  <Ruang label="Lantai ruangan dibuat lapang, meja yang jarang dipakai dipindahkan keluar">
    <rect x={30} y={96} width={110} height={44} rx={14} fill={UNGU} /><rect x={24} y={124} width={122} height={30} rx={12} fill="#B3A0E6" />
    <g opacity={0.35}><Meja x={258} y={110} w={74} /></g>
    <g fill="none" stroke={PLUM} strokeWidth={3} strokeLinecap="round"><path d="M226 124 H304" /><path d="M296 116 L304 124 L296 132" /></g>
    <BayiDuduk x={176} y={120} baju={BIRU} />
  </Ruang>
);
const AlasGerak = () => (
  <Ruang label="Bayi berbaring di alas gerak yang datar, bebas menendang dan meraih">
    <Matras x={60} y={148} w={240} />
    <BayiBaring x={142} y={136} />
    <Bola x={250} y={138} r={9} />
  </Ruang>
);
const CerminAlas = () => (
  <Ruang label="Cermin memanjang dipasang rendah di dinding, sejajar alas gerak tempat bayi tengkurap">
    <rect x={50} y={84} width={260} height={58} rx={6} fill={KAYU} /><rect x={56} y={90} width={248} height={46} rx={4} fill="#E6F0FA" />
    <path d="M90 100 L104 90 M100 112 L124 92" stroke="#fff" strokeWidth={4} strokeLinecap="round" />
    <g opacity={0.3}><circle cx={170} cy={110} r={10} fill={KULIT} /><ellipse cx={196} cy={114} rx={18} ry={9} fill={KUNING} /></g>
    <Matras x={40} y={148} w={280} />
    <g strokeLinecap="round"><ellipse cx={196} cy={142} rx={20} ry={8} fill={KUNING} /><path d="M176 146 L166 146" stroke={KULIT} strokeWidth={6} /><circle cx={170} cy={134} r={11} fill={KULIT} /></g>
  </Ruang>
);
const MainanGantung = () => (
  <Ruang label="Bingkai kayu di atas alas gerak dengan satu mainan gantung, bayi berbaring mengamatinya">
    <g stroke={KAYU_TUA} strokeWidth={7} strokeLinecap="round" fill="none"><path d="M100 150 L150 40 L200 150" /><path d="M160 150 L210 40 L260 150" /><path d="M150 40 H210" /></g>
    <path d="M180 42 V72" stroke={PLUM} strokeWidth={2} />
    <path d="M150 72 H210" stroke={PLUM} strokeWidth={2.5} />
    {[150, 180, 210].map((x, i) => <g key={x}><path d={`M${x} 72 V${86 + i * 4}`} stroke={PLUM} strokeWidth={1.5} /><circle cx={x} cy={94 + i * 4} r={8} fill={[PINK, BIRU, MADU][i]} /></g>)}
    <Matras x={70} y={150} w={220} />
    <BayiBaring x={160} y={140} />
  </Ruang>
);
const RakPilihan = () => (
  <Ruang label="Rak rendah berisi sedikit mainan berjarak lapang, bayi duduk meraih salah satunya">
    <Rak x={150} y={86} w={180} h={72} />
    <Bola x={180} y={110} r={9} /><Balok x={230} y={102} s={16} warna={BIRU} /><rect x={286} y={104} width={24} height={14} rx={7} fill={PINK} />
    <rect x={172} y={138} width={22} height={14} rx={4} fill={UNGU} /><circle cx={240} cy={144} r={8} fill={HIJAU} /><rect x={288} y={136} width={18} height={18} rx={9} fill={MADU} />
    <BayiDuduk x={110} y={118} raih />
  </Ruang>
);
const KeranjangBuku = () => (
  <Ruang label="Keranjang rendah berisi beberapa buku papan, bayi duduk membuka satu buku">
    <rect x={190} y={122} width={100} height={36} rx={10} fill={KAYU_TUA} />
    <BukuDepan x={198} y={98} warna={BIRU} /><BukuDepan x={228} y={94} warna={PINK} /><BukuDepan x={258} y={100} warna={KUNING} />
    <path d="M190 140 H290" stroke="#fff" strokeWidth={2} opacity={0.4} />
    <BayiDuduk x={110} y={118} baju={HIJAU} raih />
    <rect x={132} y={124} width={16} height={20} rx={2} fill={MADU} />
  </Ruang>
);
const BerdiriBerpegangan = () => (
  <Ruang label="Bayi berdiri berpegangan pada bangku kayu yang berat dan kokoh">
    <rect x={150} y={118} width={150} height={14} rx={5} fill={KAYU_TUA} />
    <rect x={158} y={132} width={14} height={26} rx={3} fill={KAYU_TUA} /><rect x={278} y={132} width={14} height={26} rx={3} fill={KAYU_TUA} />
    <BayiBerdiri x={126} y={104} tangan={0} />
    <Bola x={230} y={108} r={9} />
  </Ruang>
);
const GambarRendah = () => (
  <Ruang label="Gambar hewan, tumbuhan, dan foto keluarga dipajang rendah di dekat bayi">
    <Gambar x={70} y={92} w={56} h={44} isi={0} />
    <g><rect x={150} y={92} width={56} height={44} rx={2} fill="#fff" stroke="#E7DCE3" strokeWidth={1.5} /><ellipse cx={178} cy={118} rx={14} ry={9} fill={MADU} /><circle cx={192} cy={108} r={7} fill={MADU} /></g>
    <g><rect x={230} y={92} width={56} height={44} rx={2} fill="#fff" stroke="#E7DCE3" strokeWidth={1.5} /><circle cx={250} cy={110} r={6} fill={KULIT} /><circle cx={268} cy={112} r={6} fill={KULIT} /><rect x={244} y={118} width={12} height={14} rx={4} fill={PINK} /><rect x={262} y={120} width={12} height={12} rx={4} fill={BIRU} /></g>
    <Matras x={60} y={150} w={240} />
    <BayiBaring x={150} y={140} />
  </Ruang>
);
const MainanDorong = () => (
  <Ruang label="Bayi berdiri mendorong gerobak kayu yang kokoh berisi balok">
    <rect x={170} y={118} width={84} height={28} rx={6} fill={KAYU} />
    <Balok x={182} y={104} s={14} warna={PINK} /><Balok x={204} y={100} s={18} warna={BIRU} /><Balok x={228} y={106} s={12} warna={MADU} />
    <circle cx={186} cy={150} r={8} fill={KAYU_TUA} /><circle cx={238} cy={150} r={8} fill={KAYU_TUA} />
    <path d="M172 122 L148 94 H140" stroke={KAYU_TUA} strokeWidth={6} strokeLinecap="round" fill="none" />
    <BayiBerdiri x={118} y={104} tangan={-10} />
  </Ruang>
);
const AlatPanjat = () => (
  <Ruang label="Segitiga panjat kayu rendah dengan alas empuk, anak memanjat">
    <rect x={80} y={150} width={220} height={10} rx={4} fill="#CDE6D5" />
    <g stroke={KAYU_TUA} strokeWidth={7} strokeLinecap="round" fill="none"><path d="M110 150 L190 50 L270 150" /></g>
    {[0, 1, 2, 3].map(i => <path key={i} d={`M${132 + i * 16} ${124 - i * 20} H${248 - i * 16}`} stroke={KAYU} strokeWidth={5} strokeLinecap="round" />)}
    <Anak x={156} y={58} baju={BIRU} />
  </Ruang>
);
const MejaMakanRendah = () => (
  <Ruang label="Meja dan kursi rendah, bayi duduk dengan kaki menapak lantai, mangkuk dan vas bunga di meja">
    <MejaKecil x={150} y={118} w={130} />
    <ellipse cx={200} cy={114} rx={16} ry={5} fill="#fff" stroke="#D8CCD6" strokeWidth={1.5} />
    <rect x={250} y={98} width={10} height={20} rx={3} fill={BIRU} /><circle cx={255} cy={92} r={6} fill={PINK} />
    <KursiKecil x={96} y={128} />
    <g strokeLinecap="round" fill="none">
      <path d="M112 152 L126 152 L126 158" stroke={PLUM} strokeWidth={7} />
      <rect x={100} y={100} width={22} height={28} rx={10} fill={KUNING} />
      <path d="M118 110 L150 112" stroke={KULIT} strokeWidth={6} />
      <circle cx={112} cy={90} r={11} fill={KULIT} />
      <path d="M102 87 Q108 76 120 82" stroke={PLUM} strokeWidth={3} />
    </g>
  </Ruang>
);
const LaciPiring = () => (
  <Ruang label="Laci rendah terbuka berisi piring, mangkuk, dan gelas bayi">
    <rect x={150} y={74} width={170} height={84} rx={5} fill={KAYU} />
    <rect x={158} y={82} width={154} height={30} rx={3} fill={KAYU_TUA} opacity={0.5} />
    <rect x={136} y={120} width={170} height={34} rx={4} fill={KAYU_TUA} />
    <Piring x={170} y={126} r={14} warna={PINK} /><Piring x={206} y={126} r={14} warna={BIRU} />
    <Gelas x={236} y={116} warna={KUNING} /><Sendok x={270} y={122} />
    <BayiMerangkak x={60} y={128} />
  </Ruang>
);
const KeranjangDapur = () => (
  <Ruang label="Bayi duduk di lantai dapur dengan keranjang sendok kayu dan panci kecil, jauh dari kompor">
    <Konter x={220} w={138} />
    <rect x={262} y={74} width={48} height={14} rx={4} fill="#B9AFC0" />
    <rect x={130} y={136} width={60} height={22} rx={8} fill={KAYU_TUA} />
    <rect x={142} y={112} width={6} height={30} rx={3} fill={KAYU} transform="rotate(-14 145 127)" />
    <rect x={172} y={124} width={22} height={14} rx={4} fill="#B9AFC0" /><rect x={176} y={118} width={14} height={6} rx={3} fill="#9D93A6" />
    <BayiDuduk x={80} y={118} raih />
  </Ruang>
);
const TidurAmanKamar = () => (
  <Ruang latar="#E9E4FA" label="Boks bayi terpisah di samping tempat tidur orang tua, bayi tidur telentang tanpa bantal dan boneka">
    <circle cx={308} cy={40} r={14} fill={KUNING} /><circle cx={315} cy={35} r={12} fill="#E9E4FA" />
    <rect x={20} y={118} width={120} height={40} rx={6} fill={KAYU} /><rect x={24} y={104} width={112} height={20} rx={6} fill="#fff" stroke="#E2D6CA" strokeWidth={2} />
    <rect x={30} y={96} width={36} height={14} rx={6} fill="#fff" stroke="#E2D6CA" strokeWidth={1.5} /><rect x={70} y={100} width={66} height={16} rx={6} fill={UNGU} />
    <rect x={160} y={72} width={170} height={7} rx={3} fill={KAYU} /><rect x={160} y={122} width={170} height={8} rx={3} fill={KAYU} />
    {Array.from({ length: 9 }, (_, i) => <rect key={i} x={166 + i * 19} y={79} width={4} height={43} fill={KAYU} />)}
    <rect x={154} y={64} width={9} height={94} rx={4} fill={KAYU_TUA} /><rect x={327} y={64} width={9} height={94} rx={4} fill={KAYU_TUA} />
    <rect x={168} y={110} width={156} height={12} rx={4} fill="#fff" />
    <ellipse cx={252} cy={106} rx={28} ry={8} fill={BIRU} />
    <circle cx={218} cy={103} r={10} fill={KULIT} /><path d="M211 103 h5 M221 103 h5" stroke={PLUM} strokeWidth={1.5} strokeLinecap="round" />
  </Ruang>
);
const KursiMenyusui = () => (
  <Ruang latar="#EFE9FB" label="Kursi nyaman di sudut kamar, meja kecil dengan air minum, tisu, dan lampu redup">
    <rect x={90} y={70} width={110} height={70} rx={22} fill={UNGU} /><rect x={78} y={110} width={134} height={40} rx={16} fill="#B3A0E6" />
    <rect x={90} y={150} width={8} height={10} fill={PLUM} /><rect x={192} y={150} width={8} height={10} fill={PLUM} />
    <Bantal x={118} y={100} w={54} h={20} warna={PINK} />
    <rect x={236} y={112} width={70} height={10} rx={3} fill={KAYU} /><rect x={242} y={122} width={58} height={36} rx={3} fill={KAYU_TUA} />
    <Gelas x={246} y={92} /><rect x={268} y={100} width={22} height={12} rx={3} fill="#fff" stroke="#D8CCD6" strokeWidth={1.5} />
    <Lampu x={290} y={66} /><path d="M290 44 L264 90 H316 Z" fill={KUNING} opacity={0.25} />
  </Ruang>
);
const RakKamar = () => (
  <Ruang latar="#EFE9FB" label="Rak kecil di kamar berisi dua mainan tenang dan beberapa buku papan">
    <Rak x={110} y={92} w={140} h={66} />
    <BukuDepan x={124} y={98} warna={BIRU} w={22} h={24} /><BukuDepan x={150} y={98} warna={PINK} w={22} h={24} />
    <rect x={190} y={104} width={40} height={14} rx={7} fill={HIJAU} />
    <circle cx={140} cy={142} r={9} fill={MADU} /><rect x={196} y={132} width={22} height={20} rx={4} fill={UNGU} />
    <Gambar x={150} y={36} w={56} h={40} isi={1} />
  </Ruang>
);
const KasaNyamuk = () => (
  <Ruang latar="#EFE9FB" label="Jendela kamar berkasa nyamuk, nyamuk tertahan di luar">
    <rect x={90} y={30} width={180} height={110} rx={6} fill={KAYU} />
    <rect x={98} y={38} width={164} height={94} rx={3} fill={LANGIT} />
    <g stroke="#9D93A6" strokeWidth={1} opacity={0.6}>{Array.from({ length: 17 }, (_, i) => <path key={`v${i}`} d={`M${104 + i * 9.5} 38 V132`} />)}{Array.from({ length: 10 }, (_, i) => <path key={`h${i}`} d={`M98 ${44 + i * 9.5} H262`} />)}</g>
    <g transform="translate(300 70)"><ellipse cx={0} cy={0} rx={6} ry={3} fill={PLUM} /><ellipse cx={-2} cy={-5} rx={5} ry={2} fill="#fff" stroke={PLUM} strokeWidth={1} /><path d="M-6 2 l-6 6 M0 3 l-2 8 M4 2 l4 7" stroke={PLUM} strokeWidth={1.2} /></g>
    <KasurRendah x={60} y={140} w={130} warna={UNGU} />
  </Ruang>
);
const GantiPopok = () => (
  <Ruang label="Alas ganti di lantai dengan bayi, keranjang popok bersih, krim, dan wadah popok kotor bertutup">
    <rect x={60} y={146} width={150} height={12} rx={6} fill={BIRU} />
    <BayiBaring x={100} y={134} baju={PINK} />
    <Keranjang x={228} y={126} w={52} h={32} />
    {[236, 250, 264].map(x => <rect key={x} x={x} y={114} width={12} height={16} rx={3} fill="#fff" stroke="#D8CCD6" strokeWidth={1.2} />)}
    <rect x={290} y={138} width={16} height={20} rx={4} fill={MADU} /><rect x={292} y={132} width={12} height={7} rx={2} fill={PLUM} />
    <rect x={314} y={122} width={30} height={36} rx={6} fill={HIJAU} /><rect x={310} y={116} width={38} height={8} rx={3} fill={HIJAU_TUA} />
  </Ruang>
);
const SikatCermin = () => (
  <Mandi label="Cermin di atas wastafel, gelas kecil berisi sikat gigi bayi, wajah bayi terlihat di cermin">
    <rect x={120} y={18} width={120} height={70} rx={8} fill={KAYU} /><rect x={127} y={25} width={106} height={56} rx={5} fill="#F4F9FF" />
    <g opacity={0.5}><circle cx={180} cy={56} r={13} fill={KULIT} /><path d="M168 52 Q174 40 190 46" stroke={PLUM} strokeWidth={3} fill="none" /></g>
    <Wastafel x={135} y={100} />
    <rect x={238} y={84} width={18} height={20} rx={4} fill={PINK} /><rect x={244} y={64} width={5} height={24} rx={2} fill={BIRU_TUA} /><rect x={242} y={62} width={9} height={8} rx={2} fill="#fff" />
  </Mandi>
);
const Pispot = () => (
  <Mandi label="Pispot kecil di samping kloset, celana dalam bersih di kait dan lap terlipat">
    <rect x={70} y={96} width={50} height={40} rx={8} fill="#fff" stroke="#C9D8EE" strokeWidth={2} />
    <path d="M62 136 H130 Q128 158 96 158 Q64 158 62 136 Z" fill="#fff" stroke="#C9D8EE" strokeWidth={2} />
    <path d="M170 142 H230 Q228 158 200 158 Q172 158 170 142 Z" fill={BIRU} /><ellipse cx={200} cy={142} rx={30} ry={6} fill={BIRU_TUA} />
    <Kait x={286} y={60} /><path d="M276 76 H304 L300 92 H292 L290 86 L288 92 H280 Z" fill={PINK} />
    <rect x={266} y={140} width={46} height={10} rx={3} fill={KUNING} /><rect x={266} y={130} width={46} height={10} rx={3} fill={MADU} />
  </Mandi>
);
const GantunganBatita = () => (
  <Ruang label="Kait rendah dengan tas kecil dan topi, keranjang sepatu di bawahnya">
    <rect x={70} y={70} width={200} height={10} rx={4} fill={KAYU} />
    <Kait x={110} y={82} /><Kait x={170} y={82} /><Kait x={230} y={82} />
    <rect x={98} y={94} width={30} height={30} rx={8} fill={BIRU} /><path d="M104 96 Q113 86 122 96" stroke={BIRU_TUA} strokeWidth={3} fill="none" />
    <ellipse cx={178} cy={102} rx={22} ry={6} fill={MADU} /><path d="M164 102 Q166 86 178 86 Q190 86 192 102 Z" fill={MADU} />
    <Keranjang x={110} y={130} w={120} h={28} />
    <ellipse cx={140} cy={128} rx={14} ry={6} fill={PINK} /><ellipse cx={170} cy={128} rx={14} ry={6} fill={PINK} />
    <BatasJangkau y={66} />
  </Ruang>
);
const KainTeduh = () => (
  <Bingkai latar={LANGIT} label="Bayi berbaring di kain alas di tempat teduh, mengamati dedaunan">
    <Matahari x={56} y={40} /><Bukit /><Tanah y={164} />
    <g transform="translate(230 62) scale(1.5)">
      <rect x={-5} y={0} width={11} height={58} rx={4} fill={KAYU_TUA} />
      <circle cx={0} cy={-10} r={28} fill={HIJAU} /><circle cx={-22} cy={4} r={20} fill={HIJAU} /><circle cx={22} cy={4} r={20} fill={HIJAU_TUA} />
    </g>
    <ellipse cx={180} cy={172} rx={100} ry={12} fill="#000" opacity={0.08} />
    <rect x={100} y={160} width={150} height={16} rx={6} fill={PINK} />
    <BayiBaring x={150} y={152} />
  </Bingkai>
);
const AyunanBayi = () => (
  <Bingkai latar={LANGIT} label="Bayi duduk di ayunan bayi berpengaman, pelan dan didampingi">
    <Matahari /><Awan x={70} y={40} /><Tanah y={164} />
    <g stroke={KAYU_TUA} strokeWidth={8} strokeLinecap="round"><path d="M100 164 L140 30" /><path d="M260 164 L220 30" /><path d="M136 30 H224" /></g>
    <path d="M164 32 V112 M196 32 V112" stroke={PLUM} strokeWidth={3} />
    <path d="M154 108 H206 V128 Q206 142 180 142 Q154 142 154 128 Z" fill={MADU} />
    <circle cx={180} cy={92} r={11} fill={KULIT} /><rect x={170} y={102} width={20} height={14} rx={6} fill={BIRU} />
    <path d="M170 88 Q176 78 190 84" stroke={PLUM} strokeWidth={3} fill="none" />
  </Bingkai>
);

// ── Phase 56 (The Montessori Baby bab 6) ──────────────────────────────────
const UjiTabung = () => (
  <Ruang label="Tabung tisu toilet: balok kecil masuk ke tabung, bola besar tidak muat">
    <rect x={60} y={150} width={240} height={8} rx={3} fill={KAYU} />
    <g transform="translate(150 70)">
      <rect x={0} y={0} width={44} height={80} rx={4} fill="#E8D3B5" />
      <ellipse cx={22} cy={0} rx={22} ry={7} fill="#C9AE8A" /><ellipse cx={22} cy={0} rx={15} ry={4} fill="#8C6E4E" />
      <path d="M4 26 Q22 32 40 26 M4 52 Q22 58 40 52" stroke="#C9AE8A" strokeWidth={2} fill="none" />
    </g>
    <rect x={163} y={44} width={16} height={16} rx={3} fill={PINK} transform="rotate(12 171 52)" />
    <path d="M171 30 V40" stroke={PLUM} strokeWidth={2.5} strokeLinecap="round" /><path d="M166 36 L171 41 L176 36" stroke={PLUM} strokeWidth={2.5} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    <circle cx={250} cy={122} r={26} fill={BIRU} /><path d="M232 114 Q250 128 268 114" stroke="#fff" strokeWidth={3} fill="none" strokeLinecap="round" />
    <circle cx={100} cy={136} r={8} fill={MADU} /><rect x={80} y={128} width={14} height={14} rx={3} fill={UNGU} />
    <g stroke="#E0418F" strokeWidth={3} strokeLinecap="round"><path d="M86 112 L100 98" /><path d="M86 98 L100 112" /></g>
    <path d="M238 84 L246 92 L262 74" stroke={HIJAU_TUA} strokeWidth={4} fill="none" strokeLinecap="round" strokeLinejoin="round" />
  </Ruang>
);
const PakaianBebas = () => (
  <Ruang label="Bayi merangkak dengan celana pendek, lutut dan kaki terbuka">
    <Karpet x={60} y={164} w={240} h={16} warna="#CDE6D5" />
    <g strokeLinecap="round" fill="none">
      <path d="M150 138 L150 160" stroke={KULIT} strokeWidth={7} />
      <path d="M198 140 L200 160 L222 160" stroke={KULIT} strokeWidth={8} />
      <ellipse cx={180} cy={136} rx={26} ry={14} fill={KUNING} stroke="none" />
      <rect x={190} y={128} width={18} height={18} rx={6} fill={BIRU} stroke="none" />
      <circle cx={136} cy={126} r={13} fill={KULIT} stroke="none" />
      <path d="M128 116 Q140 110 148 120" stroke={PLUM} strokeWidth={3} />
    </g>
    <Bola x={90} y={150} r={10} />
    <g transform="translate(262 60)"><Baju x={0} y={0} warna={PINK} /></g>
    <Kait x={262} y={52} />
  </Ruang>
);
const KarpetLembut = () => (
  <Ruang label="Karpet tebal di area bermain, bayi berdiri berpegangan pada meja rendah">
    <rect x={40} y={150} width={280} height={14} rx={7} fill={PINK} />
    <rect x={46} y={154} width={268} height={4} rx={2} fill="#fff" opacity={0.5} />
    <rect x={170} y={112} width={110} height={10} rx={4} fill={KAYU_TUA} />
    <rect x={178} y={122} width={10} height={28} rx={3} fill={KAYU_TUA} /><rect x={262} y={122} width={10} height={28} rx={3} fill={KAYU_TUA} />
    <BayiBerdiri x={144} y={96} tangan={0} />
    <Balok x={216} y={98} s={14} warna={BIRU} />
  </Ruang>
);
const SuaraLatar = () => (
  <Ruang label="TV dimatikan, orang tua membacakan buku untuk bayi di karpet">
    <rect x={226} y={40} width={110} height={68} rx={6} fill={PLUM} /><rect x={232} y={46} width={98} height={56} rx={3} fill="#3E2735" />
    <rect x={268} y={108} width={26} height={8} fill={PLUM} />
    <rect x={232} y={116} width={98} height={42} rx={4} fill={KAYU} />
    <Karpet x={30} y={164} w={190} h={16} warna={UNGU} />
    <g strokeLinecap="round" fill="none">
      <rect x={72} y={110} width={36} height={46} rx={14} fill={HIJAU} stroke="none" />
      <circle cx={90} cy={98} r={14} fill={KULIT} stroke="none" />
      <path d="M78 92 Q90 82 102 92" stroke={PLUM} strokeWidth={5} />
      <path d="M104 128 L122 132" stroke={KULIT} strokeWidth={7} />
    </g>
    <BukuDepan x={118} y={118} warna={BIRU} w={24} h={28} />
    <BayiDuduk x={168} y={120} baju={KUNING} />
  </Ruang>
);

const PelatihanTersedak = () => (
  <Ruang label="Boneka bayi latihan di atas matras, kotak P3K, dan ponsel berisi nomor darurat">
    <rect x={40} y={128} width={190} height={10} rx={4} fill={KAYU} />
    <path d="M60 138 V170 M210 138 V170" stroke={KAYU_TUA} strokeWidth={5} strokeLinecap="round" />
    <Matras x={62} y={116} w={150} warna={UNGU} />
    <BayiBaring x={100} y={110} baju={BIRU} />
    <KotakP3K x={250} y={118} w={62} h={44} />
    <g transform="translate(262 34)">
      <rect x={0} y={0} width={40} height={66} rx={7} fill={PLUM} /><rect x={4} y={8} width={32} height={46} rx={3} fill="#fff" />
      <path d="M12 22 H28 M12 31 H28 M12 40 H22" stroke={BIRU_TUA} strokeWidth={3} strokeLinecap="round" />
      <circle cx={20} cy={60} r={2.5} fill="#fff" />
    </g>
    <g transform="translate(40 36)">
      <circle cx={24} cy={24} r={24} fill={HIJAU} /><path d="M24 12 V36 M12 24 H36" stroke="#fff" strokeWidth={7} strokeLinecap="round" />
    </g>
  </Ruang>
);

const MandiBayi = () => (
  <Ruang latar="#E8F2FC" label="Bak mandi kecil berisi air sedikit, handuk terbuka, sabun, dan popok yang sudah disiapkan di sebelahnya">
    <path d="M70 104 H210 L198 156 Q196 164 186 164 H94 Q84 164 82 156 Z" fill="#fff" stroke={BIRU_TUA} strokeWidth={3} />
    <path d="M78 126 H202 L198 146 H82 Z" fill={BIRU} opacity={0.6} />
    <BayiBaring x={110} y={128} baju={KULIT} />
    <path d="M118 104 Q140 90 162 104" stroke={KULIT} strokeWidth={6} fill="none" strokeLinecap="round" />
    <rect x={226} y={128} width={96} height={30} rx={6} fill={PINK} /><path d="M232 138 H316" stroke="#fff" strokeWidth={2.5} opacity={0.7} />
    <rect x={236} y={104} width={22} height={22} rx={5} fill={MADU} /><rect x={266} y={108} width={26} height={18} rx={4} fill="#fff" stroke="#D8CCD6" strokeWidth={1.5} />
    <rect x={298} y={98} width={18} height={28} rx={4} fill={HIJAU} />
    <path d="M140 60 Q150 46 160 60 Q150 72 140 60" fill={BIRU_TUA} opacity={0.5} />
  </Ruang>
);
const KeranjangMenyusui = () => (
  <Ruang latar="#EFE9FB" label="Kursi menyusui dan keranjang buku serta mainan kakak di sebelahnya, kakak duduk membaca">
    <rect x={60} y={70} width={100} height={66} rx={22} fill={UNGU} /><rect x={48} y={108} width={124} height={40} rx={16} fill="#B3A0E6" />
    <rect x={60} y={148} width={8} height={12} fill={PLUM} /><rect x={152} y={148} width={8} height={12} fill={PLUM} />
    <Keranjang x={190} y={132} w={60} h={28} />
    <BukuDepan x={196} y={110} warna={BIRU} w={20} h={24} /><BukuDepan x={220} y={114} warna={PINK} w={18} h={20} />
    <circle cx={244} cy={124} r={8} fill={MADU} />
    <g strokeLinecap="round" fill="none">
      <rect x={272} y={118} width={30} height={34} rx={12} fill={HIJAU} stroke="none" />
      <circle cx={287} cy={104} r={13} fill={KULIT} stroke="none" />
      <path d="M276 98 Q287 88 298 98" stroke={PLUM} strokeWidth={4} />
      <path d="M274 158 H304" stroke={KULIT} strokeWidth={7} />
    </g>
    <BukuDepan x={276} y={124} warna={KUNING} w={22} h={18} />
  </Ruang>
);

/** id butir → ilustrasi. */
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
  d1: AreaKerjaDapur, d2: AlatDapurAnak, d3: KomporDiawasi, d4: PiringTerjangkau, d5: AirMinum, d6: AlatBersih, d7: MakanSemeja,
  d8: LaciCamilan, d9: TataMeja, d10: MenemaniDapur, d11: KalenderJam, d12: PotRempah, d13: Kompos,
  t1: KasurLantai, t2: LampuMalam, t3: MejaSamping, t4: SelimutRapi, t5: KursiNyaman, t6: KamarTenang, t7: PerabotRingan, t8: KasurPojok, t9: KetukPintu,
  p1: GantungRendah, p2: KeranjangLabel, p3: CucianKotor, p4: SetPadu, p5: BangkuPakaian, p6: CerminBadan, p7: SesuaiCuaca,
  m1: PijakanWastafel, m2: KaitHanduk, m3: CerminMandi, m4: WadahMandi, m5: SabunLap, m6: MainanMandi, m7: SampahKecil, m9: BersihMandi,
  a1: RakBertingkat, a2: WadahKunci, a3: SudutSendiri, a4: AreaMasing, a5: WarnaMasing,
  // Phase 52 (bayi & batita)
  s15: AreaAman, s16: KabelTirai, s17: LantaiLapang,
  k18: AlasGerak, k19: CerminAlas, k20: MainanGantung, k21: RakPilihan, k22: KeranjangBuku, k23: BerdiriBerpegangan,
  k24: GambarRendah, k25: MainanDorong, k26: AlatPanjat,
  d14: MejaMakanRendah, d15: LaciPiring, d16: KeranjangDapur,
  t10: TidurAmanKamar, t11: KasurLantai, t12: KursiMenyusui, t13: RakKamar, t14: KasaNyamuk,
  p8: GantiPopok, p9: BangkuPakaian, m10: SikatCermin, m11: Pispot, m12: PijakanWastafel,
  r9: GantunganBatita, o12: KainTeduh, o13: AyunanBayi,
  s18: UjiTabung, p10: PakaianBebas, k27: KarpetLembut, k28: SuaraLatar,
  s19: PelatihanTersedak, m13: MandiBayi, a6: KeranjangMenyusui,
};

/** Daftar keamanan Phase 27 (tahap di bawah 3 thn, id x0…): dikenali lewat judulnya. */
const ILUSTRASI_JUDUL: Record<string, React.FC> = {
  'Pastikan tempat tidur bayi aman: telentang, kasur keras, area kosong': TidurAman,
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
