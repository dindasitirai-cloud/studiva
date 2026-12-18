// Jendela "Tinjau minggu ini" — dibuka dari notifikasi lonceng (Phase 38).
// Isinya kartu tinjauan yang sama dengan yang dulu ada di Kelola › Perjalanan.
import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { X } from 'lucide-react';
import { useTinjauMinggu } from '../irama-hari/tinjauData';
import TinjauMingguKartu from '../irama-hari/TinjauMingguKartu';
import { NOTIFIKASI as C } from './copy';
import { useTandaiFitur } from '../kenali/kenaliData';

const KELOLA = '/dashboard/tier2/kelola';

export default function ModalTinjauMinggu({ idAnak, nama, tanggal, onTutup, onDiisi }: { idAnak: string; nama: string; tanggal: string; onTutup: () => void; onDiisi?: () => void }) {
  useTandaiFitur('tinjau'); // Phase 65: Kenali Rekah
  const navigate = useNavigate();
  const tinjau = useTinjauMinggu(idAnak, tanggal);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onTutup(); };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [onTutup]);
  // Tinjauan tersimpan → beri tahu lonceng supaya kartunya hilang sampai terbitan berikutnya.
  const sudahDiisi = !!tinjau.catatan;
  useEffect(() => { if (sudahDiisi) onDiisi?.(); }, [sudahDiisi]); // eslint-disable-line react-hooks/exhaustive-deps
  const ke = (to: string) => () => { onTutup(); navigate(to); };

  return (
    <div role="dialog" aria-modal="true" aria-label={C.tinjau} onClick={onTutup}
      style={{ position: 'fixed', inset: 0, zIndex: 60, background: 'rgba(58,37,48,.38)', backdropFilter: 'blur(3px)', overflowY: 'auto', padding: '16px 12px 90px' }}>
      <div onClick={e => e.stopPropagation()} style={{ position: 'relative', maxWidth: 760, margin: '0 auto' }}>
        <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: 8 }}>
          <button type="button" onClick={onTutup} aria-label={C.tutup}
            style={{ width: 40, height: 40, borderRadius: '50%', background: '#fff', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#6E3B57', boxShadow: '0 10px 24px -14px rgba(58,37,48,.5)' }}>
            <X aria-hidden="true" style={{ width: 18, height: 18 }} strokeWidth={2.4} />
          </button>
        </div>
        <TinjauMingguKartu idAnak={idAnak} nama={nama} hariIni={tanggal} tinjau={tinjau} mulaiLangsung onBatal={onTutup}
          onCeritakanBerat={ke(`${KELOLA}?tab=keluarga`)} onKeKeluarga={ke(`${KELOLA}?tab=keluarga`)}
          onKeBekal={ke('/dashboard/tier2/bekal')} onKeIrama={ke(`${KELOLA}?tab=irama`)} />
      </div>
    </div>
  );
}
