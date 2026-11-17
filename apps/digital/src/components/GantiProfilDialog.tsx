// Dialog "Ganti Profil" (Phase 38) — berpindah ke anak lain atau menambah anak.
// Menggantikan deretan pil anak di kepala halaman Profil Anak. Dibuka dari menu akun
// (header HP) dan dari sidebar desktop, di atas "Keluar". Copy DRAFT → Fitri.
import React, { useEffect } from 'react';
import { Plus, Check } from 'lucide-react';
import { useAnak } from '../context/AnakContext';
import { inisialAnak } from '../types/anak';

const NUNITO = 'Nunito, system-ui, sans-serif';
export const TEKS_GANTI_PROFIL = { label: 'Ganti Profil', judul: 'Ganti profil anak', tambah: 'Tambah anak', tutup: 'Tutup' };

export default function GantiProfilDialog({ onTutup }: { onTutup: () => void }) {
  const { daftarAnak, anakAktif, pilihAnak, mintaTambahAnak } = useAnak();
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onTutup(); };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [onTutup]);

  return (
    <div onClick={onTutup}
      style={{ position: 'fixed', inset: 0, zIndex: 60, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 16, background: 'rgba(58,37,48,.35)', backdropFilter: 'blur(3px)' }}>
      <div role="dialog" aria-modal="true" aria-label={TEKS_GANTI_PROFIL.judul} onClick={e => e.stopPropagation()}
        style={{ background: '#fff', borderRadius: 22, padding: '22px 18px 16px', width: '100%', maxWidth: 340, maxHeight: '80vh', overflowY: 'auto', boxShadow: '0 24px 48px -12px rgba(58,37,48,.22)' }}>
        <p style={{ fontFamily: 'Fredoka, system-ui, sans-serif', fontSize: 20, fontWeight: 600, color: '#3A2530', margin: '0 4px 14px' }}>{TEKS_GANTI_PROFIL.judul}</p>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {daftarAnak.map(a => {
            const aktif = a.id === anakAktif?.id;
            return (
              <button key={a.id} type="button" aria-pressed={aktif} onClick={() => { if (!aktif) pilihAnak(a.id); onTutup(); }}
                style={{ display: 'flex', alignItems: 'center', gap: 10, width: '100%', minHeight: 48, textAlign: 'left', borderRadius: 999, padding: '6px 14px 6px 6px', cursor: 'pointer', background: aktif ? '#FFF4F9' : '#fff', border: `1.5px solid ${aktif ? '#F06BA8' : '#F6E6EE'}`, fontFamily: NUNITO, fontWeight: 800, fontSize: 14.5, color: '#6E3B57' }}>
                <span aria-hidden="true" style={{ width: 34, height: 34, flex: 'none', borderRadius: '50%', background: '#F8C9DE', color: '#D2559A', fontFamily: 'Fredoka, system-ui, sans-serif', fontSize: 15, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{inisialAnak(a.namaAnak)}</span>
                <span style={{ flex: 1, minWidth: 0, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{a.namaAnak}</span>
                {aktif && <Check aria-hidden="true" style={{ width: 17, height: 17, color: '#D2559A' }} strokeWidth={2.8} />}
              </button>
            );
          })}
          <button type="button" onClick={() => { onTutup(); mintaTambahAnak(); }}
            style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 7, minHeight: 46, borderRadius: 999, border: '1.5px dashed #F2C6DA', background: 'none', cursor: 'pointer', fontFamily: NUNITO, fontWeight: 800, fontSize: 14, color: '#B48DA3' }}>
            <Plus aria-hidden="true" style={{ width: 15, height: 15 }} strokeWidth={2.6} /> {TEKS_GANTI_PROFIL.tambah}
          </button>
        </div>
        <button type="button" onClick={onTutup}
          style={{ marginTop: 12, width: '100%', padding: '10px 0', borderRadius: 12, border: 'none', background: 'none', cursor: 'pointer', fontFamily: NUNITO, fontWeight: 700, fontSize: 14, color: '#8A7A80' }}>{TEKS_GANTI_PROFIL.tutup}</button>
      </div>
    </div>
  );
}
