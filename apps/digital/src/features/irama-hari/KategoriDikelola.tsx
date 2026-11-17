// Dua kategori di dalam kartu "Untuk Dikelola" (Phase 38):
//   Reminder   — hal yang perlu dikelola (isi lama kartu ini)
//   Agenda  — agenda keluarga + imunisasi (dulu kartu terpisah di Kehidupan Keluarga)
// Label DRAFT → Fitri.
import React from 'react';

export type KategoriKelola = 'todo' | 'agenda';
const OPSI: readonly (readonly [KategoriKelola, string])[] = [['todo', 'Reminder'], ['agenda', 'Agenda']];

export default function KategoriDikelola({ nilai, onPilih, ringkas }: { nilai: KategoriKelola; onPilih: (k: KategoriKelola) => void; /** Kartu sempit (Beranda): pil lebih kecil. */ ringkas?: boolean }) {
  return (
    <div role="tablist" aria-label="Kategori Untuk Dikelola" style={{ display: 'flex', gap: ringkas ? 2 : 4, marginTop: ringkas ? 10 : 12, padding: ringkas ? 3 : 4, borderRadius: 999, background: '#FBEAF2' }}>
      {OPSI.map(([k, label]) => {
        const aktif = nilai === k;
        return (
          <button key={k} type="button" role="tab" aria-selected={aktif} onClick={() => onPilih(k)}
            style={{ flex: 1, minWidth: 0, minHeight: ringkas ? 30 : 36, padding: ringkas ? '0 4px' : undefined, borderRadius: 999, border: 'none', cursor: 'pointer', background: aktif ? '#C6407F' : 'transparent', color: aktif ? '#fff' : '#8A5A74', fontFamily: 'Nunito, sans-serif', fontWeight: 800, fontSize: ringkas ? 11 : 13, whiteSpace: 'nowrap', transition: 'background .18s, color .18s' }}>
            {label}
          </button>
        );
      })}
    </div>
  );
}
