import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAnakAktif } from '../../context/AnakContext';
import { useDashboardTier2 } from '../../context/DashboardTier2Context';
import { useAkarStateSync } from '../../features/akar-keluarga/state';
import type { NilaiAkar } from '../../features/akar-keluarga/content';
import { useChildProfile } from '../../features/beranda-usia/useChildProfile';
import { formatUsia } from '../../types/anak';
import HeroGarden from './komponen/HeroGarden';
import BerandaHP from './komponen/BerandaHP';
import KenalanFitur from './komponen/KenalanFitur';
import CekSeminggu from './komponen/CekSeminggu';
import { KartuSituasional } from '../irama-hari/KelolaHub';
import { useIramaKatalog, situasionalUntuk } from '../irama-hari/iramaKatalog';
import { buatMekar } from '../irama-hari/dayPlanData';
import { useCentangKebiasaan } from '../irama-hari/useCentangKebiasaan';
import RencanaHariIni from './komponen/RencanaHariIni';
import { useAgendaRingkas } from '../irama-hari/agendaRingkas';
import RekomendasiRekah from '../irama-hari/RekomendasiRekah';
import SampulJurnal from '../temani/SampulJurnal';
import ForumShortcut from './komponen/ForumShortcut';
import type { ForumPeek } from './komponen/ForumShortcut';
import KonsultasiOnlineCTA from './komponen/KonsultasiOnlineCTA';
import YangBaruDiRekah from './komponen/YangBaruDiRekah';
import AjakanMingguIni from '../bantu/AjakanMingguIni';
import { plant, Tanaman } from './komponen/plant';
import { MOCK_PERAN, MOCK_NAMA_ANAK, MOCK_KONSULTASI } from '../../content/beranda-mock';
import { useRingkasanPapanHari } from '../irama-hari/ringkasanPapanHari';
import { localISO } from '../irama-hari/rencanaData';
import { SAPAAN, BERANDA_HP } from '../../content/beranda-copy';
import type { Waktu } from '../../content/beranda-copy';

// Beranda — desain design_handoff_beranda diterapkan (high-fidelity), memakai
// data/hook/rute yang sudah ada (profil anak, nilai fokus, Ajak Main/Wawasan sesuai
// usia, forum, WhatsApp konsultasi). Copy final dari handoff.
// Versi sebelumnya disimpan di BerandaPage.legacy.tsx (tidak dirute).

