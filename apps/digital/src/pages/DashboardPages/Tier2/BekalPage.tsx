import React from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { useAnakAktif } from '../../../context/AnakContext';
import Bekal from '../../../features/bekal/Bekal';
import type { TabId } from '../../../features/bekal/Bekal';
import { useAkarStateSync } from '../../../features/akar-keluarga/state';
import type { NilaiAkar } from '../../../features/akar-keluarga/content';
import { tandaiFitur } from '../../../features/kenali/kenaliData';

function parseTabParam(value: string | null): TabId {
  if (value === 'ajak-main') return 'ajak-main';
  if (value === 'wawasan-tumbuh') return 'wawasan-tumbuh';
  if (value === 'kebiasaan-baik') return 'kebiasaan-baik';
  return 'ajak-main'; // tanpa ?tab → tab pertama
}

export default function BekalPage() {
  // Anak aktif dari AnakContext, sumber tunggal data anak.
  const { anak } = useAnakAktif();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const tabAwal = parseTabParam(searchParams.get('tab'));

  const [akarState, akarDispatch] = useAkarStateSync(anak.id);

  function handleTanam(nilai: NilaiAkar) {
    tandaiFitur(anak.id, 'tanam-nilai'); // Phase 65: Kenali Rekah
    akarDispatch({ type: 'TANAM_NILAI', nilai });
    // Setelah menanam nilai, bawa ke Profil Anak (rumah "Taman minggu ini" sejak Phase 38)
    // agar caregiver melihat nilai tsb kini tertanam.
    navigate('/dashboard/tier2/profil-anak');
  }

  function handleCabut(nilai: NilaiAkar) {
    akarDispatch({ type: 'CABUT_NILAI', nilai });
  }

  // Phase 38: halaman depan Bekal ditiadakan; Bekal langsung berisi tiga tab
  // (Ajak Main, Wawasan Tumbuh, Kebiasaan Baik). "Rekomendasi dari Rekah" pindah ke Beranda.

  return (
    <Bekal
      nilaiFokus={akarState.nilai as NilaiAkar[]}
      onTanamNilai={handleTanam}
      onCabutNilai={handleCabut}
      tabAwal={tabAwal}
    />
  );
}
