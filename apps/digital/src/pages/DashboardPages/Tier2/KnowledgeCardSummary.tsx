import React, { useEffect, useState } from 'react';
import TautanSumber from '../../../components/TautanSumber';
import { useNavigate, useParams } from 'react-router-dom';
import {
  ArrowLeft, ArrowRight, Clock, BookOpen, FlaskConical,
  AlertTriangle, Stethoscope, CheckCircle2, Bookmark, Atom, Star,
} from 'lucide-react';
import { useDashboardBasePath } from '../useDashboardBasePath';
import { useAudioPlayer } from '../../../context/AudioPlayerContext';
import { useKnowledgeLibrary } from '../../../context/KnowledgeLibraryContext';
import { useDashboardTier2 } from '../../../context/DashboardTier2Context';
import {
  CARDS, AGE_RANGES, DOMAIN_MAP, SUMMARY_LABEL_STYLES,
} from './knowledgeCardData';
import { DOMAIN_CONFIG_MAP } from './domains';
import { ISLAMIC_PANELS, type IslamicPanel } from '@studiva/shared';
import { KonsultasiCTA } from './KonsultasiCTA';
import AudioPlayerWidget from './AudioPlayerWidget';

// ── Akar Keluarga: Nilai Keislaman panel ────────────────────────────────────

