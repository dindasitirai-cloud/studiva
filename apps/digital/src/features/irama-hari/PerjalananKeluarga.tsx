// =============================================================
// PerjalananKeluarga — dulu tab "Perjalanan" di Kelola (Phase 23).
// Phase 38: tab Perjalanan ditiadakan. Isinya pindah:
//   - Taman minggu ini + statistik Ajak Main / Wawasan Tumbuh → Profil Anak (TamanMingguIni.tsx)
//   - Yang mulai tumbuh → notifikasi tiap malam 20.00 (features/notifikasi/useNotifikasiTumbuh.ts)
//   - Tinjau minggu ini → notifikasi tiap Minggu 20.00 (features/notifikasi/useNotifikasiTinjau.ts)
// Berkas ini tinggal menyimpan peta domain amatan yang dipakai Profil Anak.
// =============================================================

// Domain amatan (Jurnal) → nama Indonesia + warna chip.
export const DOMAIN_OBS: Record<string, { label: string; soft: string; ink: string }> = {
  'Gross Motor': { label: 'Motorik Kasar', soft: '#EAF6E4', ink: '#4E7533' },
  'Fine Motor': { label: 'Motorik Halus', soft: '#FFEFE2', ink: '#B5602A' },
  'Cognitive': { label: 'Kognitif', soft: '#E8F1FC', ink: '#3F6FB5' },
  'Language & Communication': { label: 'Bahasa', soft: '#FFF3D6', ink: '#A66E12' },
  'Social-Emotional': { label: 'Sosial-Emosional', soft: '#FDE9F2', ink: '#C2447F' },
  'Self-Regulation & Executive Function': { label: 'Regulasi Diri', soft: '#F1ECFC', ink: '#7B5BB8' },
  'Adaptive / Self-Help': { label: 'Bantu Diri', soft: '#E4F4F1', ink: '#2F8C7E' },
};
export const DOMAIN_TULIS = { label: 'Catatan sendiri', soft: '#F3EEF1', ink: '#8A7385' };
