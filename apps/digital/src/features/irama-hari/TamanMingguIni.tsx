// =============================================================
// TamanMingguIni — kartu "Taman minggu ini" + statistik Ajak Main & Wawasan Tumbuh.
// Phase 38: dipindah dari Kelola › Perjalanan ke halaman Profil Anak (di atas "Akhir-akhir ini").
// Isi & sumber data tidak berubah: centang Kebiasaan Baik per nilai (titik = hari ditandai)
// + rekap Ajak Main / Wawasan Tumbuh per domain (minggu ini, Senin–Minggu).
// INVARIANT: tanpa skor/streak; bunga tak pernah layu (mekar / istirahat). Copy DRAFT → Fitri.
// =============================================================
import React, { useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import type { CentangKebiasaan } from '@studiva/shared';
import type { NilaiAkar } from '../akar-keluarga/content';
import { BUNGA_DARI_NAMA } from '../akar-keluarga/registryBunga';
import BungaNilai from '../../components/BungaNilai';
import { useLearningStrategies } from '../../context/LearningStrategiesContext';
import { useKnowledgeLibrary } from '../../context/KnowledgeLibraryContext';
import { idNilai } from './dayPlanData';
import { localISO } from './rencanaData';
import { hitungRekapMinggu } from './rekapMinggu';
import type { RekapDomain } from './rekapMinggu';

const RUTE_NILAI = '/dashboard/tier2/bekal?tab=kebiasaan-baik';
const BULAN = ['JAN', 'FEB', 'MAR', 'APR', 'MEI', 'JUN', 'JUL', 'AGU', 'SEP', 'OKT', 'NOV', 'DES'];

// Warna bunga nilai (kelopak) untuk titik hari.
const warnaNilai = (n: NilaiAkar) => {
  const w = BUNGA_DARI_NAMA.get(n)?.warnaPetal ?? '#F8B9D4';
  // Phase 38: tanpa bingkai latar; titik hari memakai warna kelopak bunganya.
  return { petal: w };
};

const TILE = {
  main: { nama: 'Ajak Main', unit: 'kegiatan', soft: '#FDE9F2', ink: '#D2559A', seg: ['#D2559A', '#F38DBB', '#F8B9D4', '#FBD3E4'] },
  wawasan: { nama: 'Wawasan Tumbuh', unit: 'bacaan', soft: '#F0EAFB', ink: '#7B5BB8', seg: ['#7B5BB8', '#A88BDE', '#CDBDF0', '#E3D9F7'] },
};

// ─── 1. Taman minggu ini ─────────────────────────────────────────────────────

function TileAktivitas({ jenis, jumlah, domain }: { jenis: keyof typeof TILE; jumlah: number; domain: RekapDomain[] }) {
  const t = TILE[jenis];
  return (
    <div className="rounded-[20px] px-[18px] py-4" style={{ background: t.soft }}>
      <div className="flex items-center gap-3.5">
        <div className="min-w-[34px] text-center font-fredoka text-[34px] font-bold leading-none" style={{ color: t.ink }}>{jumlah}</div>
        <div className="min-w-0 flex-1">
          <div className="font-nunito text-[15px] font-extrabold text-pekat">{t.nama}</div>
          <div className="font-nunito text-[13px] font-semibold text-[#8A5A74]">
            {jumlah > 0 ? `${t.unit} · ${domain.length} domain` : `belum ada ${t.unit} yang ditandai`}
          </div>
        </div>
      </div>
      {domain.length > 0 && (
        <>
          <div className="mt-3 flex h-2 gap-[3px] overflow-hidden rounded-full" aria-hidden>
            {domain.map((d, i) => <span key={d.label} style={{ flex: d.jumlah, background: t.seg[Math.min(i, t.seg.length - 1)] }} />)}
          </div>
          <div className="mt-2.5 flex flex-wrap gap-1.5">
            {domain.map((d, i) => (
              <span key={d.label} title={d.judul.join(', ')} className="flex items-center gap-1.5 rounded-full bg-white px-2.5 py-[5px] font-nunito text-[12.5px] font-extrabold text-pekat">
                <span className="h-2 w-2 rounded-full" style={{ background: t.seg[Math.min(i, t.seg.length - 1)] }} />{d.label}
                <span style={{ color: t.ink }}>{d.jumlah}</span>
              </span>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

export default function TamanMingguIni({ idAnak, nama, nilaiFokus, centangKebiasaan, onKeIrama }: {
  idAnak: string;
  nama: string;
  nilaiFokus: readonly NilaiAkar[];
  centangKebiasaan: CentangKebiasaan;
  onKeIrama?: () => void;
}) {
  const navigate = useNavigate();
  const hariIniISO = localISO(new Date());
  const { publishedActivities } = useLearningStrategies();
  const { publishedCards } = useKnowledgeLibrary();
  const rekap = useMemo(() => hitungRekapMinggu({
    idAnak, hariIni: hariIniISO, nilaiFokus, centang: centangKebiasaan, kegiatan: publishedActivities, kartu: publishedCards,
  }), [idAnak, hariIniISO, nilaiFokus, centangKebiasaan, publishedActivities, publishedCards]);
  const rentang = (() => {
    const [, m1, d1] = rekap.dari.split('-').map(Number); const [, m2, d2] = rekap.sampai.split('-').map(Number);
    return m1 === m2 ? `${d1} – ${d2} ${BULAN[m2 - 1]}` : `${d1} ${BULAN[m1 - 1]} – ${d2} ${BULAN[m2 - 1]}`;
  })();

  return (
      <section aria-label="Taman minggu ini" className="grid h-full content-start gap-[22px] rounded-[28px] border-[1.5px] border-[#F6E6EE] bg-white px-[26px] py-6"
        style={{ gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,320px),1fr))' }}>
        <div className="flex min-w-0 flex-col">
          <div className="flex flex-wrap items-baseline justify-between gap-3">
            <div>
              <div className="font-nunito text-[12px] font-extrabold tracking-[1.6px] text-[#B48DA3]">{rentang}</div>
              <h2 className="m-0 mt-0.5 font-fredoka text-[26px] font-bold text-pekat">Taman minggu ini</h2>
            </div>
            <button type="button" onClick={() => navigate(RUTE_NILAI)} className="font-nunito text-[13.5px] font-extrabold text-rekah-tua hover:text-rekah">
              {nilaiFokus.length ? 'Ubah nilai →' : 'Pilih nilai →'}
            </button>
          </div>
          {nilaiFokus.length === 0 ? (
            <div className="mt-3.5 rounded-[20px] border-[1.5px] border-dashed border-[#F2DDE7] px-4 py-5 text-center">
              <p className="m-0 font-nunito text-[14px] font-bold leading-relaxed text-[#8A5A74]">
                Pilih nilai yang ingin kalian tumbuhkan bersama {nama}. Kebiasaan Baik dan saran Rekah akan mengikuti arah ini.
              </p>
              <button type="button" onClick={() => navigate(RUTE_NILAI)} className="mt-3 min-h-[44px] rounded-full bg-rekah px-5 font-nunito text-[14px] font-extrabold text-white hover:bg-[#D2559A]">Pilih nilai keluarga</button>
            </div>
          ) : (
            <>
              {/* Phase 38: bunga seragam, berjajar mendatar; digeser ke samping bila nilainya banyak. */}
              <div className="-mx-1 mt-3.5 flex items-start gap-2 overflow-x-auto px-1 pb-2" role="list">
                {rekap.kebiasaan.map(k => {
                  const w = warnaNilai(k.nilai);
                  return (
                    <div key={k.nilai} role="listitem" className="flex w-[92px] flex-none flex-col items-center gap-2 py-1">
                      <div className="flex h-[52px] w-[52px] items-end justify-center" aria-hidden>
                        <BungaNilai value={idNilai(k.nilai)} state={k.hari > 0 ? 'mekar' : 'istirahat'} size={52} />
                      </div>
                      <div className="flex min-h-[34px] items-center text-center font-nunito text-[13.5px] font-extrabold leading-tight text-pekat">{k.nilai}</div>
                      <div className="flex gap-[4px]" title={`${k.hari} dari 7 hari`} aria-label={`${k.nilai}: ${k.hari} dari 7 hari`}>
                        {/* Titik yang belum ditandai tampil seragam (hari lalu, hari ini, maupun yang belum tiba). */}
                        {k.perHari.map((on, i) => (
                          <span key={i} className="h-[8px] w-[8px] rounded-full" style={{ background: on ? w.petal : '#fff', boxShadow: on ? 'none' : `inset 0 0 0 1.5px ${w.petal}` }} />
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
              <div className="mt-2.5 font-nunito text-[12.5px] font-bold text-[#B48DA3]">Tiap titik = satu hari kamu menandainya</div>
            </>
          )}
        </div>

        <div className="flex flex-col justify-center gap-2.5">
          <TileAktivitas jenis="main" jumlah={rekap.main.jumlah} domain={rekap.main.domain} />
          <TileAktivitas jenis="wawasan" jumlah={rekap.wawasan.jumlah} domain={rekap.wawasan.domain} />
          {onKeIrama && (
            <button type="button" onClick={onKeIrama} className="mt-0.5 self-start font-nunito text-[13.5px] font-extrabold text-rekah-tua hover:text-rekah">Buka Irama Keseharian →</button>
          )}
        </div>
      </section>
  );
}
