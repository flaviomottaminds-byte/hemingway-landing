import {
  ArrowLeft,
  ArrowRight,
  FileText,
  Mail,
  ShieldCheck,
} from 'lucide-react'
import { legalTranslations } from '../translations/legalTranslations'
import type { Language } from '../translations/translations'

interface LegalPageProps {
  lang: Language
  type: 'terms' | 'privacy'
  onBackHome: () => void
  onSwitchLegal: (target: 'terms' | 'privacy') => void
}

export function LegalPage({
  lang,
  type,
  onBackHome,
  onSwitchLegal,
}: LegalPageProps) {
  const lt = legalTranslations[lang]
  const isTerms = type === 'terms'
  const headerInfo = isTerms ? lt.terms : lt.privacy

  return (
    <main className="flex-1 bg-[#F8FAFC] text-[#0F172A]">
      {/* Cabeçalho Institucional da Página Legal */}
      <section className="relative pt-28 pb-14 sm:pt-36 sm:pb-16 bg-[#0F172A] text-white overflow-hidden">
        <div
          className="absolute inset-0 pointer-events-none opacity-25"
          style={{
            backgroundImage:
              'radial-gradient(circle at 20% 25%, rgba(212, 175, 55, 0.25) 0%, transparent 45%)',
          }}
        />

        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div>
            <button
              type="button"
              onClick={onBackHome}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-[#D4AF37]/40 text-xs sm:text-sm font-bold text-[#F3E5AB] transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4 text-[#D4AF37]" />
              <span>{lt.backToHome}</span>
            </button>
          </div>

          <div className="space-y-3">
            <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#D4AF37]/15 border border-[#D4AF37]/40 text-[#F3E5AB] text-xs font-extrabold tracking-widest uppercase">
              {isTerms ? (
                <FileText className="w-3.5 h-3.5 text-[#D4AF37]" />
              ) : (
                <ShieldCheck className="w-3.5 h-3.5 text-[#D4AF37]" />
              )}
              <span>{headerInfo.eyebrow}</span>
            </span>

            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white">
              {headerInfo.title}
            </h1>

            <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-2xl">
              {headerInfo.subtitle}
            </p>
          </div>
        </div>
      </section>

      {/* Conteúdo Principal */}
      <section className="py-14 sm:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          {isTerms ? (
            <>
              <div className="space-y-4">
                {lt.terms.clauses.map((clause, idx) => (
                  <article
                    key={idx}
                    className="rounded-2xl bg-white border border-slate-200 p-6 sm:p-7 shadow-xs space-y-2"
                  >
                    <h2 className="text-base sm:text-lg font-extrabold text-[#0F172A]">
                      {clause.title}
                    </h2>
                    <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                      {clause.body}
                    </p>
                  </article>
                ))}
              </div>

              {/* Contrato do aluno (resumo) */}
              <div className="rounded-3xl bg-[#FAF8F2] border-2 border-[#D4AF37]/60 p-6 sm:p-8 space-y-2 shadow-sm">
                <h2 className="text-base sm:text-lg font-extrabold text-[#0F172A]">
                  {lt.terms.summaryTitle}
                </h2>
                <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                  {lt.terms.summaryBody}
                </p>
              </div>
            </>
          ) : (
            <div className="rounded-3xl bg-white border border-slate-200 p-7 sm:p-10 shadow-sm space-y-5">
              {lt.privacy.paragraphs.map((p, idx) => (
                <p
                  key={idx}
                  className="text-sm sm:text-base text-slate-700 leading-relaxed"
                >
                  {p}
                </p>
              ))}

              <div className="pt-4 border-t border-slate-200 flex flex-wrap items-center gap-2 text-sm">
                <Mail className="w-4 h-4 text-[#B89024]" />
                <span className="font-semibold text-slate-600">
                  {lt.privacy.contactLabel}
                </span>
                <a
                  href={`mailto:${lt.supportEmail}`}
                  className="font-extrabold text-[#0F172A] hover:text-[#B89024] underline decoration-[#D4AF37]"
                >
                  {lt.supportEmail}
                </a>
              </div>
            </div>
          )}

          {/* Navegação entre Termos e Privacidade */}
          <div className="pt-4 flex flex-col sm:flex-row items-center justify-between gap-4">
            <button
              type="button"
              onClick={onBackHome}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-bold text-[#0F172A] bg-white hover:bg-slate-100 border border-slate-300 transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>{lt.backToHome}</span>
            </button>

            <button
              type="button"
              onClick={() => onSwitchLegal(isTerms ? 'privacy' : 'terms')}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-extrabold gold-button-primary cursor-pointer"
            >
              <span>
                {isTerms
                  ? lt.terms.switchToPrivacyLabel
                  : lt.privacy.switchToTermsLabel}
              </span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>
    </main>
  )
}
