// Centang kebiasaan (14 hari terakhir) + toggle untuk hari ini — plumbing yang sama dengan
// KelolaPage, dibuat hook supaya Beranda bisa menampilkan kartu Kebiasaan situasional (Phase 38).
import { useCallback, useEffect, useMemo, useState } from 'react';
import { tanggalDariTimestampWIB, toggleCentang } from '@studiva/shared';
import type { CentangKebiasaan } from '@studiva/shared';
import type { NilaiAkar } from '../akar-keluarga/content';
import { getCentangKebiasaan, simpanCentangKebiasaan } from '../../lib/supabase/rekah';
import { dispatchRekahError } from '../../utils/rekahApiError';

const HARI_RIWAYAT_CENTANG = 14;

export function useCentangKebiasaan(idAnak: string) {
  const [centangKebiasaan, setCentangKebiasaan] = useState<CentangKebiasaan>({});
  const tanggalHariIni = useMemo(() => tanggalDariTimestampWIB(new Date().toISOString()), []);

  useEffect(() => {
    let batal = false;
    const sejak = new Date();
    sejak.setDate(sejak.getDate() - HARI_RIWAYAT_CENTANG);
    void getCentangKebiasaan(idAnak, sejak.toISOString().slice(0, 10))
      .then(hasil => { if (!batal) setCentangKebiasaan(hasil); })
      .catch(err => { console.error('[Rekah] gagal memuat centang kebiasaan:', err); });
    return () => { batal = true; };
  }, [idAnak]);

  const toggle = useCallback((nilaiId: NilaiAkar, butirId: string) => {
    setCentangKebiasaan(prev => {
      const berikutnya = toggleCentang(prev, nilaiId, butirId, tanggalHariIni);
      void simpanCentangKebiasaan(idAnak, tanggalHariIni, berikutnya[tanggalHariIni] ?? {})
        .catch(err => {
          console.error('[Rekah] gagal menyimpan centang kebiasaan:', err);
          dispatchRekahError('Koneksi terputus — centang tadi belum tersimpan. Coba lagi ya.');
        });
      return berikutnya;
    });
  }, [idAnak, tanggalHariIni]);

  return { centangKebiasaan, tanggalHariIni, toggle };
}
