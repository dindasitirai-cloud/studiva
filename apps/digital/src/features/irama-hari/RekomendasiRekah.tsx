import React, { useMemo, useState } from 'react';
import { Sparkles, Heart, BookOpen, ChevronRight, X, Info } from 'lucide-react';
import { useKehidupanStore, usePetaStore, useParameterPenyesuaian, tagsDariPeta } from './kehidupanData';
import { useChildProfile } from '../beranda-usia/useChildProfile';
import { useLearningStrategies } from '../../context/LearningStrategiesContext';
import { useKnowledgeLibrary } from '../../context/KnowledgeLibraryContext';
import { kurasiMainBersama, kurasiWawasan, domainMinat } from './kurasiPapan';
import { alergenHindariDariPeta, bahasaRumahDariPeta } from './kontenMetadata';
import { localISO } from './rencanaData';
import type { TagPenyesuaian } from './kehidupanData';
import JadwalkanKegiatanModal from '../beranda/komponen/JadwalkanKegiatanModal';

// =============================================================
// RekomendasiRekah — saran Temani & Bekal yang menyesuaikan keadaan keluarga.
// Dipakai di "Untukmu hari ini" (tab Kehidupan Keluarga) & Beranda (Fondasi).
// Difilter berdasarkan tag konteks yang sedang aktif; fallback ke umum.
// STATUS COPY: DRAFT — menunggu tinjauan Psikolog Fitri Effendy.
// =============================================================

type Src = 'temani' | 'bekal';
const SRC: Record<Src, { soft: string; ink: string; label: string; cta: string }> = {
  temani: { soft: '#FCE3EE', ink: '#D2559A', label: 'TEMANI', cta: 'Jadwalkan' },
  bekal: { soft: '#E4EFFD', ink: '#5F84E6', label: 'BEKAL', cta: 'Buka di Bekal' },
};
interface RekItem { src: Src; tag: TagPenyesuaian; title: string; meta: string; desc: string; why: string; to: string }
const REK_ITEMS: RekItem[] = [
  { src: 'temani', tag: 'tidur', title: 'Ritual tenang sebelum tidur', meta: 'malam', desc: 'Redupkan lampu, satu lagu, satu cerita.', why: 'Karena tidur malam sedang terganggu.', to: '/dashboard/tier2/temani' },
  { src: 'bekal', tag: 'tidur', title: 'Tidur yang berubah di usia ini', meta: '3 mnt', desc: 'Menjawab kondisi tidur yang kamu catat.', why: 'Karena tidur malam sedang terganggu.', to: '/dashboard/tier2/bekal' },
  { src: 'temani', tag: 'kembali_kerja', title: '15 menit main tanpa layar', meta: 'sore', desc: 'Menambah waktu bersama yang berarti.', why: 'Karena waktu bersama sedang berubah.', to: '/dashboard/tier2/temani' },
  { src: 'bekal', tag: 'kembali_kerja', title: 'Kenapa waktu bersama itu penting', meta: '4 mnt', desc: 'Kualitas lebih berarti daripada durasi.', why: 'Karena waktu bersama sedang berubah.', to: '/dashboard/tier2/bekal' },
  { src: 'temani', tag: 'energi_caregiver', title: 'Jeda singkat untukmu', meta: 'kapan saja', desc: 'Satu kegiatan menenangkan 5 menit.', why: 'Karena energimu sedang terbatas.', to: '/dashboard/tier2/temani' },
  { src: 'bekal', tag: 'energi_caregiver', title: 'Mengisi ulang energi pengasuh', meta: '3 mnt', desc: 'Merawat diri bukan egois.', why: 'Karena energimu sedang terbatas.', to: '/dashboard/tier2/bekal' },
  { src: 'temani', tag: 'kurang_nyaman', title: 'Dekat & menenangkan', meta: 'kapan saja', desc: 'Pelukan, suara lembut, aktivitas ringan.', why: 'Karena anak sedang kurang nyaman.', to: '/dashboard/tier2/temani' },
  { src: 'bekal', tag: 'kurang_nyaman', title: 'Menemani anak yang kurang nyaman', meta: '3 mnt', desc: 'Rasa aman dulu sebelum yang lain.', why: 'Karena anak sedang kurang nyaman.', to: '/dashboard/tier2/bekal' },
  { src: 'temani', tag: 'transisi', title: 'Aba-aba sebelum pindah kegiatan', meta: 'siang', desc: 'Beri "dua menit lagi" agar lebih mulus.', why: 'Karena perpindahan kegiatan sedang sulit.', to: '/dashboard/tier2/temani' },
  { src: 'bekal', tag: 'transisi', title: 'Transisi yang lebih mulus', meta: '2 mnt', desc: 'Pilihan kecil menumbuhkan rasa kendali.', why: 'Karena perpindahan kegiatan sedang sulit.', to: '/dashboard/tier2/bekal' },
  { src: 'temani', tag: 'perubahan_ritme', title: 'Jaga satu ritual tetap', meta: 'malam', desc: 'Satu hal yang sama jadi jangkar.', why: 'Karena ritme keluarga sedang berubah.', to: '/dashboard/tier2/temani' },
  { src: 'bekal', tag: 'perubahan_ritme', title: 'Saat ritme keluarga berubah', meta: '3 mnt', desc: 'Menjaga rasa aman di tengah perubahan.', why: 'Karena ritme keluarga sedang berubah.', to: '/dashboard/tier2/bekal' },
];

