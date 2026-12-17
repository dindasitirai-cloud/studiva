// Jendela "Bagaimana rasanya minggu ini?" — dibuka dari notifikasi lonceng (Phase 57).
// Isinya kartu yang sebelumnya tampil di Beranda pada hari ke-7 "coba seminggu".
import React, { useEffect } from 'react';
import { X } from 'lucide-react';
import CekSeminggu from '../beranda/komponen/CekSeminggu';
import type { CobaSeminggu } from '../bantu/cobaSeminggu';
import { NOTIFIKASI as C } from './copy';

export default function ModalCekSeminggu({ idAnak, tanggal, coba, onTutup, onSelesai }: { idAnak: string; tanggal: string; coba: CobaSeminggu; onTutup: () => void; onSelesai: () => void }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onTutup(); };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [onTutup]);

  return (
    <div role="dialog" aria-modal="true" aria-label={C.coba} onClick={onTutup}
      style={{ position: 'fixed', inset: 0, zIndex: 60, background: 'rgba(58,37,48,.38)', backdropFilter: 'blur(3px)', overflowY: 'auto', padding: '16px 12px 90px' }}>
      <div onClick={e => e.stopPropagation()} style={{ position: 'relative', maxWidth: 560, margin: '0 auto' }}>
        <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: 8 }}>
          <button type="button" onClick={onTutup} aria-label={C.tutup}
            style={{ width: 40, height: 40, borderRadius: '50%', background: '#fff', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#6E3B57', boxShadow: '0 10px 24px -14px rgba(58,37,48,.5)' }}>
            <X aria-hidden="true" style={{ width: 18, height: 18 }} strokeWidth={2.4} />
          </button>
        </div>
        <CekSeminggu idAnak={idAnak} tanggal={tanggal} coba={coba} onSelesai={onSelesai} />
      </div>
    </div>
  );
}