function IslamicPanelCard({ panel }: { panel: IslamicPanel }) {
  return (
    <div className="mt-5 overflow-hidden rounded-2xl border border-emerald-200 bg-white shadow-[0_4px_16px_rgba(5,150,105,0.07)]">
      {/* Header */}
      <div className="flex items-center gap-2 border-b border-emerald-100 bg-emerald-50 px-4 py-3">
        <Star className="h-4 w-4 shrink-0 text-emerald-600" strokeWidth={2} />
        <span className="text-[12px] font-bold uppercase tracking-wider text-emerald-700">
          Akar Keluarga · Nilai Keislaman
        </span>
      </div>

      {/* Nilai inti */}
      <div className="px-4 pt-3 pb-1">
        <p className="text-[12px] font-semibold italic text-stv-muted">{panel.nilaiInti}</p>
      </div>

      {/* Apa Kata Sains */}
      <div className="px-4 pt-3">
        <div className="mb-1.5 flex items-center gap-1.5">
          <Atom className="h-3.5 w-3.5 text-[#0F6E56]" strokeWidth={2} />
          <span className="text-[12px] font-bold text-[#0F6E56]">Apa Kata Sains</span>
        </div>
        <p className="text-[14px] leading-relaxed text-stv-body">{panel.sains}</p>
      </div>

      <hr className="mx-4 my-3 border-emerald-100" />

      {/* Apa Kata Islam */}
      <div className="px-4">
        <div className="mb-1.5 flex items-center gap-1.5">
          <Star className="h-3.5 w-3.5 text-emerald-700" strokeWidth={2} fill="currentColor" />
          <span className="text-[12px] font-bold text-emerald-700">Apa Kata Islam</span>
        </div>
        <p className="text-[14px] leading-relaxed text-stv-body">{panel.islam}</p>
      </div>

      {/* Praktik */}
      {panel.praktik.length > 0 && (
        <>
          <hr className="mx-4 my-3 border-emerald-100" />
          <div className="px-4 pb-4">
            <p className="mb-2 text-[12px] font-bold uppercase tracking-wider text-emerald-700">
              Praktik
            </p>
            <ul className="space-y-2">
              {panel.praktik.map((item: string, i: number) => (
                <li key={i} className="flex items-start gap-2 text-[14px] text-stv-body">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-[11px] font-bold text-emerald-700">
                    {i + 1}
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </>
      )}
    </div>
  );
}

export default function KnowledgeCardSummary() {
  const { cardId } = useParams<{ cardId: string }>();
  const navigate = useNavigate();
  const basePath = useDashboardBasePath();
  const { segments, setCurrentIndex, registerNavigate } = useAudioPlayer();
  const { isRead, isBookmarked, toggleRead, toggleBookmark } = useKnowledgeLibrary();
  const { akarKeluarga } = useDashboardTier2();

  const card = CARDS.find(c => c.id === cardId);
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    registerNavigate((cId, part) => {
      if (part === 'summary') navigate(`${basePath}/knowledge/${cId}`);
      else navigate(`${basePath}/knowledge/${cId}/ilmiah`);
    });
  }, [registerNavigate, navigate, basePath]);

  useEffect(() => {
    if (!cardId || segments.length === 0) return;
    const idx = segments.findIndex(s => s.cardId === cardId && s.part === 'summary');
    if (idx !== -1) setCurrentIndex(idx);
  }, [cardId, segments, setCurrentIndex]);

  // Find next card in filtered list
  const orderedCardIds = [...new Set(segments.map(s => s.cardId))];
  const currentPos     = orderedCardIds.indexOf(cardId ?? '');
  const nextCardId     = currentPos !== -1 && currentPos < orderedCardIds.length - 1
    ? orderedCardIds[currentPos + 1]
    : null;
  const nextCard = nextCardId ? CARDS.find(c => c.id === nextCardId) : null;

  if (!card) {
    return (
      <div className="flex min-h-screen items-center justify-center text-stv-muted">
        Kartu tidak ditemukan.
      </div>
    );
  }

  if (!card.summary) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="text-center">
          <p className="font-bricolage text-[20px] font-bold text-stv-navy">Segera Hadir</p>
          <p className="mt-2 text-[14px] text-stv-muted">Konten untuk kartu ini sedang disiapkan.</p>
        </div>
      </div>
    );
  }

  const ageRange    = AGE_RANGES.find(a => a.key === card.ageKey);
  const domainInfo  = DOMAIN_MAP[card.domain];
  const domainConfig = DOMAIN_CONFIG_MAP[card.domain];
  const DomainIcon  = domainInfo.icon;
  const read       = isRead(card.id);
  const bookmarked = isBookmarked(card.id);

  return (
    <div className="min-h-screen bg-[#FAFAF8] px-4 py-8 sm:px-6">
      <div className="mx-auto max-w-[680px]">

        {/* Back button */}
        <button
          type="button"
          onClick={() => navigate(`${basePath}/knowledge`)}
          className="mb-5 flex items-center gap-2 text-[13px] font-semibold text-stv-muted hover:text-stv-navy"
        >
          <ArrowLeft className="h-4 w-4" strokeWidth={2} />
          Kembali ke galeri
        </button>

        {/* Hero image */}
        <div className="mb-5 overflow-hidden rounded-2xl" style={{ aspectRatio: '16/10' }}>
          {!imgError && card.photo.src ? (
            <img src={card.photo.src} alt={card.photo.alt} onError={() => setImgError(true)}
              className="h-full w-full object-cover" />
          ) : (
            <div className="flex h-full w-full items-center justify-center" style={{ background: domainInfo.bg }}>
              <DomainIcon className="h-16 w-16" style={{ color: domainInfo.fg, opacity: 0.3 }} strokeWidth={1.5} />
            </div>
          )}
        </div>

        {/* Badges */}
        <div className="mb-4 flex flex-wrap items-center gap-2">
          {ageRange && (
            <span className="rounded-full px-3 py-1 text-[12px] font-bold"
              style={{ background: ageRange.fill, color: ageRange.ink }}>
              {ageRange.label}
            </span>
          )}
          <span className="flex items-center gap-1 rounded-full px-3 py-1 text-[12px] font-bold"
            style={{ background: domainInfo.bg, color: domainInfo.fg }}>
            <DomainIcon className="h-3.5 w-3.5" strokeWidth={2} />
            {domainInfo.label}
          </span>
          {card.isMedical && (
            <span className="flex items-center gap-1 rounded-full bg-amber-100 px-3 py-1 text-[12px] font-bold text-amber-700">
              <Stethoscope className="h-3.5 w-3.5" strokeWidth={2} />
              Butuh validasi medis
            </span>
          )}
        </div>

        {/* Title + read time */}
        <h1 className="mb-1 font-bricolage text-2xl font-extrabold leading-snug text-stv-navy">
          {card.title}
        </h1>
        <p className="mb-4 flex items-center gap-1.5 text-[13px] text-stv-muted">
          <Clock className="h-3.5 w-3.5" strokeWidth={2} />
          {card.readMinutes} menit baca
        </p>

        {/* Bookmark button, stays near the top */}
        <div className="mb-5 flex justify-end">
          <button
            type="button"
            onClick={() => toggleBookmark(card.id)}
            title={bookmarked ? 'Hapus bookmark' : 'Bookmark'}
            className={`flex items-center gap-2 rounded-xl border px-4 py-2 text-[13px] font-bold transition ${
              bookmarked
                ? 'border-amber-400 bg-amber-50 text-amber-600 hover:bg-amber-100'
                : 'border-stv-border bg-white text-stv-muted hover:border-amber-400 hover:text-amber-600'
            }`}
          >
            <Bookmark className="h-4 w-4" fill={bookmarked ? 'currentColor' : 'none'} strokeWidth={2} />
            {bookmarked ? 'Disimpan' : 'Simpan'}
          </button>
        </div>

        {/* Audio player */}
        <div className="mb-6">
          <AudioPlayerWidget />
        </div>

        {/* Domain/medical disclaimer — driven by DomainConfig.sensitiveDisclaimer */}
        {(card.isMedical || domainConfig.sensitiveDisclaimer) && (
          <div className="mb-5 rounded-xl border border-amber-200 bg-amber-50 p-4 text-[13px] text-amber-800">
            {domainConfig.sensitiveDisclaimer ??
              "Informasi ini bersifat edukatif dan tidak menggantikan saran dokter atau tenaga kesehatan profesional."}
          </div>
        )}

        {/* Summary content */}
        <div className="space-y-5 rounded-2xl border border-stv-border bg-white p-6 shadow-[0_4px_16px_rgba(16,58,107,.06)]">
          <section>
            <span className="mb-2 inline-block rounded-full px-3 py-1 text-[12px] font-bold"
              style={{ background: SUMMARY_LABEL_STYLES.terjadi.bg, color: SUMMARY_LABEL_STYLES.terjadi.fg }}>
              {SUMMARY_LABEL_STYLES.terjadi.text}
            </span>
            <p className="text-[15px] leading-relaxed text-stv-body">{card.summary.terjadi}</p>
          </section>
          <hr className="border-stv-border" />
          <section>
            <span className="mb-2 inline-block rounded-full px-3 py-1 text-[12px] font-bold"
              style={{ background: SUMMARY_LABEL_STYLES.penting.bg, color: SUMMARY_LABEL_STYLES.penting.fg }}>
              {SUMMARY_LABEL_STYLES.penting.text}
            </span>
            <p className="text-[15px] leading-relaxed text-stv-body">{card.summary.penting}</p>
          </section>
          <hr className="border-stv-border" />
          <section>
            <span className="mb-2 inline-block rounded-full px-3 py-1 text-[12px] font-bold"
              style={{ background: SUMMARY_LABEL_STYLES.lakukan.bg, color: SUMMARY_LABEL_STYLES.lakukan.fg }}>
              {SUMMARY_LABEL_STYLES.lakukan.text}
            </span>
            <ul className="mt-2 space-y-2">
              {card.summary.lakukan.map((item, i) => (
                <li key={i} className="flex items-start gap-2 text-[15px] text-stv-body">
                  <span className="mt-0.5 h-5 w-5 shrink-0 rounded-full text-center text-[11px] font-bold leading-5"
                    style={{ background: SUMMARY_LABEL_STYLES.lakukan.bg, color: SUMMARY_LABEL_STYLES.lakukan.fg }}>
                    {i + 1}
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </section>
        </div>

        {/* Perhatian — label dari DomainConfig.attentionLabel (default: "Perlu perhatian bila") */}
        <div className="mt-4 rounded-xl border border-red-200 bg-red-50 p-4">
          <div className="mb-2 flex items-center gap-2">
            <AlertTriangle className="h-4 w-4 text-red-600" strokeWidth={2} />
            <span className="text-[13px] font-bold text-red-700">
              {domainConfig.attentionLabel ?? "Perlu perhatian bila"}
            </span>
          </div>
          <p className="text-[14px] leading-relaxed text-red-800">{card.summary?.perhatian}</p>
        </div>

        {/* CTA Konsultasi — hanya kartu domain DK */}
        {card.domain === 'DK' && <KonsultasiCTA />}

        {/* Akar Keluarga: Nilai Keislaman — ditampilkan bila orang tua memilih akar islam */}
        {akarKeluarga === 'islam' && ISLAMIC_PANELS[card.ageKey] && (
          <IslamicPanelCard panel={ISLAMIC_PANELS[card.ageKey]} />
        )}

        {/* Sudah Dibaca, after content, before next card */}
        <button
          type="button"
          onClick={() => toggleRead(card.id)}
          className={`mt-5 flex w-full items-center justify-center gap-2 rounded-xl border py-3 text-[14px] font-bold transition ${
            read
              ? 'border-stv-green bg-stv-green-tint text-stv-green hover:bg-stv-green hover:text-white'
              : 'border-stv-border bg-white text-stv-muted hover:border-stv-green hover:text-stv-green'
          }`}
        >
          <CheckCircle2 className="h-4 w-4" strokeWidth={2} />
          {read ? 'Sudah Dibaca' : 'Tandai Sudah Dibaca'}
        </button>

        {/* Scientific CTA, shown only when content exists */}
        {((card.scientific.sections?.length ?? 0) > 0 || (card.scientific.paragraphs?.length ?? 0) > 0) && (
          <button
            type="button"
            onClick={() => navigate(`${basePath}/knowledge/${card.id}/ilmiah`)}
            className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl border border-amber-300 bg-amber-50 px-4 py-3 text-[14px] font-bold text-amber-700 transition hover:bg-amber-100"
          >
            <FlaskConical className="h-4 w-4" strokeWidth={2} />
            Detail ilmiah terkait ini
          </button>
        )}

        {/* Sources */}
        {card.sources.length > 0 && (
          <div className="mt-5 flex items-start gap-2 text-[12px] text-stv-muted">
            <BookOpen className="mt-0.5 h-3.5 w-3.5 shrink-0" strokeWidth={2} />
            <div><span className="font-semibold">Sumber: </span><TautanSumber sumber={card.sources} /></div>
          </div>
        )}

        {/* Next card */}
        {nextCard && (
          <button
            type="button"
            onClick={() => navigate(`${basePath}/knowledge/${nextCard.id}`)}
            className="mt-6 flex w-full items-center justify-between gap-3 rounded-2xl border-2 border-stv-navy/10 bg-white px-5 py-4 text-left transition hover:border-stv-navy/30 hover:shadow-[0_4px_16px_rgba(16,58,107,.08)]"
          >
            <div className="min-w-0">
              <p className="mb-0.5 text-[11px] font-bold uppercase tracking-wider text-stv-muted">Kartu Berikutnya</p>
              <p className="truncate font-bricolage text-[15px] font-bold text-stv-navy">{nextCard.title}</p>
              <p className="text-[12px] text-stv-muted">{DOMAIN_MAP[nextCard.domain].label}</p>
            </div>
            <ArrowRight className="h-5 w-5 shrink-0 text-stv-navy" strokeWidth={2} />
          </button>
        )}

      </div>
    </div>
  );
}