// Phase 38: dua kategori.
//   Temani — saran kebiasaan bersama yang berangkat dari Kehidupan Keluarga (keadaan yang sedang berubah
//            + jawaban peta keluarga).
//   Bekal  — isi Bekal nyata (Ajak Main, Wawasan Tumbuh) yang dipilih dari Kehidupan Keluarga DAN usia anak
//            (kurasi yang sama dengan saran Rekah di papan Irama Keseharian).
type Kategori = 'temani' | 'bekal';
interface Kartu { kunci: string; src: Src; title: string; meta: string; desc: string; why: string; to: string }

const BASE_BEKAL = '/dashboard/tier2/bekal';
const tambahHariISO = (iso: string, n: number) => { const d = new Date(`${iso}T12:00:00`); d.setDate(d.getDate() + n); return localISO(d); };

export default function RekomendasiRekah({ idAnak, aktif, onBuka }: { idAnak: string; aktif?: readonly { tag: TagPenyesuaian }[]; onBuka?: (to: string) => void }) {
  const store = useKehidupanStore(idAnak);
  const peta = usePetaStore(idAnak);
  const param = useParameterPenyesuaian(idAnak);
  const { usiaBulan } = useChildProfile();
  const { publishedActivities } = useLearningStrategies();
  const { publishedCards } = useKnowledgeLibrary();

  // Keadaan keluarga = yang sedang berubah + tag dari jawaban peta keluarga.
  const sumberAktif = aktif ?? store.aktif;
  const activeTags = new Set<TagPenyesuaian>([...sumberAktif.map(k => k.tag), ...tagsDariPeta(peta.jawaban)]);

  // ── Temani: dari Kehidupan Keluarga ──
  const temaniCocok = REK_ITEMS.filter(it => it.src === 'temani' && activeTags.has(it.tag));
  const temani: Kartu[] = (temaniCocok.length > 0 ? temaniCocok : REK_ITEMS.filter(it => it.src === 'temani'))
    .map(it => ({ kunci: `t:${it.title}`, src: 'temani', title: it.title, meta: it.meta, desc: it.desc, why: temaniCocok.length > 0 ? it.why : 'Saran umum, sambil Rekah mengenal keluargamu.', to: it.to }));

  // ── Bekal: dari Kehidupan Keluarga + usia anak ──
  const petaMain = peta.jawaban['a_main'] ?? [];
  const kunciPeta = JSON.stringify([petaMain, peta.jawaban['a_alergi'] ?? [], peta.jawaban['c_bahasa'] ?? []]);
  const kunciParam = JSON.stringify(param);
  const bekal = useMemo<Kartu[]>(() => {
    if (usiaBulan == null) return [];
    const hariIni = localISO(new Date());
    const minat = domainMinat(petaMain);
    const hindariAlergen = alergenHindariDariPeta(peta.jawaban);
    const dwibahasa = bahasaRumahDariPeta(peta.jawaban).dwibahasa;
    const sudah = new Set<string>();
    const out: Kartu[] = [];
    // Hari ini dan besok → paling banyak dua Ajak Main dan dua Wawasan Tumbuh, tanpa dobel.
    for (const n of [0, 1]) {
      const tanggal = tambahHariISO(hariIni, n);
      const main = kurasiMainBersama({ idAnak, tanggal, usiaBulan, kegiatan: publishedActivities, diamati: new Set(), minat, minatLabel: petaMain, param, hindariAlergen, dwibahasa, sudahAda: sudah })[0];
      if (main) {
        sudah.add(main.t.trim().toLowerCase());
        const a = publishedActivities.find(x => `rk-${x.id}` === main.id);
        out.push({ kunci: `b:${main.id}`, src: 'bekal', title: main.t, meta: a?.durasiMenit ? `AJAK MAIN · ${a.durasiMenit} mnt` : 'AJAK MAIN', desc: a?.tujuan || a?.deskripsi || '', why: main.alasan ?? 'Dipilih Rekah sesuai usia anak.', to: `${BASE_BEKAL}?tab=ajak-main` });
      }
      const wt = kurasiWawasan({ idAnak, tanggal, usiaBulan, kartu: publishedCards, diamati: new Set(), param, sudahAda: sudah })[0];
      if (wt) {
        sudah.add(wt.item.t.trim().toLowerCase());
        const c = publishedCards.find(x => `rk-wt-${x.id}` === wt.item.id);
        out.push({ kunci: `b:${wt.item.id}`, src: 'bekal', title: wt.item.t, meta: 'WAWASAN TUMBUH · bacaan', desc: typeof c?.summary === 'string' ? c.summary : (c?.summary?.terjadi ?? ''), why: wt.item.alasan ?? 'Dipilih Rekah sesuai usia anak.', to: `${BASE_BEKAL}?tab=wawasan-tumbuh` });
      }
    }
    return out;
  }, [idAnak, usiaBulan, publishedActivities, publishedCards, kunciPeta, kunciParam]); // eslint-disable-line react-hooks/exhaustive-deps

  const [kategori, setKategori] = useState<Kategori>('bekal');
  const pool = kategori === 'temani' ? temani : bekal;
  const [dismissed, setDismissed] = useState<Set<string>>(new Set());
  const [active, setActive] = useState(0);
  const [modalOpen, setModalOpen] = useState(false);
  const [modalNama, setModalNama] = useState('');

  const visible = pool.filter(it => !dismissed.has(it.kunci));
  const idx = visible.length ? ((active % visible.length) + visible.length) % visible.length : 0;
  const it = visible[idx] ?? null;
  const s = SRC[kategori];

  const pilihKategori = (k: Kategori) => { setKategori(k); setActive(0); };
  const dismiss = () => { if (!it) return; setDismissed(prev => new Set(prev).add(it.kunci)); setActive(0); };
  const next = () => { if (visible.length) setActive(a => a + 1); };
  const jadwalkan = (judul: string) => { setModalNama(judul); setModalOpen(true); };
  const ket = kategori === 'temani'
    ? (temaniCocok.length > 0 ? 'Menyesuaikan keadaan keluargamu.' : 'Saran lembut untuk hari ini.')
    : 'Dari Bekal, dipilih sesuai keadaan keluarga dan usia anak.';

  return (
    <div style={{ background: '#fff', border: '1px solid #F6E6EE', borderRadius: 20, padding: '16px 16px 14px' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10 }}>
        <span style={{ fontFamily: 'Nunito, sans-serif', fontWeight: 800, fontSize: 10.5, letterSpacing: '1px', textTransform: 'uppercase', color: '#D2559A' }}>Rekomendasi dari Rekah</span>
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4, fontFamily: 'Nunito, sans-serif', fontWeight: 800, fontSize: 9.5, color: '#7B5BB8', background: '#EFE9FB', borderRadius: 999, padding: '2px 8px' }}><Sparkles size={11} strokeWidth={2.2} /> AI</span>
      </div>

      {/* Kategori: Temani · Bekal */}
      <div role="tablist" aria-label="Kategori rekomendasi" style={{ display: 'flex', gap: 4, marginTop: 10, padding: 4, borderRadius: 999, background: '#FBEAF2' }}>
        {(['bekal', 'temani'] as const).map(k => {
          const on = kategori === k;
          return (
            <button key={k} type="button" role="tab" aria-selected={on} onClick={() => pilihKategori(k)}
              style={{ flex: 1, minHeight: 34, borderRadius: 999, border: 'none', cursor: 'pointer', background: on ? SRC[k].ink : 'transparent', color: on ? '#fff' : '#8A5A74', fontFamily: 'Nunito, sans-serif', fontWeight: 800, fontSize: 13, transition: 'background .18s, color .18s' }}>
              {k === 'temani' ? 'Temani' : 'Bekal'}
            </button>
          );
        })}
      </div>
      <p style={{ fontFamily: 'Nunito, sans-serif', fontWeight: 600, fontSize: 11.5, color: '#8A5A74', margin: '8px 0 0', lineHeight: 1.45 }}>{ket}</p>

      {it ? (
        <div style={{ marginTop: 12 }}>
          <div style={{ background: s.soft, borderRadius: 16, padding: '14px 15px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 9 }}>
              <span style={{ width: 34, height: 34, flexShrink: 0, borderRadius: 10, background: '#fff', display: 'grid', placeItems: 'center' }}>
                {it.src === 'temani' ? <Heart size={17} strokeWidth={2} color={s.ink} /> : <BookOpen size={17} strokeWidth={2} color={s.ink} />}
              </span>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 1, minWidth: 0 }}>
                <span style={{ fontFamily: 'Nunito, sans-serif', fontWeight: 800, fontSize: 10.5, letterSpacing: '.6px', color: s.ink }}>{it.src === 'temani' ? `${s.label} · ${it.meta}` : it.meta}</span>
                <span style={{ fontFamily: 'Nunito, sans-serif', fontWeight: 700, fontSize: 11, color: '#8A5A74' }}>{idx + 1} dari {visible.length}</span>
              </div>
            </div>
            <div style={{ fontFamily: 'Fredoka, sans-serif', fontWeight: 600, fontSize: 16, color: '#6E3B57', margin: '10px 0 2px' }}>{it.title}</div>
            {it.desc && <div style={{ fontFamily: 'Nunito, sans-serif', fontWeight: 600, fontSize: 12.5, color: '#7d6b73', lineHeight: 1.45, display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>{it.desc}</div>}
            <div style={{ display: 'flex', gap: 7, alignItems: 'flex-start', marginTop: 10, background: 'rgba(255,255,255,.6)', borderRadius: 10, padding: '8px 10px' }}>
              <Info size={13} strokeWidth={2.4} color={s.ink} style={{ flexShrink: 0, marginTop: 1 }} />
              <span style={{ fontFamily: 'Nunito, sans-serif', fontWeight: 700, fontSize: 11.5, color: '#6E3B57', lineHeight: 1.4 }}>{it.why}</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 12, flexWrap: 'wrap' }}>
              <button type="button" onClick={() => (it.src === 'temani' ? jadwalkan(it.title) : onBuka?.(it.to))}
                style={{ display: 'inline-flex', alignItems: 'center', gap: 6, background: s.ink, color: '#fff', border: 'none', borderRadius: 999, padding: '8px 15px', fontFamily: 'Nunito, sans-serif', fontWeight: 800, fontSize: 12.5, cursor: 'pointer' }}>
                {s.cta} <ChevronRight size={14} strokeWidth={2.8} />
              </button>
              <button type="button" onClick={dismiss} aria-label="Tidak sekarang" title="Tidak sekarang"
                style={{ width: 36, height: 36, borderRadius: '50%', background: '#fff', border: '1.5px solid #F2DDE7', cursor: 'pointer', display: 'grid', placeItems: 'center' }}><X size={16} strokeWidth={2.6} color="#B0708E" /></button>
              {visible.length > 1 && (
                <button type="button" onClick={next}
                  style={{ marginLeft: 'auto', display: 'inline-flex', alignItems: 'center', gap: 4, minHeight: 36, background: '#fff', border: '1.5px solid #F2DDE7', borderRadius: 999, padding: '6px 10px 6px 13px', cursor: 'pointer', fontFamily: 'Nunito, sans-serif', fontWeight: 800, fontSize: 12.5, color: '#8A5A74', whiteSpace: 'nowrap' }}>
                  Saran lainnya <ChevronRight size={15} strokeWidth={2.6} />
                </button>
              )}
            </div>
          </div>
          <div style={{ display: 'flex', gap: 5, justifyContent: 'center', marginTop: 10 }}>
            {visible.map((v, vi) => (<span key={v.kunci} style={{ display: 'block', height: 6, width: vi === idx ? 18 : 6, borderRadius: 999, background: vi === idx ? '#F06BA8' : '#F4CFE0', transition: 'width .2s' }} />))}
          </div>
        </div>
      ) : (
        <div style={{ marginTop: 12, background: '#FFFAF5', border: '1px dashed #F2DDE7', borderRadius: 16, padding: '18px', textAlign: 'center' }}>
          <div style={{ fontFamily: 'Fredoka, sans-serif', fontWeight: 600, fontSize: 14, color: '#6E3B57' }}>{pool.length === 0 ? 'Belum ada yang cocok' : 'Sudah semua untuk sekarang'}</div>
          <div style={{ fontFamily: 'Nunito, sans-serif', fontWeight: 600, fontSize: 12, color: '#8A5A74', marginTop: 2 }}>{pool.length === 0 ? 'Isi Kehidupan Keluarga dan usia anak agar Rekah bisa memilih.' : 'Rekomendasi lain bisa kamu lihat kapan saja.'}</div>
        </div>
      )}

      <JadwalkanKegiatanModal open={modalOpen} namaKegiatan={modalNama} onClose={() => setModalOpen(false)} onSimpan={() => setModalOpen(false)} />
    </div>
  );
}
