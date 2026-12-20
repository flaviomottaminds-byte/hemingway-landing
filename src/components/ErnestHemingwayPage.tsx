import {
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  Compass,
  ExternalLink,
  Feather,
  Globe,
  GraduationCap,
  MapPin,
  Quote,
  Sparkles,
} from 'lucide-react'
import { hemingwayTranslations } from '../translations/hemingwayTranslations'
import type { Language } from '../translations/translations'

interface ErnestHemingwayPageProps {
  lang: Language
  avaUrl: string
  onBackHome: (scrollToId?: string) => void
}

export function ErnestHemingwayPage({
  lang,
  avaUrl,
  onBackHome,
}: ErnestHemingwayPageProps) {
  const t = hemingwayTranslations[lang]

  const getPrincipleIcon = (index: number) => {
    switch (index) {
      case 0:
        return <Feather className="w-6 h-6 text-[#D4AF37]" />
      case 1:
        return <Compass className="w-6 h-6 text-[#D4AF37]" />
      default:
        return <Globe className="w-6 h-6 text-[#D4AF37]" />
    }
  }

  return (
    <main className="flex-1 bg-[#F8FAFC] text-[#0F172A]">
      {/* =====================================================================
          HERO DA SUBPÁGINA: ERNEST HEMINGWAY
      ===================================================================== */}
      <section className="relative pt-28 pb-16 sm:pt-36 sm:pb-24 bg-[#0F172A] text-white overflow-hidden">
        <div
          className="absolute inset-0 pointer-events-none opacity-30"
          style={{
            backgroundImage:
              'radial-gradient(circle at 20% 25%, rgba(212, 175, 55, 0.25) 0%, transparent 45%), radial-gradient(circle at 80% 75%, rgba(212, 175, 55, 0.16) 0%, transparent 50%)',
          }}
        />
        <div
          className="absolute inset-0 pointer-events-none opacity-[0.04]"
          style={{
            backgroundImage:
              'linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)',
            backgroundSize: '48px 48px',
          }}
        />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Botão Voltar para a Página Inicial */}
          <div className="mb-8">
            <button
              type="button"
              onClick={() => onBackHome()}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-[#D4AF37]/40 text-xs sm:text-sm font-bold text-[#F3E5AB] transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4 text-[#D4AF37]" />
              <span>{t.backToHome}</span>
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Texto Principal */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#D4AF37]/15 border border-[#D4AF37]/40 text-[#F3E5AB] text-xs font-bold tracking-wider uppercase">
                <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
                <span>{t.eyebrow}</span>
              </div>

              <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-[1.12] text-white">
                {t.title}
                <span className="gold-gradient-text font-serif-display italic">
                  {t.titleHighlight}
                </span>
              </h1>

              <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl">
                {t.subtitle}
              </p>

              {/* Citação Emblemática */}
              <div className="rounded-2xl bg-white/5 border border-[#D4AF37]/35 p-6 space-y-3">
                <Quote className="w-6 h-6 text-[#D4AF37] opacity-80" />
                <p className="font-serif-display italic text-lg sm:text-xl text-[#F3E5AB] leading-relaxed">
                  {t.quoteText}
                </p>
                <p className="text-xs font-extrabold uppercase tracking-widest text-[#D4AF37]">
                  — {t.quoteAuthor}
                </p>
              </div>
            </div>

            {/* Retrato Editorial */}
            <div className="lg:col-span-5">
              <div className="relative mx-auto max-w-sm lg:max-w-md">
                <div className="rounded-3xl overflow-hidden border-2 border-[#D4AF37]/60 shadow-2xl bg-[#090E1A]">
                  <img
                    src="/ernest-hemingway.jpg"
                    alt={t.portraitCaption}
                    className="w-full aspect-[3/4] object-cover object-top"
                  />
                  <div className="p-5 bg-[#0F172A] border-t border-[#D4AF37]/30 space-y-1">
                    <div className="flex items-center gap-2">
                      <Award className="w-4 h-4 text-[#D4AF37] shrink-0" />
                      <h2 className="text-sm sm:text-base font-extrabold text-white">
                        {t.portraitCaption}
                      </h2>
                    </div>
                    <p className="text-xs text-[#F3E5AB]/90 font-medium">
                      {t.portraitYears}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          POR QUE HEMINGWAY SCHOOL?
      ===================================================================== */}
      <section className="py-16 sm:py-24 bg-white border-b border-slate-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-[#0F172A] text-[#D4AF37] flex items-center justify-center shrink-0">
              <BookOpen className="w-5 h-5" />
            </div>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-[#0F172A] tracking-tight">
              {t.whyNameTitle}
            </h2>
          </div>

          <div className="space-y-5 text-base sm:text-lg text-slate-600 leading-relaxed">
            {t.whyNameParagraphs.map((paragraph, idx) => (
              <p
                key={idx}
                className={
                  idx === 2
                    ? 'p-6 rounded-2xl bg-[#FAF8F2] border-l-4 border-[#D4AF37] text-[#0F172A] font-medium'
                    : ''
                }
              >
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          3 PRINCÍPIOS APLICADOS AO ENSINO
      ===================================================================== */}
      <section className="py-16 sm:py-24 bg-[#F8FAFC] border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center space-y-3">
            <h2 className="text-2xl sm:text-4xl font-extrabold text-[#0F172A] tracking-tight">
              {t.principlesTitle}
            </h2>
            <p className="text-base sm:text-lg text-slate-600">
              {t.principlesSubtitle}
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-7">
            {t.principles.map((p, idx) => (
              <article
                key={idx}
                className="rounded-3xl bg-white border border-slate-200 hover:border-[#D4AF37] p-7 shadow-sm transition-all flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className="w-12 h-12 rounded-2xl bg-[#0F172A] border border-[#D4AF37]/40 flex items-center justify-center shadow-md">
                    {getPrincipleIcon(idx)}
                  </div>
                  <span className="inline-block text-[11px] font-extrabold uppercase tracking-wider text-[#B89024]">
                    {p.tag}
                  </span>
                  <h3 className="text-xl font-extrabold text-[#0F172A]">
                    {p.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {p.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          LINHA DO TEMPO HISTÓRICA
      ===================================================================== */}
      <section className="py-16 sm:py-24 bg-[#0F172A] text-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-3 max-w-2xl mx-auto">
            <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
              {t.timelineTitle}
            </h2>
            <p className="text-sm sm:text-base text-slate-300">
              {t.timelineSubtitle}
            </p>
          </div>

          <div className="mt-12 space-y-6">
            {t.timeline.map((item, idx) => (
              <div
                key={idx}
                className="rounded-2xl bg-[#1E293B]/90 border border-white/10 hover:border-[#D4AF37]/50 p-6 sm:p-8 flex flex-col sm:flex-row gap-5 sm:gap-8 items-start transition-colors"
              >
                <div className="shrink-0">
                  <span className="inline-block px-4 py-1.5 rounded-xl bg-[#D4AF37] text-[#0F172A] text-sm font-extrabold tracking-wider">
                    {item.year}
                  </span>
                  <div className="flex items-center gap-1.5 text-xs text-slate-300 mt-2">
                    <MapPin className="w-3.5 h-3.5 text-[#D4AF37]" />
                    <span>{item.location}</span>
                  </div>
                </div>

                <div className="space-y-2">
                  <h3 className="text-lg sm:text-xl font-extrabold text-white">
                    {item.title}
                  </h3>
                  <p className="text-sm text-slate-300 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Box Final de Conversão */}
          <div className="mt-14 rounded-3xl bg-gradient-to-r from-[#1E293B] to-[#0B1221] border border-[#D4AF37]/40 p-8 sm:p-10 flex flex-col lg:flex-row items-center justify-between gap-6">
            <div className="space-y-2 text-center lg:text-left max-w-xl">
              <h3 className="text-xl sm:text-2xl font-extrabold text-white">
                {t.ctaBoxTitle}
              </h3>
              <p className="text-sm sm:text-base text-slate-300">
                {t.ctaBoxDesc}
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0 w-full lg:w-auto">
              <button
                type="button"
                onClick={() => onBackHome('trilhas')}
                className="px-6 py-3.5 rounded-xl text-sm font-extrabold gold-button-primary inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>{t.ctaExploreTracks}</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <a
                href={avaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-3.5 rounded-xl text-sm font-bold bg-white/5 hover:bg-white/10 text-white border border-[#D4AF37]/50 inline-flex items-center justify-center gap-2 transition-colors"
              >
                <GraduationCap className="w-4 h-4 text-[#D4AF37]" />
                <span>{t.ctaAccessAva}</span>
                <ExternalLink className="w-3.5 h-3.5 text-[#D4AF37]" />
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
