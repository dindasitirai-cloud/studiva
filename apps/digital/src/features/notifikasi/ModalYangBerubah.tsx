// Jendela "Yang sedang berubah" — dibuka dari notifikasi lonceng (Phase 38).
// Setelah ada hal baru diceritakan, "Satu langkah hari ini" muncul sebagai pop-up di atasnya.
import React, { useCallback, useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { YangSedangBerubah, PopupLangkahHariIni } from '../irama-hari/KehidupanKeluarga';
import type { TagPenyesuaian } from '../irama-hari/kehidupanData';
import { NOTIFIKASI as C } from './copy';

export default function ModalYangBerubah({ idAnak, onTutup, onDiisi }: { idAnak: string; onTutup: () => void; onDiisi?: () => void }) {
  const [tagBaru, setTagBaru] = useState<TagPenyesuaian | null>(null);
  const tutupLangkah = useCallback(() => setTagBaru(null), []);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape' && !tagBaru) onTutup(); };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [onTutup, tagBaru]);

  return (
    <>
      <div role="dialog" aria-modal="true" aria-label={C.berubah} onClick={onTutup}
        style={{ position: 'fixed', inset: 0, zIndex: 60, background: 'rgba(58,37,48,.38)', overflowY: 'auto', padding: '16px 12px 90px' }}>
        <div onClick={e => e.stopPropagation()} style={{ maxWidth: 620, margin: '0 auto' }}>
          <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: 8 }}>
            <button type="button" onClick={onTutup} aria-label={C.tutup}
              style={{ width: 40, height: 40, borderRadius: '50%', background: '#fff', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#6E3B57', boxShadow: '0 10px 24px -14px rgba(58,37,48,.5)' }}>
              <X aria-hidden="true" style={{ width: 18, height: 18 }} strokeWidth={2.4} />
            </button>
          </div>
          <YangSedangBerubah idAnak={idAnak} mulaiDenganForm onDitambah={tag => { setTagBaru(tag); onDiisi?.(); }} />
        </div>
      </div>
      {tagBaru && <PopupLangkahHariIni idAnak={idAnak} tag={tagBaru} onTutup={tutupLangkah} />}
    </>
  );
}
