import { useEffect } from 'react'
import {
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  CalendarClock,
  Check,
  CheckCircle2,
  Clock,
  ExternalLink,
  Globe,
  GraduationCap,
  Mail,
  Phone,
  ShieldCheck,
} from 'lucide-react'
import {
  STRIPE_CHECKOUT_LINKS,
  getEmailHref,
  getPhoneHref,
} from '../config/siteConfig'
import {
  trackInitiateCheckout,
  trackViewContent,
} from '../utils/metaPixel'
import {
  translations,
  type CourseTrack,
  type Language,
} from '../translations/translations'

interface TrackDetailPageProps {
  lang: Language
  track: CourseTrack
  avaUrl: string
  onBackToTracks: () => void
  onSelectTrack: (trackId: string) => void
}

export function TrackDetailPage({
  lang,
  track,
  avaUrl,
  onBackToTracks,
  onSelectTrack,
}: TrackDetailPageProps) {
  const t = translations[lang]
  const ts = t.tracksSection
  const otherTracks = ts.tracks.filter((item) => item.id !== track.id)
  const checkout = STRIPE_CHECKOUT_LINKS[track.id]

  const phoneHref = getPhoneHref()
  const emailHref = getEmailHref(
    lang,
    `Secretaria Hemingway School — Informações sobre ${track.title}`,
  )

  useEffect(() => {
    trackViewContent({
      contentName: track.title,
      trackId: track.id,
      value: 350,
      language: lang,
    })
  }, [track.id, track.title, lang])

  return (
    <main className="flex-1 bg-[#F8FAFC] text-[#0F172A]">
      {/* =====================================================================
          HERO DA TRILHA
      ===================================================================== */}
      <section className="relative pt-28 pb-16 sm:pt-36 sm:pb-20 bg-[#0F172A] text-white overflow-hidden">
        <div
          className="absolute inset-0 pointer-events-none opacity-30"
          style={{
            backgroundImage:
              'radial-gradient(circle at 20% 25%, rgba(212, 175, 55, 0.25) 0%, transparent 45%), radial-gradient(circle at 80% 75%, rgba(212, 175, 55, 0.16) 0%, transparent 50%)',
          }}
        />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <button
              type="button"
              onClick={onBackToTracks}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-[#D4AF37]/40 text-xs sm:text-sm font-bold text-[#F3E5AB] transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4 text-[#D4AF37]" />
              <span>{ts.backToTracksBtn}</span>
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Esquerda: Título, Subtítulo, Descrição e Metadados */}
            <div className="lg:col-span-7 space-y-6">
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#D4AF37]/15 border border-[#D4AF37]/40 text-[#F3E5AB] text-xs font-extrabold tracking-wider uppercase">
                {track.categoryTag}
              </span>

              <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-[1.12] text-white">
                {track.title}
              </h1>

              <p className="text-base sm:text-xl text-[#F3E5AB] font-semibold">
                {track.subtitle}
              </p>

              <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-2xl">
                {track.description}
              </p>

              {/* Chips de Metadados */}
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <span className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white/5 border border-white/15 text-xs sm:text-sm font-bold text-white">
                  <Clock className="w-4 h-4 text-[#D4AF37]" />
                  <span>{track.workload}</span>
                </span>
                <span className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white/5 border border-white/15 text-xs sm:text-sm font-bold text-white">
                  <BookOpen className="w-4 h-4 text-[#D4AF37]" />
                  <span>{track.modulesCount}</span>
                </span>
                <span className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white/5 border border-white/15 text-xs sm:text-sm font-bold text-white">
                  <Globe className="w-4 h-4 text-[#D4AF37]" />
                  <span>{track.languagesLabel}</span>
                </span>
                <span className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#D4AF37]/20 border border-[#D4AF37]/50 text-xs sm:text-sm font-extrabold text-[#F3E5AB]">
                  <Award className="w-4 h-4 text-[#D4AF37]" />
                  <span>{track.certificateBadge}</span>
                </span>
              </div>
            </div>

            {/* Direita: Card de Investimento, O que está incluído e Matrícula */}
            <div className="lg:col-span-5">
              <div className="rounded-3xl bg-[#1E293B] border-2 border-[#D4AF37] p-6 sm:p-8 shadow-2xl space-y-6">
                <div className="flex items-baseline justify-between gap-4 pb-5 border-b border-white/10">
                  <div>
                    <span className="text-xs font-extrabold uppercase tracking-wider text-[#D4AF37] block">
                      {ts.tuitionLabel}
                    </span>
                    <div className="text-3xl sm:text-4xl font-extrabold text-white mt-0.5">
                      {ts.priceMain}
                    </div>
                    <p className="text-xs sm:text-sm text-[#F3E5AB] font-semibold mt-1">
                      {ts.priceInstallments}
                    </p>
                  </div>

                  <div className="text-right space-y-1">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-400/40 text-emerald-300 text-[11px] font-extrabold">
                      <ShieldCheck className="w-3.5 h-3.5" />
                      <span>{ts.guaranteeLabel}</span>
                    </span>
                    <span className="flex items-center justify-end gap-1.5 text-[11px] text-slate-300 font-semibold">
                      <CalendarClock className="w-3.5 h-3.5 text-[#D4AF37]" />
                      <span>{ts.accessLabel}</span>
                    </span>
                  </div>
                </div>

                {/* O que está incluído */}
                <div className="space-y-3">
                  <h2 className="text-xs font-extrabold uppercase tracking-wider text-[#D4AF37]">
                    {ts.whatsIncludedTitle}
                  </h2>
                  <ul className="space-y-2.5">
                    {ts.whatsIncludedItems.map((item, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-200 font-medium"
                      >
                        <CheckCircle2 className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Botões de Matrícula Direta (Stripe Checkout) + Contato Secundário */}
                <div className="space-y-3 pt-2">
                  {checkout && (
                    <>
                      <a
                        href={checkout.cashUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() =>
                          trackInitiateCheckout({
                            trackId: track.id,
                            trackTitle: track.title,
                            plan: 'cash',
                            value: 350,
                            language: lang,
                          })
                        }
                        className="w-full py-4 px-5 rounded-xl text-sm sm:text-base font-extrabold gold-button-primary flex items-center justify-center gap-2"
                      >
                        <span>{ts.checkoutCashBtn}</span>
                        <ExternalLink className="w-4 h-4 shrink-0" />
                      </a>

                      <a
                        href={checkout.installmentsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() =>
                          trackInitiateCheckout({
                            trackId: track.id,
                            trackTitle: track.title,
                            plan: 'installments',
                            value: 116.67,
                            language: lang,
                          })
                        }
                        className="w-full py-3.5 px-5 rounded-xl text-sm font-extrabold bg-white/10 hover:bg-white/15 text-[#F3E5AB] border border-[#D4AF37]/60 flex items-center justify-center gap-2 transition-colors"
                      >
                        <span>{ts.checkoutInstallmentsBtn}</span>
                        <ExternalLink className="w-4 h-4 text-[#D4AF37] shrink-0" />
                      </a>
                    </>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
                    <a
                      href={phoneHref}
                      className="py-3 px-4 rounded-xl text-xs font-bold bg-white/5 hover:bg-white/10 text-white border border-[#D4AF37]/40 flex items-center justify-center gap-2 transition-colors"
                    >
                      <Phone className="w-4 h-4 text-[#D4AF37] shrink-0" />
                      <span>{ts.enrollOptionContactBtn}</span>
                    </a>
                    <a
                      href={emailHref}
                      className="py-3 px-4 rounded-xl text-xs font-bold bg-white/5 hover:bg-white/10 text-slate-200 border border-white/20 flex items-center justify-center gap-2 transition-colors"
                    >
                      <Mail className="w-4 h-4 text-[#D4AF37] shrink-0" />
                      <span>{ts.enrollOptionEmailBtn}</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          EMENTA COMPLETA + DIFERENCIAIS DA TRILHA
      ===================================================================== */}
      <section className="py-16 sm:py-24 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Ementa Completa (4 Módulos) */}
            <div className="lg:col-span-7 space-y-6">
              <div>
                <span className="text-xs font-extrabold uppercase tracking-widest text-[#B89024]">
                  {ts.syllabusModalTitle}
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0F172A] mt-1">
                  {track.modulesCount} • {track.workload}
                </h2>
              </div>

              <div className="space-y-4">
                {track.syllabus.map((mod, idx) => (
                  <div
                    key={idx}
                    className="p-6 rounded-2xl bg-[#F8FAFC] border border-slate-200 hover:border-[#D4AF37] transition-colors space-y-1.5"
                  >
                    <h3 className="text-base sm:text-lg font-extrabold text-[#0F172A]">
                      {mod.module}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {mod.topics}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Destaques + Impacto na Carreira */}
            <div className="lg:col-span-5 space-y-6">
              <div className="rounded-3xl bg-[#FAF8F2] border border-[#D4AF37]/50 p-6 sm:p-8 space-y-5">
                <h3 className="text-lg sm:text-xl font-extrabold text-[#0F172A]">
                  {track.detailsLabel}
                </h3>
                <ul className="space-y-3">
                  {track.highlights.map((h, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-3 text-sm text-slate-700 font-medium"
                    >
                      <div className="w-5 h-5 rounded-full bg-[#D4AF37]/25 text-[#0F172A] flex items-center justify-center shrink-0 mt-0.5">
                        <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                      </div>
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>

                <div className="pt-4 border-t border-[#D4AF37]/30">
                  <span className="text-xs font-extrabold uppercase tracking-wider text-[#B89024] block">
                    {ts.careerOutcomeLabel}
                  </span>
                  <p className="text-sm font-semibold text-[#0F172A] mt-1 leading-relaxed">
                    {track.careerImpact}
                  </p>
                </div>
              </div>

              {/* Acesso Direto ao AVA */}
              <div className="rounded-2xl bg-[#0F172A] text-white p-6 flex items-center justify-between gap-4 border border-[#D4AF37]/40">
                <div>
                  <p className="text-xs font-extrabold uppercase tracking-wider text-[#D4AF37]">
                    ava.hemingwayschool.com
                  </p>
                  <p className="text-sm font-bold mt-0.5">
                    {t.header.studentPortalBtn}
                  </p>
                </div>
                <a
                  href={avaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2.5 rounded-xl text-xs font-extrabold gold-button-primary inline-flex items-center gap-1.5 shrink-0"
                >
                  <GraduationCap className="w-4 h-4" />
                  <span>{t.header.studentPortalShort}</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          OUTRAS TRILHAS DISPONÍVEIS
      ===================================================================== */}
      <section className="py-16 bg-[#F8FAFC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-extrabold text-[#0F172A] mb-8">
            {ts.title}
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {otherTracks.map((other) => (
              <div
                key={other.id}
                className="rounded-2xl bg-white border border-slate-200 hover:border-[#D4AF37] p-6 flex flex-col justify-between gap-4 transition-all shadow-xs"
              >
                <div className="space-y-2">
                  <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#B89024]">
                    {other.workload} • {other.modulesCount}
                  </span>
                  <h3 className="text-base font-extrabold text-[#0F172A]">
                    {other.title}
                  </h3>
                  <p className="text-xs text-slate-600 line-clamp-2">
                    {other.subtitle}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onSelectTrack(other.id)}
                  className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#0F172A] hover:text-[#B89024] cursor-pointer"
                >
                  <span>{ts.viewFullTrackBtn}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}