function deteksiWaktu(): Waktu {
  const h = new Date().getHours();
  if (h < 11) return 'pagi';
  if (h < 18) return 'sore';
  return 'malam';
}
export default function BerandaPage() {
  const navigate = useNavigate();
  const { anak } = useAnakAktif();
  const idAnak = anak.id;
  const { threads } = useDashboardTier2();
  const [akarState] = useAkarStateSync(idAnak);
  const nilaiFokus = akarState.nilai as NilaiAkar[];
  const { profile, usiaBulan } = useChildProfile();

  const peran = MOCK_PERAN;
  const waktu = deteksiWaktu();
  const sapaan = SAPAAN[peran][waktu];
  const namaAnak = anak.namaAnak || profile.namaAnak || MOCK_NAMA_ANAK;
  const usiaTeks = formatUsia(usiaBulan);
  const inisial = (namaAnak.replace(/\s+/g, '').slice(0, 2) || 'AA').toUpperCase();

  // Rencana hari ini = ringkasan papan Kelola hari ini (Phase 21E) — isi & status sama
  // dengan Irama Keseharian: kebiasaan rutin, tambahanmu, saran Rekah (Ajak Main · Wawasan
  // Tumbuh · Temani), dan Untuk dikelola. Tanpa seed tiruan & tanpa status palsu.
  const papan = useRingkasanPapanHari(idAnak, localISO(new Date()), nilaiFokus);
  const agendaRingkas = useAgendaRingkas(idAnak);

  const forumPeek: ForumPeek[] = threads
    .filter(t => t.privasi !== 'privat' && t.status === 'aktif')
    .slice(0, 8) // Beranda desktop: kartu Tanya jawab bisa digulir bila pertanyaannya banyak
    .map(t => ({ title: t.title, balasan: t.replies.length, privasi: t.privasi, isSupportRequest: t.isSupportRequest }));

  // Phase 38 — Kebiasaan situasional di Beranda HP (kartu & data yang sama dengan Kelola).
  const katalogIrama = useIramaKatalog();
  const situFokus = React.useMemo(() => situasionalUntuk(usiaBulan ?? 0, new Set(nilaiFokus), katalogIrama), [usiaBulan, nilaiFokus, katalogIrama]);
  const centang = useCentangKebiasaan(idAnak);
  const mekarDari = React.useMemo(() => buatMekar(centang.centangKebiasaan), [centang.centangKebiasaan]);

  const keBantu = () => navigate('/dashboard/tier2/bantu');
  // Phase 46 — satu ajakan kedekatan per minggu (Bantu › Saya ingin… › Lebih dekat dengan anak).
  const ajakan = (
    <AjakanMingguIni idAnak={idAnak} nama={namaAnak} usiaBulan={usiaBulan ?? null} nilaiFokus={nilaiFokus ?? []}
      tanggal={localISO(new Date())} onLihatPanduan={() => navigate('/dashboard/tier2/bantu?situasi=lebih_dekat')}
      onAmati={() => navigate('/dashboard/tier2/kelola?tab=jurnal&amati=1')} />
  );
  const hrefKonsultasi = `https://wa.me/${MOCK_KONSULTASI.nomorWhatsapp}?text=${encodeURIComponent(MOCK_KONSULTASI.pesanAwal)}`;

  return (
    <div style={{ background: '#FFF3E6' }} className="-mx-5 sm:-mx-8 px-5 sm:px-[38px] pt-[30px] pb-11 min-h-screen">
      {/* Phase 38 — perkenalan fitur pilihan onboarding & cek hari ke-7 "coba seminggu" (HP dan desktop). */}
      <KenalanFitur key={`kenalan-${idAnak}`} idAnak={idAnak} onBuka={(to) => navigate(to)} />
      <CekSeminggu key={`cek-${idAnak}`} idAnak={idAnak} tanggal={localISO(new Date())} />

      {/* Phase 38 — Beranda versi HP (di bawah lg). Desktop di blok `hidden lg:block` tidak berubah. */}
      <div className="lg:hidden">
        <BerandaHP
          baris1={sapaan.baris1} namaAnak={namaAnak} usiaTeks={usiaTeks} inisial={inisial}
          idAnak={idAnak} tanggal={localISO(new Date())} rencana={{ items: papan.items, status: papan.status, agenda: agendaRingkas }}
          bawahRencana={<><KartuSituasional situFokus={situFokus} centangHari={centang.centangKebiasaan[centang.tanggalHariIni] ?? {}} mekarDari={mekarDari} onToggleKeb={centang.toggle} /><div className="mt-4">{ajakan}</div></>}
          onKelola={() => navigate('/dashboard/tier2/kelola')}
          onBekal={() => navigate('/dashboard/tier2/bekal?tab=ajak-main')}
          onRekomendasi={() => navigate('/dashboard/tier2/bekal')}
          onJurnal={() => navigate('/dashboard/tier2/kelola?tab=jurnal')}
          onBantu={keBantu}
          hrefKonsultasi={hrefKonsultasi}
          bawah={<YangBaruDiRekah namaAnak={namaAnak} onOpenItem={(to) => navigate(to)} onBuka={() => navigate('/dashboard/tier2/bekal')} />}
        />
      </div>

      <div className="hidden lg:block">
      <HeroGarden baris1={sapaan.baris1} baris2={sapaan.baris2} namaAnak={namaAnak} usiaTeks={usiaTeks} inisial={inisial} />

      {/* Baris 1: Rencana hari ini + Rekomendasi dari Rekah (Phase 38: menggantikan "Untukmu hari ini", sama dengan HP) */}
      <div className="grid grid-cols-1 gap-[22px] items-stretch xl:grid-cols-[minmax(0,1fr)_360px]">
        <RencanaHariIni items={papan.items} status={papan.status} agenda={agendaRingkas} onBuka={() => navigate('/dashboard/tier2/kelola')} />
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <RekomendasiRekah idAnak={idAnak} onBuka={(to) => navigate(to)} />
          {ajakan}
          <button type="button" onClick={() => navigate('/dashboard/tier2/bekal?tab=ajak-main')}
            style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 8, minHeight: 44, background: '#C6407F', color: '#fff', border: 'none', borderRadius: 999, padding: '10px 18px', fontFamily: 'Nunito, system-ui, sans-serif', fontWeight: 800, fontSize: 14, cursor: 'pointer' }}>
            <span aria-hidden style={{ width: 7, height: 7, borderRadius: '50%', background: '#FFE29A', display: 'block' }} />{BERANDA_HP.bekal.telusuri}
          </button>
        </div>
      </div>

      {/* Baris 2: Kebiasaan situasional + Sampul Buku Perjalanan (tinggi 320 px, diperkecil proporsional) + Forum (tanya jawab)
          + Konseling Online, semuanya setinggi 320 px.
          Phase 38: kartu "Progres perjalanan" (Temani) dihapus; sampul membuka Jurnal di Kelola yang sudah terbuka. */}
      <div className="grid grid-cols-1 gap-[22px] items-stretch mt-[22px] lg:grid-cols-[minmax(0,1fr)_237px_minmax(0,1fr)_minmax(0,1fr)]">
        <KartuSituasional tinggi={320} situFokus={situFokus} centangHari={centang.centangKebiasaan[centang.tanggalHariIni] ?? {}} mekarDari={mekarDari} onToggleKeb={centang.toggle} />
        <SampulJurnal isi nama={namaAnak} onBuka={() => navigate('/dashboard/tier2/kelola?tab=jurnal&buka=1')} />
        <ForumShortcut tinggi={320} threads={forumPeek} onBuka={keBantu} onTulis={keBantu} onTanya={keBantu} />
        <KonsultasiOnlineCTA tinggi={320} nomorWhatsapp={MOCK_KONSULTASI.nomorWhatsapp} pesanAwal={MOCK_KONSULTASI.pesanAwal} />
      </div>

      <YangBaruDiRekah namaAnak={namaAnak} onOpenItem={(to) => navigate(to)} onBuka={() => navigate('/dashboard/tier2/bekal')} />

      {/* Footer quote */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 12, padding: '26px 0 0' }}>
        <Tanaman w="24px" h="36px" dur="10s" op={0.7} cfg={plant('daisy', { b: '#F8B9D4', b2: '#FFF3E6', c: '#FFE29A' })} />
        <div style={{ fontFamily: '"Shantell Sans", cursive', fontWeight: 600, fontSize: 15.5, color: '#B4477F', textAlign: 'center' }}>Semua saran bersifat lembut, bukan keharusan. Kamu yang paling mengenal anakmu.</div>
        <Tanaman w="24px" h="36px" dur="12s" op={0.7} cfg={plant('tulip', { b: '#C9B8F0', b2: '#EFE9FD' })} />
      </div>
      </div>
    </div>
  );
}
