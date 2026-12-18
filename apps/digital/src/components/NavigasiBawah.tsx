import React from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { NAV_BAWAH } from '../config/fiturRekah';

const TABS = NAV_BAWAH;

/** Penanda menu untuk tur pengguna baru (Phase 65): beranda · bekal · kelola · bantu · profil-anak. */
const idTur = (to: string) => { const j = to.split('?')[0].replace(/\/+$/, ''); return j.endsWith('/tier2') ? 'beranda' : j.split('/').pop() ?? ''; };

export default function NavigasiBawah() {
  const { pathname, search } = useLocation();

  return (
    <nav
      aria-label="Navigasi utama"
      className="fixed bottom-0 left-0 right-0 z-40 flex items-stretch border-t border-mawar/20 bg-white/95 backdrop-blur-sm lg:hidden"
      style={{ height: 'calc(64px + env(safe-area-inset-bottom))', paddingBottom: 'env(safe-area-inset-bottom)' }}
    >
      {TABS.map(({ to, label, icon: Icon, end }) => {
        // `to` boleh membawa query (Jurnal = Kelola?tab=jurnal): aktif bila path & query cocok.
        const [jalur, kueri] = to.split('?');
        const isActive = end ? pathname === jalur : pathname.startsWith(jalur) && (!kueri || search.includes(kueri));
        return (
          <NavLink
            key={to}
            to={to}
            end={end}
            aria-label={label}
            data-tur={idTur(to)}
            aria-current={isActive ? 'page' : undefined}
            className="flex flex-1 flex-col items-center justify-center gap-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rekah focus-visible:ring-inset"
            style={{ color: isActive ? '#B4477F' : '#8A5A74' }}
          >
            <span
              className="flex items-center justify-center rounded-full transition motion-reduce:transition-none"
              style={{
                width: 34,
                height: 34,
                background: isActive ? '#FCE3EE' : 'transparent',
              }}
            >
              <Icon
                aria-hidden="true"
                className="h-5 w-5"
                strokeWidth={isActive ? 2.5 : 1.5}
              />
            </span>
            <span
              className="font-nunito font-extrabold leading-none"
              style={{ fontSize: TABS.length > 4 ? 11 : 12, whiteSpace: 'nowrap' }}
            >
              {label}
            </span>
          </NavLink>
        );
      })}
    </nav>
  );
}
