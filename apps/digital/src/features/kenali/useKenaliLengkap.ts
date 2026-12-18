// Kenali Rekah dengan konteks lengkap anak aktif (keadaan, Peta, usia, nilai, butuh) — dipakai lonceng.
import { useCallback, useMemo } from 'react';
import { useKehidupanStore, usePetaStore, tagsDariPeta } from '../irama-hari/kehidupanData';
import type { TagPenyesuaian } from '../irama-hari/kehidupanData';
import { useChildProfile } from '../beranda-usia/useChildProfile';
import { useAkarStateSync } from '../akar-keluarga/state';
import { useAksiKondisi } from '../irama-hari/aksiKondisiStore';
import { bacaButuh, OPSI_BUTUH } from '../rekah-onboarding/butuh';
import type { IdButuh } from '../rekah-onboarding/butuh';
import { useKenaliRekah, terapkanKenaliAdmin } from './kenaliData';
import type { KonteksKenali } from './kenaliKatalog';

export function useKenaliLengkap(idAnak: string) {
  const store = useKehidupanStore(idAnak);
  const peta = usePetaStore(idAnak);
  const { usiaBulan } = useChildProfile();
  const [akar] = useAkarStateSync(idAnak);
  const nilai = ((akar.nilai as string[] | undefined) ?? []).join(',');
  const rows = useAksiKondisi('kenali_fitur');
  const katalog = useMemo(() => terapkanKenaliAdmin(rows), [rows]);
  const butuh = useMemo(() => bacaButuh(idAnak), [idAnak]);
  const tags = [...new Set([...store.aktif.map(k => k.tag), ...tagsDariPeta(peta.jawaban)])].join(',');
  const kunciPeta = JSON.stringify(peta.jawaban);
  const konteks = useMemo<KonteksKenali>(() => {
    const j = JSON.parse(kunciPeta) as Record<string, string[]>;
    return {
      usiaBulan: usiaBulan ?? null,
      tags: tags ? (tags.split(',') as TagPenyesuaian[]) : [],
      nilaiFokus: nilai ? nilai.split(',') : [],
      peta: (id, v) => (j[id] ?? []).includes(v),
      jawaban: id => j[id] ?? [],
    };
  }, [usiaBulan, tags, nilai, kunciPeta]);
  const labelButuh = useCallback((b: IdButuh) => OPSI_BUTUH.find(o => o.id === b)?.label ?? b, []);
  return useKenaliRekah(idAnak, { katalog, butuh, konteks, labelButuh });
}
