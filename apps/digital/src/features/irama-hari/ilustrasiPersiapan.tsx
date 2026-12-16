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

/** id butir → ilustrasi. Butir lain belum punya gambar (menyusul per ruangan). */
const ILUSTRASI: Record<string, React.FC> = {
  o1: Taman, o2: Teduh, o3: PerlindunganLuar, o4: Balkon, o5: Lapang, o6: KotakPasir,
  o7: Kebun, o8: Perkakas, o9: Seimbang, o10: AmatiAlam, o11: Pertukangan,
  m8: PanduanToilet,
};

export function adaIlustrasi(id: string): boolean { return id in ILUSTRASI; }

export default function IlustrasiPersiapan({ id }: { id: string }) {
  const G = ILUSTRASI[id];
  return G ? <G /> : null;
}
