// Peta tag nilai Akar Keluarga untuk semua aktivitas Learning Strategies.
// Gabungan tag hasil konversi xlsx (tagNilaiLS.generated.ts, id 1–79) dan tag kartu
// apendiks The Montessori Child (aktivitasMontessori36.ts dan alatUnduhanMontessori36.ts, id 1001+).
// Pakai TAG_NILAI ini, bukan TAG_NILAI_LS langsung, agar kartu baru ikut terbaca.

import { TAG_NILAI_LS } from './tagNilaiLS.generated';
import { TAG_NILAI_MONTESSORI_36 } from './aktivitasMontessori36';
import { TAG_NILAI_ALAT_UNDUHAN_MC } from './alatUnduhanMontessori36';
import { TAG_NILAI_MONTESSORI_BAYI } from './aktivitasMontessoriBayi';

export const TAG_NILAI: typeof TAG_NILAI_LS = {
  ...TAG_NILAI_LS,
  ...TAG_NILAI_MONTESSORI_36,
  ...TAG_NILAI_ALAT_UNDUHAN_MC,
  ...TAG_NILAI_MONTESSORI_BAYI,
};
