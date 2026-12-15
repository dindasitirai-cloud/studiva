// Pilih kelompok usia untuk form admin — boleh lebih dari satu, boleh tidak bersambung.
import React from 'react';
import { KELOMPOK_USIA, SEMUA_ID_KELOMPOK, rapikanKelompok, labelKelompokUsia } from '../lib/kelompokUsia';

export default function PilihKelompokUsia({ nilai, onUbah, disabled, warnaAktif = '#6E3B57', id }: {
  nilai: readonly string[];
  onUbah: (ids: string[]) => void;
  disabled?: boolean;
  /** Warna latar chip terpilih (ikut tema editor). */
  warnaAktif?: string;
  id?: string;
}) {
  const terpilih = new Set(rapikanKelompok(nilai));
  const semua = terpilih.size === SEMUA_ID_KELOMPOK.length;
  const toggle = (k: string) => {
    const n = new Set(terpilih);
    if (n.has(k)) n.delete(k); else n.add(k);
    onUbah(rapikanKelompok([...n]));
  };
  const chip = (aktif: boolean): React.CSSProperties => ({
    borderRadius: 999, padding: '5px 12px', fontSize: 12.5, fontWeight: 600, cursor: disabled ? 'default' : 'pointer',
    border: aktif ? `1.5px solid ${warnaAktif}` : '1.5px solid rgba(240,107,168,.2)',
    background: aktif ? warnaAktif : '#fff', color: aktif ? '#fff' : 'rgba(110,59,87,.7)', opacity: disabled ? 0.7 : 1,
  });
  return (
    <div id={id} role="group" aria-label="Kelompok usia">
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
        <button type="button" disabled={disabled} aria-pressed={semua} onClick={() => onUbah(semua ? [] : [...SEMUA_ID_KELOMPOK])} style={chip(semua)}>
          Semua usia
        </button>
        {KELOMPOK_USIA.map(k => {
          const on = terpilih.has(k.id);
          return (
            <button key={k.id} type="button" disabled={disabled} aria-pressed={on} onClick={() => toggle(k.id)} style={chip(on && !semua)}>
              {k.label}
            </button>
          );
        })}
      </div>
      <p style={{ margin: '8px 0 0', fontSize: 12, fontWeight: 600, color: terpilih.size ? 'rgba(110,59,87,.65)' : '#C2447F' }}>
        {terpilih.size ? `Tampil untuk: ${labelKelompokUsia([...terpilih])}` : 'Pilih minimal satu kelompok usia.'}
      </p>
    </div>
  );
}
