import React from 'react';
import { FORUM_SHORTCUT as C } from '../../../content/beranda-copy';

export interface ForumPeek { title: string; balasan: number; privasi?: 'publik' | 'privat'; isSupportRequest?: boolean; }
interface Props { threads: ForumPeek[]; onBuka: () => void; onTulis: () => void; onTanya: () => void; }

const ACC = [
  { accent: '#8B6FD6', bg: '#EFE9FD', ink: '#6244B8' },
  { accent: '#F06BA8', bg: '#FCE3EE', ink: '#B4477F' },
];

/** tinggi: kartu dibuat setinggi ini (Beranda desktop, sejajar sampul Jurnal 320 px), isinya dirapatkan. */
export default function ForumShortcut({ threads, onBuka, onTulis, onTanya, tinggi }: Props & { tinggi?: number }) {
  const r = !!tinggi;
  return (
    <div style={{ position: 'relative', overflow: 'hidden', background: '#fff', borderRadius: 28, padding: r ? '18px 18px 18px' : '22px 22px 24px', ...(r ? { height: tinggi, boxSizing: 'border-box' as const, display: 'flex', flexDirection: 'column' as const } : {}), boxShadow: '0 22px 48px -40px rgba(90,50,70,.55)', border: '2px solid #E4D8FA' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 9 }}>
        <span style={{ width: 5, height: 20, borderRadius: 999, background: '#8B6FD6', display: 'block' }} />
        <div style={{ fontFamily: 'Fredoka, system-ui, sans-serif', fontWeight: 600, fontSize: 20, color: '#6E3B57', lineHeight: 1.2 }}>{C.judul}</div>
      </div>
      <div style={{ fontFamily: 'Nunito, system-ui, sans-serif', fontWeight: 700, fontSize: 13, color: '#8A5A74', marginTop: 6 }}>{C.sub}</div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: r ? 8 : 10, marginTop: r ? 12 : 16, minHeight: 0, ...(r ? { flex: 1, overflowY: 'auto' as const, marginRight: -6, paddingRight: 6 } : {}) }}>
        {threads.length === 0 && <div style={{ fontFamily: 'Nunito, system-ui, sans-serif', fontSize: 13, color: '#8A5A74' }}>{C.kosong}</div>}
        {threads.slice(0, r ? 8 : 2).map((t, i) => {
          const a = ACC[i % ACC.length];
          const count = t.isSupportRequest ? C.dijawabPsikolog : C.balasan(t.balasan);
          return (
            <button key={i} type="button" onClick={onBuka} style={{ flex: 'none', textAlign: 'left', borderRadius: 18, padding: r ? '9px 12px' : '14px 16px', background: '#FBFAFE', border: '1.5px solid #E4D8FA', borderLeft: `5px solid ${a.accent}`, cursor: 'pointer' }}>
              <div style={{ fontFamily: 'Nunito, system-ui, sans-serif', fontWeight: 800, fontSize: r ? 13 : 14.5, color: '#6E3B57', lineHeight: 1.35, ...(r ? { display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical' as const, overflow: 'hidden' } : {}) }}>{t.title}</div>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, marginTop: r ? 6 : 9, borderRadius: 999, padding: r ? '3px 9px' : '4px 11px', background: a.bg }}>
                <span style={{ width: 6, height: 6, borderRadius: '50%', background: a.accent, display: 'block' }} />
                <span style={{ fontFamily: 'Nunito, system-ui, sans-serif', fontWeight: 800, fontSize: 11.5, color: a.ink }}>{count}{t.privasi === 'privat' ? ` · ${C.privat}` : ''}</span>
              </span>
            </button>
          );
        })}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2,minmax(0,1fr))', gap: r ? 8 : 10, marginTop: r ? 'auto' : 16, paddingTop: r ? 10 : 0 }}>
        <button type="button" onClick={onTulis} style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: r ? 6 : 8, borderRadius: 999, padding: r ? '7px 8px' : '13px 10px', background: '#FCE3EE', border: 'none', cursor: 'pointer' }}>
          <span style={{ width: r ? 6 : 7, height: r ? 6 : 7, flex: 'none', borderRadius: '50%', background: '#F06BA8', display: 'block' }} />
          <span style={{ fontFamily: 'Nunito, system-ui, sans-serif', fontWeight: 800, fontSize: r ? 12 : 14, lineHeight: 1.2, whiteSpace: r ? 'nowrap' : undefined, color: '#B4477F' }}>{C.tulis}</span>
        </button>
        <button type="button" onClick={onTanya} style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: r ? 6 : 8, borderRadius: 999, padding: r ? '7px 8px' : '13px 10px', background: '#E6DDFB', border: 'none', cursor: 'pointer' }}>
          <span style={{ width: r ? 6 : 7, height: r ? 6 : 7, flex: 'none', borderRadius: '50%', background: '#8B6FD6', display: 'block' }} />
          <span style={{ fontFamily: 'Nunito, system-ui, sans-serif', fontWeight: 800, fontSize: r ? 12 : 14, lineHeight: 1.2, whiteSpace: r ? 'nowrap' : undefined, color: '#6244B8' }}>{C.tanya}</span>
        </button>
      </div>
    </div>
  );
}
