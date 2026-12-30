import { useState, useEffect, useRef } from 'react'
import {
  Award,
  BookOpen,
  Building2,
  CalendarClock,
  CheckCircle2,
  ChevronDown,
  Clock,
  ExternalLink,
  FileText,
  Globe,
  GraduationCap,
  HelpCircle,
  Layers,
  Mail,
  MapPin,
  Menu,
  Phone,
  ShieldCheck,
  Sparkles,
  Star,
  TrendingUp,
  UtensilsCrossed,
  Briefcase,
  Scale,
  Languages,
  X,
  ArrowRight,
  Lock,
  Check,
} from 'lucide-react'
import { translations, type Language, type CourseTrack } from './translations/translations'
import { hemingwayTranslations } from './translations/hemingwayTranslations'
import { ErnestHemingwayPage } from './components/ErnestHemingwayPage'
import { TrackDetailPage } from './components/TrackDetailPage'
import {
  CONTACT_CONFIG,
  SHOW_TESTIMONIALS,
  STRIPE_CHECKOUT_LINKS,
  TRACK_SLUGS,
  WHATSAPP_URL,
  getEmailHref,
  getPhoneHref,
  getTrackIdByPath,
} from './config/siteConfig'
import {
  trackInitiateCheckout,
  trackPageView,
  trackViewContent,
  trackWhatsAppClick,
} from './utils/metaPixel'

const AVA_URL = 'https://ava.hemingwayschool.com'

function WhatsAppIcon({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M16.004 2.667C8.64 2.667 2.667 8.64 2.667 16.004c0 2.352.616 4.648 1.787 6.672L2.667 29.333l6.816-1.787a13.28 13.28 0 0 0 6.521 1.707h.005c7.36 0 13.324-5.973 13.324-13.337 0-3.56-1.387-6.907-3.904-9.424A13.24 13.24 0 0 0 16.004 2.667zm7.765 18.891c-.325.917-1.904 1.755-2.64 1.861-.672.096-1.525.139-2.464-.16-.565-.181-1.291-.421-2.219-.821-3.904-1.685-6.453-5.611-6.651-5.872-.192-.261-1.584-2.107-1.584-4.021 0-1.915 1.003-2.859 1.36-3.248.357-.389.779-.485 1.04-.485.261 0 .523.005.752.016.24.011.565-.091.885.677.325.784 1.109 2.704 1.205 2.901.096.197.16.427.032.688-.128.261-.192.427-.384.651-.192.224-.405.501-.576.672-.192.192-.395.4-.171.784.224.384.997 1.643 2.139 2.661 1.472 1.312 2.715 1.723 3.099 1.915.384.192.608.16.832-.096.224-.256.96-1.12 1.216-1.504.256-.384.512-.32.864-.192.352.128 2.24 1.056 2.624 1.248.384.192.64.288.736.448.096.16.096.928-.229 1.845z" />
    </svg>
  )
}

export function App() {
  const [lang, setLang] = useState<Language>(() => {
    const saved = localStorage.getItem('hemingway_landing_lang') as Language | null
    if (saved === 'pt' || saved === 'en' || saved === 'es') {
      return saved
    }
    return 'pt'
  })

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0)
  const [selectedSyllabusTrack, setSelectedSyllabusTrack] = useState<CourseTrack | null>(null)
  const [selectedEnrollTrack, setSelectedEnrollTrack] = useState<CourseTrack | null>(null)
  const [legalModalType, setLegalModalType] = useState<'terms' | 'privacy' | null>(null)
  const [isScrolled, setIsScrolled] = useState(false)
  const [currentPage, setCurrentPage] = useState<'home' | 'ernest-hemingway' | 'track'>(() => {
    const path = window.location.pathname
    if (path === '/ernest-hemingway') return 'ernest-hemingway'
    if (getTrackIdByPath(path)) return 'track'
    return 'home'
  })
  const [activeTrackId, setActiveTrackId] = useState<string | null>(() =>
    getTrackIdByPath(window.location.pathname),
  )

  const t = translations[lang]
  const ht = hemingwayTranslations[lang]
  const activeTrack =
    activeTrackId ? t.tracksSection.tracks.find((tr) => tr.id === activeTrackId) || null : null

  const isFirstPageViewRef = useRef(true)
  const tracksSectionRef = useRef<HTMLElement | null>(null)
  const hasTrackedTracksViewRef = useRef(false)

  useEffect(() => {
    if (isFirstPageViewRef.current) {
      isFirstPageViewRef.current = false
      return
    }
    trackPageView()
  }, [lang, currentPage, activeTrackId])

  useEffect(() => {
    if (currentPage !== 'home') {
      hasTrackedTracksViewRef.current = false
      return
    }
    const el = tracksSectionRef.current
    if (!el || typeof IntersectionObserver === 'undefined') return

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting && !hasTrackedTracksViewRef.current) {
            hasTrackedTracksViewRef.current = true
            trackViewContent({
              contentName: t.tracksSection.title,
              language: lang,
            })
            observer.disconnect()
          }
        }
      },
      { threshold: 0.2 },
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [currentPage, lang, t.tracksSection.title])

  useEffect(() => {
    localStorage.setItem('hemingway_landing_lang', lang)
    document.documentElement.lang = lang

    let pageTitle = t.meta.title
    let pageDescription = t.hero.subheadline
    if (currentPage === 'ernest-hemingway') {
      pageTitle = ht.metaTitle
      pageDescription = ht.subtitle
    } else if (currentPage === 'track' && activeTrack) {
      pageTitle = activeTrack.seoTitle
      pageDescription = activeTrack.seoDescription
    }

    document.title = pageTitle
    const metaDesc = document.querySelector('meta[name="description"]')
    if (metaDesc) {
      metaDesc.setAttribute('content', pageDescription)
    }
  }, [lang, currentPage, activeTrack, t.meta.title, t.hero.subheadline, ht.metaTitle, ht.subtitle])

  useEffect(() => {
    const handlePopState = () => {
      const path = window.location.pathname
      const trackId = getTrackIdByPath(path)
      if (path === '/ernest-hemingway') {
        setCurrentPage('ernest-hemingway')
        setActiveTrackId(null)
      } else if (trackId) {
        setCurrentPage('track')
        setActiveTrackId(trackId)
      } else {
        setCurrentPage('home')
        setActiveTrackId(null)
      }
    }
    window.addEventListener('popstate', handlePopState)
    return () => window.removeEventListener('popstate', handlePopState)
  }, [])

  const navigateToHemingway = () => {
    if (window.location.pathname !== '/ernest-hemingway') {
      window.history.pushState({}, '', '/ernest-hemingway')
    }
    setCurrentPage('ernest-hemingway')
    setActiveTrackId(null)
    setMobileMenuOpen(false)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const navigateToTrack = (trackId: string) => {
    const slug = TRACK_SLUGS[trackId]
    if (slug && window.location.pathname !== slug) {
      window.history.pushState({}, '', slug)
    }
    setActiveTrackId(trackId)
    setCurrentPage('track')
    setMobileMenuOpen(false)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const navigateToHome = (scrollToId?: string) => {
    if (window.location.pathname !== '/') {
      window.history.pushState({}, '', scrollToId ? `/#${scrollToId}` : '/')
    }
    setCurrentPage('home')
    setActiveTrackId(null)
    setMobileMenuOpen(false)
    if (scrollToId) {
      setTimeout(() => {
        document.getElementById(scrollToId)?.scrollIntoView({ behavior: 'smooth' })
      }, 60)
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 16)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const getTrackIcon = (trackId: string) => {
    switch (trackId) {
      case 'hospitality':
        return <UtensilsCrossed className="w-6 h-6 text-[#D4AF37]" />
      case 'leadership':
        return <Briefcase className="w-6 h-6 text-[#D4AF37]" />
      case 'integration':
        return <Scale className="w-6 h-6 text-[#D4AF37]" />
      case 'english':
        return <Languages className="w-6 h-6 text-[#D4AF37]" />
      default:
        return <GraduationCap className="w-6 h-6 text-[#D4AF37]" />
    }
  }

  const getPillarIcon = (index: number) => {
    switch (index) {
      case 0:
        return <Globe className="w-6 h-6 text-[#D4AF37]" />
      case 1:
        return <FileText className="w-6 h-6 text-[#D4AF37]" />
      case 2:
        return <Phone className="w-6 h-6 text-[#D4AF37]" />
      default:
        return <Award className="w-6 h-6 text-[#D4AF37]" />
    }
  }

  const handleLanguageChange = (newLang: Language) => {
    setLang(newLang)
    if (selectedSyllabusTrack) {
      const updated = translations[newLang].tracksSection.tracks.find(
        (tr) => tr.id === selectedSyllabusTrack.id,
      )
      if (updated) setSelectedSyllabusTrack(updated)
    }
    if (selectedEnrollTrack) {
      const updated = translations[newLang].tracksSection.tracks.find(
        (tr) => tr.id === selectedEnrollTrack.id,
      )
      if (updated) setSelectedEnrollTrack(updated)
    }
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-[#0F172A]">
      {/* =====================================================================
          1. HEADER FIXO (NAVEGAÇÃO INSTITUCIONAL + SELETOR PT/EN/ES + AVA)
      ===================================================================== */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'bg-[#0F172A]/98 backdrop-blur-md shadow-xl border-b border-[#D4AF37]/30 py-2.5'
            : 'bg-[#0F172A] border-b border-white/10 py-3.5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-3">
          {/* Logo Oficial Hemingway School */}
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault()
              navigateToHome()
            }}
            className="flex items-center gap-3 group focus:outline-none shrink-0"
            aria-label="Hemingway School Home"
          >
            <div className="h-11 sm:h-12 px-3 py-1 rounded-xl bg-white border-2 border-[#D4AF37]/70 shadow-md flex items-center justify-center group-hover:scale-[1.02] transition-transform">
              <img
                src="/logo-hemingway.png"
                alt="Hemingway School Official Logo"
                className="h-8 sm:h-9 w-auto object-contain"
              />
            </div>
            <div className="hidden xl:flex flex-col">
              <span className="text-[11px] font-bold tracking-[0.2em] uppercase text-[#D4AF37]">
                USA • Education
              </span>
              <span className="text-xs text-slate-300 font-medium">
                hemingwayschool.com
              </span>
            </div>
          </a>

          {/* Links de Navegação Rápida (Desktop) */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-1.5">
            <a
              href="/#sobre"
              onClick={(e) => {
                e.preventDefault()
                navigateToHome('sobre')
              }}
              className="px-2.5 py-2 rounded-lg text-sm font-semibold text-slate-200 hover:text-[#D4AF37] hover:bg-white/5 transition-colors"
            >
              {t.header.about}
            </a>
            <a
              href="/ernest-hemingway"
              onClick={(e) => {
                e.preventDefault()
                navigateToHemingway()
              }}
              className={`px-2.5 py-2 rounded-lg text-sm font-semibold transition-colors ${
                currentPage === 'ernest-hemingway'
                  ? 'text-[#D4AF37] bg-white/10'
                  : 'text-slate-200 hover:text-[#D4AF37] hover:bg-white/5'
              }`}
            >
              {ht.navLinkLabel}
            </a>
            <a
              href="/#trilhas"
              onClick={(e) => {
                e.preventDefault()
                navigateToHome('trilhas')
              }}
              className="px-2.5 py-2 rounded-lg text-sm font-semibold text-slate-200 hover:text-[#D4AF37] hover:bg-white/5 transition-colors"
            >
              {t.header.tracks}
            </a>
            <a
              href="/#metodologia"
              onClick={(e) => {
                e.preventDefault()
                navigateToHome('metodologia')
              }}
              className="px-2.5 py-2 rounded-lg text-sm font-semibold text-slate-200 hover:text-[#D4AF37] hover:bg-white/5 transition-colors"
            >
              {t.header.methodology}
            </a>
            <a
              href="/#certificacao"
              onClick={(e) => {
                e.preventDefault()
                navigateToHome('certificacao')
              }}
              className="px-2.5 py-2 rounded-lg text-sm font-semibold text-slate-200 hover:text-[#D4AF37] hover:bg-white/5 transition-colors"
            >
              {t.header.certification}
            </a>
            <a
              href="/#faq"
              onClick={(e) => {
                e.preventDefault()
                navigateToHome('faq')
              }}
              className="px-2.5 py-2 rounded-lg text-sm font-semibold text-slate-200 hover:text-[#D4AF37] hover:bg-white/5 transition-colors"
            >
              {t.header.faq}
            </a>
          </nav>

          {/* Direita: Seletor de Idioma Dinâmico (PT | EN | ES) + Botão Portal do Aluno (AVA) */}
          <div className="flex items-center gap-2.5 sm:gap-3">
            {/* Seletor de Idioma Dinâmico PT | EN | ES */}
            <div
              className="inline-flex items-center bg-[#1E293B] border border-[#D4AF37]/40 rounded-xl p-1 shadow-inner"
              role="group"
              aria-label={t.header.languageLabel}
            >
              {(['pt', 'en', 'es'] as Language[]).map((code) => {
                const isActive = lang === code
                return (
                  <button
                    key={code}
                    type="button"
                    onClick={() => handleLanguageChange(code)}
                    className={`px-2.5 py-1 rounded-lg text-xs font-extrabold uppercase tracking-wider transition-all cursor-pointer ${
                      isActive
                        ? 'bg-[#D4AF37] text-[#0F172A] shadow-sm scale-[1.02]'
                        : 'text-slate-300 hover:text-[#D4AF37] hover:bg-white/5'
                    }`}
                  >
                    {code.toUpperCase()}
                  </button>
                )
              })}
            </div>

            {/* Botão de Destaque: Portal do Aluno (AVA) */}
            <a
              href={AVA_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-extrabold gold-button-primary shrink-0"
            >
              <GraduationCap className="w-4 h-4 shrink-0" />
              <span>{t.header.studentPortalBtn}</span>
              <ExternalLink className="w-3.5 h-3.5 opacity-80" />
            </a>

            {/* Botão Menu Mobile */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-xl bg-[#1E293B] border border-white/15 text-white hover:text-[#D4AF37] focus:outline-none cursor-pointer"
              aria-label="Abrir Menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Menu Mobile Responsivo */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-[#0F172A] border-t border-white/10 px-4 pt-3 pb-5 space-y-2 shadow-2xl">
            <a
              href="/#sobre"
              onClick={(e) => {
                e.preventDefault()
                navigateToHome('sobre')
              }}
              className="block px-3.5 py-2.5 rounded-xl text-sm font-semibold text-slate-100 hover:bg-white/5 hover:text-[#D4AF37]"
            >
              {t.header.about}
            </a>
            <a
              href="/ernest-hemingway"
              onClick={(e) => {
                e.preventDefault()
                navigateToHemingway()
              }}
              className={`block px-3.5 py-2.5 rounded-xl text-sm font-semibold ${
                currentPage === 'ernest-hemingway'
                  ? 'bg-white/10 text-[#D4AF37]'
                  : 'text-slate-100 hover:bg-white/5 hover:text-[#D4AF37]'
              }`}
            >
              {ht.navLinkLabel}
            </a>
            <a
              href="/#trilhas"
              onClick={(e) => {
                e.preventDefault()
                navigateToHome('trilhas')
              }}
              className="block px-3.5 py-2.5 rounded-xl text-sm font-semibold text-slate-100 hover:bg-white/5 hover:text-[#D4AF37]"
            >
              {t.header.tracks}
            </a>
            <a
              href="/#metodologia"
              onClick={(e) => {
                e.preventDefault()
                navigateToHome('metodologia')
              }}
              className="block px-3.5 py-2.5 rounded-xl text-sm font-semibold text-slate-100 hover:bg-white/5 hover:text-[#D4AF37]"
            >
              {t.header.methodology}
            </a>
            <a
              href="/#certificacao"
              onClick={(e) => {
                e.preventDefault()
                navigateToHome('certificacao')
              }}
              className="block px-3.5 py-2.5 rounded-xl text-sm font-semibold text-slate-100 hover:bg-white/5 hover:text-[#D4AF37]"
            >
              {t.header.certification}
            </a>
            <a
              href="/#faq"
              onClick={(e) => {
                e.preventDefault()
                navigateToHome('faq')
              }}
              className="block px-3.5 py-2.5 rounded-xl text-sm font-semibold text-slate-100 hover:bg-white/5 hover:text-[#D4AF37]"
            >
              {t.header.faq}
            </a>
            <div className="pt-2">
              <a
                href={AVA_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-sm font-extrabold gold-button-primary"
              >
                <GraduationCap className="w-4 h-4" />
                <span>{t.header.studentPortalBtn}</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        )}
      </header>

      {currentPage === 'ernest-hemingway' ? (
        <ErnestHemingwayPage
          lang={lang}
          avaUrl={AVA_URL}
          onBackHome={navigateToHome}
        />
      ) : currentPage === 'track' && activeTrack ? (
        <TrackDetailPage
          lang={lang}
          track={activeTrack}
          avaUrl={AVA_URL}
          onBackToTracks={() => navigateToHome('trilhas')}
          onSelectTrack={navigateToTrack}
        />
      ) : (
        <>
          {/* =====================================================================
              2. HERO SECTION (DOBRA PRINCIPAL DE ALTA CONVERSÃO)
          ===================================================================== */}
      <section className="relative pt-28 pb-16 sm:pt-36 sm:pb-24 lg:pt-40 lg:pb-28 bg-[#0F172A] text-white overflow-hidden">
        {/* Efeitos de iluminação institucional */}
        <div
          className="absolute inset-0 pointer-events-none opacity-30"
          style={{
            backgroundImage:
              'radial-gradient(circle at 18% 22%, rgba(212, 175, 55, 0.25) 0%, transparent 45%), radial-gradient(circle at 85% 75%, rgba(212, 175, 55, 0.16) 0%, transparent 50%)',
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
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
            {/* Coluna Esquerda: Copy de Alta Conversão + CTAs */}
            <div className="lg:col-span-7 space-y-6 text-left">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#D4AF37]/15 border border-[#D4AF37]/40 text-[#F3E5AB] text-xs font-bold tracking-wider uppercase">
                <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
                <span>{t.hero.badge}</span>
              </div>

              <h1 className="text-3xl sm:text-5xl lg:text-[52px] font-extrabold tracking-tight leading-[1.12] text-white">
                {t.hero.headline}
                <span className="gold-gradient-text block sm:inline">
                  {t.hero.headlineHighlight}
                </span>
              </h1>

              <p className="text-base sm:text-lg lg:text-xl text-slate-300 leading-relaxed max-w-2xl font-normal">
                {t.hero.subheadline}
              </p>

              {/* CTAs Primário, Secundário e WhatsApp */}
              <div className="pt-2 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3.5 sm:gap-4">
                <a
                  href="#trilhas"
                  className="inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-xl text-base font-extrabold gold-button-primary"
                >
                  <span>{t.hero.primaryCta}</span>
                  <ArrowRight className="w-5 h-5" />
                </a>

                <a
                  href={AVA_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-xl text-base font-bold bg-white/5 hover:bg-white/10 text-white border border-[#D4AF37]/50 hover:border-[#D4AF37] transition-all"
                >
                  <GraduationCap className="w-5 h-5 text-[#D4AF37]" />
                  <span>{t.hero.secondaryCta}</span>
                  <ExternalLink className="w-4 h-4 text-[#D4AF37]" />
                </a>

                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackWhatsAppClick('hero', lang)}
                  className="inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-xl text-base font-extrabold bg-[#25D366] hover:bg-[#1EBE5D] text-[#0F172A] shadow-lg transition-all"
                >
                  <WhatsAppIcon className="w-5 h-5 shrink-0" />
                  <span>Talk on WhatsApp</span>
                </a>
              </div>

              {/* Selos de Confiança Rápida */}
              <div className="pt-4 grid grid-cols-1 sm:grid-cols-3 gap-3 border-t border-white/10">
                <div className="flex items-center gap-2.5 text-xs sm:text-sm text-slate-200">
                  <CheckCircle2 className="w-4 h-4 text-[#D4AF37] shrink-0" />
                  <span>{t.hero.trustItems.languages}</span>
                </div>
                <div className="flex items-center gap-2.5 text-xs sm:text-sm text-slate-200">
                  <CheckCircle2 className="w-4 h-4 text-[#D4AF37] shrink-0" />
                  <span>{t.hero.trustItems.certificate}</span>
                </div>
                <div className="flex items-center gap-2.5 text-xs sm:text-sm text-slate-200">
                  <CheckCircle2 className="w-4 h-4 text-[#D4AF37] shrink-0" />
                  <span>{t.hero.trustItems.liveSupport}</span>
                </div>
              </div>
            </div>

            {/* Coluna Direita: Imagem Editorial de Estudo e Dedicação nos EUA */}
            <div className="lg:col-span-5">
              <div className="relative mx-auto max-w-md lg:max-w-none">
                <div className="relative rounded-3xl overflow-hidden border-2 border-[#D4AF37]/50 shadow-2xl bg-[#0B1221]">
                  <img
                    src="/hero-study.jpg"
                    alt={t.hero.previewCard.title}
                    className="w-full aspect-[4/3] lg:aspect-[4/4.2] object-cover object-center"
                  />

                  {/* Gradiente sutil para legibilidade do selo inferior */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A] via-[#0F172A]/20 to-transparent pointer-events-none" />

                  {/* Selo superior discreto de idiomas */}
                  <div className="absolute top-4 right-4 flex items-center gap-1.5 bg-[#0F172A]/85 backdrop-blur-md border border-[#D4AF37]/40 px-3 py-1.5 rounded-full shadow-lg">
                    <Globe className="w-3.5 h-3.5 text-[#D4AF37]" />
                    <span className="text-[11px] font-extrabold tracking-wider text-white">
                      PT • EN • ES
                    </span>
                  </div>

                  {/* Card flutuante inferior com certificado e acesso ao AVA */}
                  <div className="absolute bottom-4 left-4 right-4 rounded-2xl bg-[#0F172A]/90 backdrop-blur-md border border-[#D4AF37]/40 p-4 flex items-center justify-between gap-3 shadow-xl">
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-10 h-10 rounded-xl bg-[#D4AF37] text-[#0F172A] flex items-center justify-center shrink-0 shadow-md">
                        <Award className="w-5 h-5" />
                      </div>
                      <div className="min-w-0">
                        <h4 className="text-xs sm:text-sm font-extrabold text-white">
                          {t.hero.previewCard.certReadyTitle}
                        </h4>
                        <p className="text-[11px] text-slate-300 leading-snug">
                          {t.hero.previewCard.certReadySub}
                        </p>
                      </div>
                    </div>

                    <a
                      href={AVA_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="shrink-0 inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#D4AF37]/15 hover:bg-[#D4AF37] text-[#D4AF37] hover:text-[#0F172A] border border-[#D4AF37]/40 text-[11px] font-extrabold transition-colors"
                    >
                      <span>AVA</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Barra de Métricas Institucionais */}
          <div className="mt-14 pt-10 border-t border-white/10 grid grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white/5 border border-white/10 rounded-2xl p-5 text-center">
              <div className="text-2xl sm:text-3xl font-extrabold text-[#D4AF37]">
                {t.hero.stats.studentsValue}
              </div>
              <div className="text-xs sm:text-sm text-slate-300 mt-1 font-medium">
                {t.hero.stats.studentsLabel}
              </div>
            </div>
            <div className="bg-white/5 border border-white/10 rounded-2xl p-5 text-center">
              <div className="text-2xl sm:text-3xl font-extrabold text-[#D4AF37]">
                {t.hero.stats.tracksValue}
              </div>
              <div className="text-xs sm:text-sm text-slate-300 mt-1 font-medium">
                {t.hero.stats.tracksLabel}
              </div>
            </div>
            <div className="bg-white/5 border border-white/10 rounded-2xl p-5 text-center">
              <div className="text-2xl sm:text-3xl font-extrabold text-[#D4AF37]">
                {t.hero.stats.languagesValue}
              </div>
              <div className="text-xs sm:text-sm text-slate-300 mt-1 font-medium">
                {t.hero.stats.languagesLabel}
              </div>
            </div>
            <div className="bg-white/5 border border-white/10 rounded-2xl p-5 text-center">
              <div className="text-2xl sm:text-3xl font-extrabold text-[#D4AF37]">
                {t.hero.stats.satisfactionValue}
              </div>
              <div className="text-xs sm:text-sm text-slate-300 mt-1 font-medium">
                {t.hero.stats.satisfactionLabel}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SEÇÃO INSTITUCIONAL: SOBRE A ESCOLA (#sobre)
      ===================================================================== */}
      <section id="sobre" className="py-20 sm:py-24 bg-white border-b border-slate-200/80 scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center space-y-4">
            <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#0F172A] text-[#D4AF37] text-xs font-extrabold tracking-widest uppercase">
              {t.about.eyebrow}
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-[#0F172A] tracking-tight">
              {t.about.title}
            </h2>
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
              {t.about.description}
            </p>
          </div>

          <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
            <div className="rounded-2xl bg-[#F8FAFC] border border-slate-200/90 p-7 hover:border-[#D4AF37] transition-all shadow-xs">
              <div className="w-12 h-12 rounded-xl bg-[#0F172A] text-[#D4AF37] flex items-center justify-center mb-5 shadow-md">
                <TrendingUp className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-extrabold text-[#0F172A] mb-2">
                {t.about.missionTitle}
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                {t.about.missionText}
              </p>
            </div>

            <div className="rounded-2xl bg-[#F8FAFC] border border-slate-200/90 p-7 hover:border-[#D4AF37] transition-all shadow-xs">
              <div className="w-12 h-12 rounded-xl bg-[#0F172A] text-[#D4AF37] flex items-center justify-center mb-5 shadow-md">
                <Globe className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-extrabold text-[#0F172A] mb-2">
                {t.about.visionTitle}
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                {t.about.visionText}
              </p>
            </div>

            <div className="rounded-2xl bg-[#F8FAFC] border border-slate-200/90 p-7 hover:border-[#D4AF37] transition-all shadow-xs">
              <div className="w-12 h-12 rounded-xl bg-[#0F172A] text-[#D4AF37] flex items-center justify-center mb-5 shadow-md">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-extrabold text-[#0F172A] mb-2">
                {t.about.valuesTitle}
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                {t.about.valuesText}
              </p>
            </div>
          </div>

          {/* Lastro Institucional Real: Grupo Estude Mais (25 anos) */}
          <div className="mt-10 rounded-3xl bg-[#FAF8F2] border-2 border-[#D4AF37]/50 p-7 sm:p-9 flex flex-col md:flex-row items-start md:items-center gap-6 shadow-xs">
            <div className="w-14 h-14 rounded-2xl bg-[#0F172A] text-[#D4AF37] flex items-center justify-center shrink-0 shadow-md">
              <Building2 className="w-7 h-7" />
            </div>
            <div className="space-y-2">
              <span className="inline-block text-[11px] font-extrabold uppercase tracking-widest text-[#B89024]">
                {t.about.heritageBadge}
              </span>
              <h3 className="text-xl sm:text-2xl font-extrabold text-[#0F172A]">
                {t.about.heritageTitle}
              </h3>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                {t.about.heritageText}
              </p>
            </div>
          </div>

          {/* Seção de Depoimentos mantida oculta até haver alunos reais formados */}
          {SHOW_TESTIMONIALS && null}

          {/* Citação Institucional */}
          <div className="mt-12 rounded-3xl bg-[#0F172A] text-white p-8 sm:p-10 border border-[#D4AF37]/40 shadow-xl flex flex-col lg:flex-row items-center justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <p className="font-serif-display italic text-lg sm:text-xl text-[#F3E5AB] leading-relaxed">
                {t.about.bannerQuote}
              </p>
              <p className="text-xs sm:text-sm font-bold text-[#D4AF37] uppercase tracking-wider">
                — {t.about.bannerAuthor}
              </p>
            </div>
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={navigateToHemingway}
                className="px-5 py-3.5 rounded-xl text-sm font-bold bg-white/10 hover:bg-white/15 text-[#F3E5AB] border border-[#D4AF37]/50 transition-colors inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                <BookOpen className="w-4 h-4 text-[#D4AF37]" />
                <span>{ht.aboutBtnLabel}</span>
              </button>
              <a
                href="#trilhas"
                className="px-6 py-3.5 rounded-xl text-sm font-extrabold gold-button-primary shrink-0 flex items-center justify-center gap-2"
              >
                <span>{t.hero.primaryCta}</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          3. VITRINE DE TRILHAS E CURSOS (CARDS DE VENDA — #trilhas)
      ===================================================================== */}
      <section
        id="trilhas"
        ref={tracksSectionRef}
        className="py-20 sm:py-28 bg-[#F8FAFC] scroll-mt-20"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Cabeçalho da Vitrine */}
          <div className="max-w-3xl mx-auto text-center space-y-4">
            <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#D4AF37]/20 border border-[#D4AF37]/50 text-[#0F172A] text-xs font-extrabold tracking-widest uppercase">
              <Layers className="w-3.5 h-3.5 text-[#0F172A]" />
              <span>{t.tracksSection.eyebrow}</span>
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#0F172A] tracking-tight">
              {t.tracksSection.title}
            </h2>
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
              {t.tracksSection.subtitle}
            </p>
          </div>

          {/* Grade Elegante com os 4 Cards das Trilhas Principais */}
          <div className="mt-14 grid grid-cols-1 lg:grid-cols-2 gap-8">
            {t.tracksSection.tracks.map((track) => (
              <article
                key={track.id}
                className="group rounded-3xl bg-white border-2 border-slate-200/90 hover:border-[#D4AF37] transition-all duration-300 navy-card-glow flex flex-col justify-between overflow-hidden"
              >
                {/* Topo do Card (Faixa Azul Marinho Profundo + Selo Certificado Incluso) */}
                <div>
                  <div className="bg-[#0F172A] px-6 py-5 sm:px-8 sm:py-6 border-b border-[#D4AF37]/30 flex items-start justify-between gap-4">
                    <div className="flex items-center gap-3.5">
                      <div className="w-12 h-12 rounded-2xl bg-white/10 border border-[#D4AF37]/40 flex items-center justify-center shrink-0">
                        {getTrackIcon(track.id)}
                      </div>
                      <div>
                        <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#D4AF37] block">
                          {track.categoryTag}
                        </span>
                        <a
                          href={TRACK_SLUGS[track.id]}
                          onClick={(e) => {
                            e.preventDefault()
                            navigateToTrack(track.id)
                          }}
                          className="block group/title"
                        >
                          <h3 className="text-xl sm:text-2xl font-extrabold text-white group-hover/title:text-[#F3E5AB] transition-colors mt-0.5 leading-snug">
                            {track.title}
                          </h3>
                        </a>
                      </div>
                    </div>
                  </div>

                  {/* Barra de Metadados Obrigatórios: Carga Horária, Módulos, Idiomas e Selo Certificado Incluso */}
                  <div className="bg-[#FAF8F2] px-6 py-3.5 sm:px-8 border-b border-slate-200 flex flex-wrap items-center justify-between gap-3 text-xs font-bold">
                    <div className="flex flex-wrap items-center gap-3.5 text-[#0F172A]">
                      <span className="inline-flex items-center gap-1.5">
                        <Clock className="w-4 h-4 text-[#B89024]" />
                        <span>{track.workload}</span>
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <BookOpen className="w-4 h-4 text-[#B89024]" />
                        <span>{track.modulesCount}</span>
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <Globe className="w-4 h-4 text-[#B89024]" />
                        <span>{track.languagesLabel}</span>
                      </span>
                    </div>

                    {/* Selo de Certificado Incluso */}
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#0F172A] text-[#D4AF37] border border-[#D4AF37]/50 text-[11px] font-extrabold uppercase tracking-wide shadow-xs">
                      <Award className="w-3.5 h-3.5 text-[#D4AF37]" />
                      <span>{track.certificateBadge}</span>
                    </span>
                  </div>

                  {/* Corpo do Card */}
                  <div className="p-6 sm:p-8 space-y-5">
                    <p className="text-sm sm:text-base font-bold text-[#0F172A] bg-slate-100/80 border-l-4 border-[#D4AF37] pl-3.5 py-2 rounded-r-xl">
                      {track.subtitle}
                    </p>

                    <p className="text-sm text-slate-600 leading-relaxed">
                      {track.description}
                    </p>

                    {/* Tópicos de Destaque da Trilha */}
                    <ul className="space-y-2.5 pt-1">
                      {track.highlights.map((item, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700 font-medium"
                        >
                          <div className="w-5 h-5 rounded-full bg-[#D4AF37]/20 text-[#0F172A] flex items-center justify-center shrink-0 mt-0.5">
                            <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                          </div>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    {/* Bloco de Preço, O que está incluído, Acesso e Garantia */}
                    <div className="rounded-2xl bg-[#FAF8F2] border border-[#D4AF37]/45 p-4 space-y-3">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <div className="flex items-baseline gap-2">
                          <span className="text-2xl font-extrabold text-[#0F172A]">
                            {t.tracksSection.priceMain}
                          </span>
                          <span className="text-xs font-bold text-[#B89024]">
                            {t.tracksSection.priceInstallments}
                          </span>
                        </div>
                        <span className="inline-flex items-center gap-1 text-[11px] font-extrabold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 rounded-full">
                          <ShieldCheck className="w-3.5 h-3.5" />
                          <span>{t.tracksSection.guaranteeLabel}</span>
                        </span>
                      </div>

                      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] font-semibold text-slate-600 pt-2 border-t border-[#D4AF37]/25">
                        <span className="inline-flex items-center gap-1">
                          <CalendarClock className="w-3.5 h-3.5 text-[#B89024]" />
                          <span>{t.tracksSection.accessLabel}</span>
                        </span>
                        <span>• {t.tracksSection.whatsIncludedItems[1]}</span>
                        <span>• {t.tracksSection.whatsIncludedItems[2]}</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Rodapé do Card: Botão principal leva à página da trilha + Botão de Ementa rápida */}
                <div className="px-6 pb-6 pt-4 sm:px-8 sm:pb-8 border-t border-slate-100 bg-slate-50/60 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                  <a
                    href={TRACK_SLUGS[track.id]}
                    onClick={(e) => {
                      e.preventDefault()
                      trackInitiateCheckout({
                        trackId: track.id,
                        trackTitle: track.title,
                        plan: 'track_cta',
                        value: 350,
                        language: lang,
                      })
                      navigateToTrack(track.id)
                    }}
                    className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-sm font-extrabold gold-button-primary"
                  >
                    <span>{track.ctaLabel}</span>
                    <ArrowRight className="w-4 h-4" />
                  </a>

                  <button
                    type="button"
                    onClick={() => setSelectedSyllabusTrack(track)}
                    className="inline-flex items-center justify-center gap-2 px-4 py-3.5 rounded-xl text-xs sm:text-sm font-bold text-[#0F172A] bg-white hover:bg-slate-100 border border-slate-300 transition-colors cursor-pointer"
                  >
                    <BookOpen className="w-4 h-4 text-[#0F172A]" />
                    <span>{t.tracksSection.viewSyllabusBtn}</span>
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          4. COMO FUNCIONA A METODOLOGIA (4 PILARES — #metodologia)
      ===================================================================== */}
      <section
        id="metodologia"
        className="py-20 sm:py-28 bg-[#0F172A] text-white relative overflow-hidden scroll-mt-20"
      >
        <div
          className="absolute inset-0 pointer-events-none opacity-20"
          style={{
            backgroundImage:
              'radial-gradient(circle at 80% 20%, rgba(212, 175, 55, 0.25) 0%, transparent 45%)',
          }}
        />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center space-y-4">
            <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#D4AF37]/15 border border-[#D4AF37]/40 text-[#D4AF37] text-xs font-extrabold tracking-widest uppercase">
              {t.methodologySection.eyebrow}
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
              {t.methodologySection.title}
            </h2>
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
              {t.methodologySection.subtitle}
            </p>
          </div>

          {/* Os 4 Pilares */}
          <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {t.methodologySection.pillars.map((pillar, index) => (
              <div
                key={pillar.step}
                className="rounded-3xl bg-[#1E293B]/90 border border-white/10 hover:border-[#D4AF37]/60 p-7 flex flex-col justify-between transition-all duration-300 shadow-xl"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-6">
                    <span className="text-xs font-extrabold tracking-widest uppercase text-[#D4AF37] bg-[#D4AF37]/10 px-3 py-1 rounded-lg border border-[#D4AF37]/30">
                      {pillar.step}
                    </span>
                    <div className="w-12 h-12 rounded-2xl bg-[#0F172A] border border-[#D4AF37]/40 flex items-center justify-center shadow-md">
                      {getPillarIcon(index)}
                    </div>
                  </div>

                  <h3 className="text-xl font-extrabold text-white mb-3">
                    {pillar.title}
                  </h3>
                  <p className="text-sm text-slate-300 leading-relaxed">
                    {pillar.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-white/10 flex items-center gap-2 text-xs font-bold text-[#F3E5AB]">
                  <CheckCircle2 className="w-4 h-4 text-[#D4AF37] shrink-0" />
                  <span>{pillar.highlightTag}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Faixa de Acesso Rápido ao AVA */}
          <div className="mt-14 rounded-3xl bg-gradient-to-r from-[#1E293B] via-[#1E293B] to-[#0F172A] border border-[#D4AF37]/40 p-7 sm:p-10 flex flex-col lg:flex-row items-center justify-between gap-6">
            <div className="space-y-2 text-center lg:text-left max-w-2xl">
              <h3 className="text-xl sm:text-2xl font-extrabold text-white">
                {t.methodologySection.bottomCalloutTitle}
              </h3>
              <p className="text-sm sm:text-base text-slate-300">
                {t.methodologySection.bottomCalloutDesc}
              </p>
            </div>
            <a
              href={AVA_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="px-7 py-4 rounded-xl text-sm sm:text-base font-extrabold gold-button-primary shrink-0 inline-flex items-center gap-2.5"
            >
              <GraduationCap className="w-5 h-5" />
              <span>{t.methodologySection.bottomCalloutCta}</span>
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SEÇÃO DE CERTIFICAÇÃO VERIFICÁVEL (#certificacao)
      ===================================================================== */}
      <section
        id="certificacao"
        className="py-20 sm:py-28 bg-[#FAF8F2] border-y border-slate-200 scroll-mt-20"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Esquerda: Explicação e Benefícios do Certificado nos EUA */}
            <div className="lg:col-span-5 space-y-6">
              <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#0F172A] text-[#D4AF37] text-xs font-extrabold tracking-widest uppercase">
                <Award className="w-3.5 h-3.5" />
                <span>{t.certificationSection.eyebrow}</span>
              </span>

              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0F172A] tracking-tight leading-tight">
                {t.certificationSection.title}
              </h2>

              <p className="text-base text-slate-600 leading-relaxed">
                {t.certificationSection.subtitle}
              </p>

              <div>
                <a
                  href="https://mustedu.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-extrabold text-[#0F172A] hover:text-[#B89024] underline decoration-[#D4AF37] underline-offset-4 transition-colors"
                >
                  <span>{t.certificationSection.mustUniversityLinkLabel}</span>
                  <ExternalLink className="w-4 h-4 text-[#B89024]" />
                </a>
              </div>

              <div className="space-y-4 pt-2">
                {t.certificationSection.benefits.map((b, i) => (
                  <div
                    key={i}
                    className="flex items-start gap-3.5 p-4 rounded-2xl bg-white border border-slate-200 shadow-xs"
                  >
                    <div className="w-9 h-9 rounded-xl bg-[#0F172A] text-[#D4AF37] flex items-center justify-center shrink-0 mt-0.5">
                      <ShieldCheck className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-sm sm:text-base font-extrabold text-[#0F172A]">
                        {b.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-600 mt-0.5 leading-relaxed">
                        {b.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="pt-3 flex flex-col sm:flex-row gap-3">
                <a
                  href="#trilhas"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-sm font-extrabold gold-button-primary"
                >
                  <span>{t.certificationSection.ctaPrimary}</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
                <a
                  href={AVA_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl text-sm font-bold bg-[#0F172A] text-white hover:bg-[#1E293B] transition-colors"
                >
                  <span>{t.certificationSection.ctaSecondary}</span>
                  <ExternalLink className="w-4 h-4 text-[#D4AF37]" />
                </a>
              </div>
            </div>

            {/* Direita: Diploma / Certificado Oficial Mockup Institucional */}
            <div className="lg:col-span-7">
              <div className="rounded-3xl bg-[#0F172A] p-3 sm:p-5 shadow-2xl border-2 border-[#D4AF37]">
                <div className="rounded-2xl bg-[#FAF8F2] border-2 border-[#D4AF37]/70 p-6 sm:p-10 text-center relative overflow-hidden">
                  {/* Selo visível MODELO / SAMPLE */}
                  <div
                    className="absolute inset-0 flex items-center justify-center pointer-events-none select-none z-10"
                    aria-hidden="true"
                  >
                    <span className="-rotate-18 text-4xl sm:text-6xl font-black tracking-[0.28em] uppercase text-[#0F172A]/12 border-4 border-[#0F172A]/15 px-8 py-2 rounded-2xl">
                      {t.certificationSection.certMock.sampleWatermark}
                    </span>
                  </div>

                  {/* Badge superior MODELO */}
                  <div className="absolute top-3 right-3 z-20">
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-md bg-amber-100 border border-amber-400 text-[#0F172A] text-[10px] font-black tracking-widest uppercase shadow-xs">
                      {t.certificationSection.certMock.sampleWatermark}
                    </span>
                  </div>

                  {/* Cantoneiras decorativas */}
                  <div className="flex items-center justify-between border-b-2 border-[#0F172A]/10 pb-5">
                    <div className="flex items-center gap-2.5 text-left">
                      <img
                        src="/favicon.svg"
                        alt="Hemingway Crest"
                        className="w-11 h-11 object-contain"
                      />
                      <div>
                        <p className="text-sm sm:text-base font-extrabold tracking-wider text-[#0F172A]">
                          {t.certificationSection.certMock.header}
                        </p>
                        <p className="text-[10px] font-bold tracking-widest text-[#B89024] uppercase">
                          {t.certificationSection.certMock.subHeader}
                        </p>
                      </div>
                    </div>

                    <span className="hidden sm:inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#0F172A] text-[#D4AF37] text-[10px] font-extrabold tracking-wider uppercase">
                      <Star className="w-3 h-3 fill-[#D4AF37]" />
                      {t.certificationSection.certMock.sealText}
                    </span>
                  </div>

                  <div className="py-7 sm:py-8 space-y-3">
                    <p className="text-xs sm:text-sm text-slate-600 italic font-serif-display">
                      {t.certificationSection.certMock.certifiesThat}
                    </p>
                    <p className="text-xl sm:text-3xl font-serif-display font-bold text-[#0F172A] tracking-wide border-b border-[#D4AF37] inline-block px-6 pb-1">
                      {t.certificationSection.certMock.sampleStudent}
                    </p>
                    <p className="text-xs sm:text-sm text-slate-600 max-w-lg mx-auto leading-relaxed">
                      {t.certificationSection.certMock.completedText}
                    </p>
                    <p className="text-base sm:text-xl font-extrabold text-[#0F172A] pt-1">
                      “{t.certificationSection.certMock.sampleCourse}”
                    </p>
                    <p className="text-xs font-bold text-[#B89024] uppercase tracking-wider">
                      {t.certificationSection.certMock.workloadText}
                    </p>
                  </div>

                  {/* Rodapé do Certificado */}
                  <div className="pt-5 border-t border-[#0F172A]/15 grid grid-cols-3 items-center gap-2 text-left text-[11px]">
                    <div>
                      <span className="text-slate-500 block">
                        {t.certificationSection.certMock.dateLabel}
                      </span>
                      <span className="font-bold text-[#0F172A]">
                        {t.certificationSection.certMock.dateValue}
                      </span>
                    </div>

                    <div className="text-center">
                      <div className="w-12 h-12 mx-auto rounded-full bg-[#0F172A] border-2 border-[#D4AF37] flex items-center justify-center text-[#D4AF37] shadow-md">
                        <Award className="w-6 h-6" />
                      </div>
                      <span className="text-[9px] font-bold text-slate-500 block mt-1">
                        {t.certificationSection.certMock.directorRole}
                      </span>
                    </div>

                    <div className="text-right">
                      <span className="text-slate-500 block">
                        {t.certificationSection.certMock.verifyCodeLabel}
                      </span>
                      <span className="font-mono font-extrabold text-[#0F172A] bg-[#D4AF37]/25 px-2 py-0.5 rounded">
                        {t.certificationSection.certMock.verifyCodeValue}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          5. SEÇÃO DE PERGUNTAS FREQUENTES (FAQ — #faq)
      ===================================================================== */}
      <section id="faq" className="py-20 sm:py-28 bg-white scroll-mt-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4">
            <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#D4AF37]/20 border border-[#D4AF37]/50 text-[#0F172A] text-xs font-extrabold tracking-widest uppercase">
              <HelpCircle className="w-3.5 h-3.5" />
              <span>{t.faqSection.eyebrow}</span>
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0F172A] tracking-tight">
              {t.faqSection.title}
            </h2>
            <p className="text-base sm:text-lg text-slate-600">
              {t.faqSection.subtitle}
            </p>
          </div>

          {/* Acordeão com as 5 Dúvidas Mais Comuns */}
          <div className="mt-12 space-y-4">
            {t.faqSection.items.map((item, idx) => {
              const isOpen = openFaqIndex === idx
              return (
                <div
                  key={idx}
                  className={`rounded-2xl border transition-all duration-200 overflow-hidden ${
                    isOpen
                      ? 'bg-[#F8FAFC] border-[#D4AF37] shadow-md'
                      : 'bg-white border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                    className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 cursor-pointer"
                    aria-expanded={isOpen}
                  >
                    <span className="text-base sm:text-lg font-extrabold text-[#0F172A]">
                      {item.question}
                    </span>
                    <div
                      className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 transition-transform duration-200 ${
                        isOpen
                          ? 'bg-[#0F172A] text-[#D4AF37] rotate-180'
                          : 'bg-slate-100 text-slate-600'
                      }`}
                    >
                      <ChevronDown className="w-5 h-5" />
                    </div>
                  </button>

                  {isOpen && (
                    <div className="px-6 pb-6 pt-1 text-sm sm:text-base text-slate-600 leading-relaxed border-t border-slate-200/60">
                      {item.answer}
                    </div>
                  )}
                </div>
              )
            })}
          </div>

          {/* Box de Atendimento Direto com a Secretaria */}
          <div className="mt-12 rounded-3xl bg-[#FAF8F2] border border-[#D4AF37]/50 p-6 sm:p-8 flex flex-col lg:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3.5 text-center sm:text-left">
              <div className="w-12 h-12 rounded-2xl bg-[#0F172A] text-[#D4AF37] flex items-center justify-center shrink-0 shadow-md mx-auto sm:mx-0">
                <Phone className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-base sm:text-lg font-extrabold text-[#0F172A]">
                  {t.faqSection.stillHaveQuestions}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600">
                  PT • EN • ES — {CONTACT_CONFIG.phoneDisplay} • {CONTACT_CONFIG.email}
                </p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 shrink-0 w-full lg:w-auto">
              <a
                href={getPhoneHref()}
                className="px-5 py-3.5 rounded-xl bg-[#0F172A] hover:bg-[#1E293B] text-[#D4AF37] border border-[#D4AF37]/50 text-sm font-extrabold transition-colors inline-flex items-center justify-center gap-2 shadow-md"
              >
                <Phone className="w-4 h-4" />
                <span>{t.faqSection.talkToAdvisorBtn}</span>
              </a>
              <a
                href={getEmailHref(lang)}
                className="px-5 py-3.5 rounded-xl bg-white hover:bg-slate-100 text-[#0F172A] border border-slate-300 text-sm font-extrabold transition-colors inline-flex items-center justify-center gap-2"
              >
                <Mail className="w-4 h-4 text-[#B89024]" />
                <span>{t.faqSection.emailSupportBtn}</span>
              </a>
            </div>
          </div>
        </div>
      </section>
        </>
      )}

      {/* =====================================================================
          RODAPÉ INSTITUCIONAL COMPLETO (FOOTER)
      ===================================================================== */}
      <footer className="bg-[#0F172A] text-slate-300 border-t-2 border-[#D4AF37]/40 mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
            {/* Coluna 1: Identidade Hemingway School */}
            <div className="lg:col-span-4 space-y-4">
              <div className="inline-flex items-center px-3.5 py-1.5 rounded-xl bg-white border-2 border-[#D4AF37]">
                <img
                  src="/logo-hemingway.png"
                  alt="Hemingway School Logo"
                  className="h-9 w-auto object-contain"
                />
              </div>
              <p className="text-sm text-slate-300 leading-relaxed max-w-sm">
                {t.footer.description}
              </p>
              <div className="flex items-center gap-2 text-xs font-bold text-[#D4AF37]">
                <Globe className="w-4 h-4 shrink-0" />
                <span>{t.footer.madeForCommunity}</span>
              </div>

              {/* Dados Oficiais da Empresa nos EUA */}
              <div className="pt-2 border-t border-white/10 space-y-1.5 text-xs text-slate-300">
                <div className="flex items-center gap-2 font-extrabold text-white">
                  <Building2 className="w-3.5 h-3.5 text-[#D4AF37] shrink-0" />
                  <span>{t.footer.companyEntity}</span>
                </div>
                <div className="flex items-start gap-2 text-slate-400">
                  <MapPin className="w-3.5 h-3.5 text-[#D4AF37] shrink-0 mt-0.5" />
                  <span>{t.footer.companyAddress}</span>
                </div>
                <p className="text-[11px] font-mono text-[#F3E5AB]/80 pl-5">
                  {t.footer.companyDoc}
                </p>
              </div>
            </div>

            {/* Coluna 2: Navegação Rápida */}
            <div className="lg:col-span-2 space-y-3">
              <h4 className="text-xs font-extrabold uppercase tracking-widest text-[#D4AF37]">
                {t.footer.navigationTitle}
              </h4>
              <ul className="space-y-2.5 text-sm">
                <li>
                  <a
                    href="/#sobre"
                    onClick={(e) => {
                      e.preventDefault()
                      navigateToHome('sobre')
                    }}
                    className="hover:text-[#D4AF37] transition-colors"
                  >
                    {t.header.about}
                  </a>
                </li>
                <li>
                  <a
                    href="/ernest-hemingway"
                    onClick={(e) => {
                      e.preventDefault()
                      navigateToHemingway()
                    }}
                    className="hover:text-[#D4AF37] transition-colors"
                  >
                    {ht.navLinkLabel}
                  </a>
                </li>
                <li>
                  <a
                    href="/#trilhas"
                    onClick={(e) => {
                      e.preventDefault()
                      navigateToHome('trilhas')
                    }}
                    className="hover:text-[#D4AF37] transition-colors"
                  >
                    {t.header.tracks}
                  </a>
                </li>
                <li>
                  <a
                    href="/#metodologia"
                    onClick={(e) => {
                      e.preventDefault()
                      navigateToHome('metodologia')
                    }}
                    className="hover:text-[#D4AF37] transition-colors"
                  >
                    {t.header.methodology}
                  </a>
                </li>
                <li>
                  <a
                    href="/#certificacao"
                    onClick={(e) => {
                      e.preventDefault()
                      navigateToHome('certificacao')
                    }}
                    className="hover:text-[#D4AF37] transition-colors"
                  >
                    {t.header.certification}
                  </a>
                </li>
                <li>
                  <a
                    href="/#faq"
                    onClick={(e) => {
                      e.preventDefault()
                      navigateToHome('faq')
                    }}
                    className="hover:text-[#D4AF37] transition-colors"
                  >
                    {t.header.faq}
                  </a>
                </li>
              </ul>
            </div>

            {/* Coluna 3: Institucional & Termos */}
            <div className="lg:col-span-3 space-y-3">
              <h4 className="text-xs font-extrabold uppercase tracking-widest text-[#D4AF37]">
                {t.footer.institutionalTitle}
              </h4>
              <ul className="space-y-2.5 text-sm">
                <li>
                  <button
                    type="button"
                    onClick={() => setLegalModalType('terms')}
                    className="hover:text-[#D4AF37] transition-colors text-left cursor-pointer"
                  >
                    {t.footer.termsOfUse}
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => setLegalModalType('privacy')}
                    className="hover:text-[#D4AF37] transition-colors text-left cursor-pointer"
                  >
                    {t.footer.privacyPolicy}
                  </button>
                </li>
                <li>
                  <a href="#certificacao" className="hover:text-[#D4AF37] transition-colors">
                    {t.footer.certificateValidation}
                  </a>
                </li>
                <li>
                  <a
                    href={getPhoneHref()}
                    className="hover:text-[#D4AF37] transition-colors inline-flex items-center gap-1.5 font-semibold text-white"
                  >
                    <Phone className="w-3.5 h-3.5 text-[#D4AF37] shrink-0" />
                    <span>{t.footer.phoneSupport}</span>
                  </a>
                </li>
                <li>
                  <a
                    href={getEmailHref(lang)}
                    className="hover:text-[#D4AF37] transition-colors inline-flex items-center gap-1.5"
                  >
                    <Mail className="w-3.5 h-3.5 text-[#D4AF37] shrink-0" />
                    <span>{t.footer.academicSupport}</span>
                  </a>
                </li>
              </ul>
            </div>

            {/* Coluna 4: Card de Atalho Direto para o AVA */}
            <div className="lg:col-span-3">
              <div className="rounded-2xl bg-[#1E293B] border border-[#D4AF37]/40 p-5 space-y-3.5">
                <div className="flex items-center gap-2 text-[#D4AF37] text-xs font-extrabold uppercase tracking-wider">
                  <Lock className="w-3.5 h-3.5" />
                  <span>ava.hemingwayschool.com</span>
                </div>
                <h4 className="text-base font-extrabold text-white">
                  {t.footer.studentPortalCardTitle}
                </h4>
                <p className="text-xs text-slate-300 leading-relaxed">
                  {t.footer.studentPortalCardDesc}
                </p>
                <a
                  href={AVA_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3 px-4 rounded-xl text-xs font-extrabold gold-button-primary flex items-center justify-center gap-2"
                >
                  <GraduationCap className="w-4 h-4" />
                  <span>{t.footer.studentPortalCardBtn}</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>

          {/* Aviso Institucional de Cursos Livres / Parceria MUST University */}
          <div className="pt-6 pb-2 border-b border-white/10">
            <p className="text-xs text-slate-400 leading-relaxed text-center sm:text-left">
              {t.footer.nonDegreeNotice}{' '}
              <a
                href="https://mustedu.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#D4AF37] hover:underline font-semibold"
              >
                mustedu.com
              </a>
            </p>
          </div>

          {/* Direitos Autorais e Seletor de Idioma no Rodapé (com espaçamento extra para o botão flutuante nunca cobrir texto) */}
          <div className="pt-8 pb-20 sm:pb-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
            <p>{t.footer.copyright}</p>
            <div className="flex items-center gap-4">
              <a
                href={AVA_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#D4AF37] hover:underline font-bold inline-flex items-center gap-1"
              >
                <span>https://ava.hemingwayschool.com</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>
        </div>
      </footer>

      {/* =====================================================================
          BOTÃO FLUTUANTE DE WHATSAPP (CANTO INFERIOR DIREITO, SEM COBRIR MOBILE)
      ===================================================================== */}
      <div className="fixed bottom-4 right-4 z-40">
        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Talk on WhatsApp"
          onClick={() => trackWhatsAppClick('floating', lang)}
          className="group flex items-center justify-center gap-2.5 bg-[#25D366] hover:bg-[#1EBE5D] text-[#0F172A] w-12 h-12 sm:w-auto sm:h-auto sm:pl-3.5 sm:pr-4 sm:py-2.5 rounded-full shadow-2xl border-2 border-white/80 transition-all duration-300 hover:scale-105"
        >
          <WhatsAppIcon className="w-6 h-6 sm:w-5 sm:h-5 shrink-0" />
          <span className="hidden sm:inline text-xs font-extrabold whitespace-nowrap">
            Talk on WhatsApp
          </span>
        </a>
      </div>

      {/* =====================================================================
          MODAL 1: MATRÍCULA RÁPIDA (DIRECIONA PARA O AVA OU CONSULTOR WHATSAPP)
      ===================================================================== */}
      {selectedEnrollTrack && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setSelectedEnrollTrack(null)}
        >
          <div
            className="bg-white rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl border-2 border-[#D4AF37]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="bg-[#0F172A] px-6 py-5 border-b border-[#D4AF37]/40 flex items-center justify-between gap-4">
              <div>
                <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#D4AF37] block">
                  {selectedEnrollTrack.categoryTag}
                </span>
                <h3 className="text-lg font-extrabold text-white">
                  {t.tracksSection.enrollModalTitle}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedEnrollTrack(null)}
                className="p-1.5 rounded-xl bg-white/10 text-slate-300 hover:text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-5">
              <div className="p-4 rounded-2xl bg-[#FAF8F2] border border-[#D4AF37]/40">
                <p className="text-xs font-bold text-slate-500 uppercase">
                  {selectedEnrollTrack.workload} • {selectedEnrollTrack.languagesLabel} •{' '}
                  {selectedEnrollTrack.certificateBadge}
                </p>
                <p className="text-base font-extrabold text-[#0F172A] mt-0.5">
                  {selectedEnrollTrack.title}
                </p>
              </div>

              <p className="text-sm text-slate-600">
                {t.tracksSection.enrollModalSubtitle}
              </p>

              {/* Opção 1: Checkout Direto via Stripe (À vista ou 3x mensais) */}
              {STRIPE_CHECKOUT_LINKS[selectedEnrollTrack.id] && (
                <div className="p-5 rounded-2xl bg-[#0F172A] text-white space-y-3 border border-[#D4AF37]/40">
                  <div className="flex items-center gap-2.5">
                    <GraduationCap className="w-5 h-5 text-[#D4AF37]" />
                    <h4 className="text-sm font-extrabold">
                      {t.tracksSection.priceSummary}
                    </h4>
                  </div>
                  <div className="space-y-2.5">
                    <a
                      href={STRIPE_CHECKOUT_LINKS[selectedEnrollTrack.id].cashUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() =>
                        trackInitiateCheckout({
                          trackId: selectedEnrollTrack.id,
                          trackTitle: selectedEnrollTrack.title,
                          plan: 'cash',
                          value: 350,
                          language: lang,
                        })
                      }
                      className="w-full py-3 px-4 rounded-xl text-xs sm:text-sm font-extrabold gold-button-primary flex items-center justify-center gap-2"
                    >
                      <span>{t.tracksSection.checkoutCashBtn}</span>
                      <ExternalLink className="w-4 h-4" />
                    </a>
                    <a
                      href={STRIPE_CHECKOUT_LINKS[selectedEnrollTrack.id].installmentsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() =>
                        trackInitiateCheckout({
                          trackId: selectedEnrollTrack.id,
                          trackTitle: selectedEnrollTrack.title,
                          plan: 'installments',
                          value: 116.67,
                          language: lang,
                        })
                      }
                      className="w-full py-3 px-4 rounded-xl text-xs sm:text-sm font-extrabold bg-white/10 hover:bg-white/15 text-[#F3E5AB] border border-[#D4AF37]/50 flex items-center justify-center gap-2 transition-colors"
                    >
                      <span>{t.tracksSection.checkoutInstallmentsBtn}</span>
                      <ExternalLink className="w-4 h-4 text-[#D4AF37]" />
                    </a>
                  </div>
                </div>
              )}

              {/* Opção 2: Falar com a Secretaria (Ligação/SMS ou E-mail) */}
              <div className="p-5 rounded-2xl bg-[#FAF8F2] border border-[#D4AF37]/50 space-y-3">
                <div className="flex items-center gap-2.5">
                  <Phone className="w-5 h-5 text-[#B89024]" />
                  <h4 className="text-sm font-extrabold text-[#0F172A]">
                    {t.tracksSection.enrollOptionContactTitle}
                  </h4>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {t.tracksSection.enrollOptionContactDesc}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <a
                    href={getPhoneHref()}
                    className="py-3 px-4 rounded-xl text-xs font-extrabold bg-[#0F172A] hover:bg-[#1E293B] text-[#D4AF37] border border-[#D4AF37]/40 transition-colors flex items-center justify-center gap-2"
                  >
                    <Phone className="w-4 h-4 shrink-0" />
                    <span>{t.tracksSection.enrollOptionContactBtn}</span>
                  </a>
                  <a
                    href={getEmailHref(
                      lang,
                      `Matrícula Hemingway School — ${selectedEnrollTrack.title}`,
                    )}
                    className="py-3 px-4 rounded-xl text-xs font-extrabold bg-white hover:bg-slate-100 text-[#0F172A] border border-slate-300 transition-colors flex items-center justify-center gap-2"
                  >
                    <Mail className="w-4 h-4 text-[#B89024] shrink-0" />
                    <span>{t.tracksSection.enrollOptionEmailBtn}</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* =====================================================================
          MODAL 2: EMENTA DETALHADA DA TRILHA (SYLLABUS)
      ===================================================================== */}
      {selectedSyllabusTrack && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setSelectedSyllabusTrack(null)}
        >
          <div
            className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border-2 border-[#D4AF37]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sticky top-0 bg-[#0F172A] px-6 py-5 border-b border-[#D4AF37]/40 flex items-center justify-between gap-4 z-10">
              <div>
                <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#D4AF37] block">
                  {t.tracksSection.syllabusModalTitle}
                </span>
                <h3 className="text-lg sm:text-xl font-extrabold text-white">
                  {selectedSyllabusTrack.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedSyllabusTrack(null)}
                className="p-1.5 rounded-xl bg-white/10 text-slate-300 hover:text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 sm:p-8 space-y-6">
              <div className="flex flex-wrap items-center gap-3 text-xs font-extrabold">
                <span className="px-3 py-1 rounded-full bg-[#0F172A] text-[#D4AF37]">
                  {selectedSyllabusTrack.workload}
                </span>
                <span className="px-3 py-1 rounded-full bg-slate-100 text-[#0F172A]">
                  {selectedSyllabusTrack.modulesCount}
                </span>
                <span className="px-3 py-1 rounded-full bg-[#D4AF37]/20 text-[#0F172A]">
                  {selectedSyllabusTrack.languagesLabel}
                </span>
              </div>

              <div className="space-y-3">
                {selectedSyllabusTrack.syllabus.map((s, idx) => (
                  <div
                    key={idx}
                    className="p-4 rounded-2xl bg-[#F8FAFC] border border-slate-200 space-y-1"
                  >
                    <h4 className="text-sm font-extrabold text-[#0F172A]">
                      {s.module}
                    </h4>
                    <p className="text-xs sm:text-sm text-slate-600">{s.topics}</p>
                  </div>
                ))}
              </div>

              <div className="p-4 rounded-2xl bg-[#FAF8F2] border border-[#D4AF37]/50">
                <span className="text-xs font-extrabold uppercase tracking-wider text-[#B89024] block">
                  {t.tracksSection.careerOutcomeLabel}
                </span>
                <p className="text-xs sm:text-sm font-semibold text-[#0F172A] mt-1">
                  {selectedSyllabusTrack.careerImpact}
                </p>
              </div>

              <div className="flex flex-col sm:flex-row justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setSelectedSyllabusTrack(null)}
                  className="px-5 py-3 rounded-xl text-xs sm:text-sm font-bold text-slate-600 bg-slate-100 hover:bg-slate-200 cursor-pointer"
                >
                  {t.tracksSection.closeBtn}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const track = selectedSyllabusTrack
                    setSelectedSyllabusTrack(null)
                    setSelectedEnrollTrack(track)
                  }}
                  className="px-6 py-3 rounded-xl text-xs sm:text-sm font-extrabold gold-button-primary cursor-pointer inline-flex items-center justify-center gap-2"
                >
                  <span>{selectedSyllabusTrack.ctaLabel}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* =====================================================================
          MODAL 3: TERMOS DE USO & POLÍTICA DE PRIVACIDADE
      ===================================================================== */}
      {legalModalType && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setLegalModalType(null)}
        >
          <div
            className="bg-white rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl border-2 border-[#D4AF37]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="bg-[#0F172A] px-6 py-4 border-b border-[#D4AF37]/40 flex items-center justify-between">
              <h3 className="text-base font-extrabold text-white">
                {legalModalType === 'terms'
                  ? t.footer.legalModalTermsTitle
                  : t.footer.legalModalPrivacyTitle}
              </h3>
              <button
                type="button"
                onClick={() => setLegalModalType(null)}
                className="p-1.5 rounded-xl bg-white/10 text-slate-300 hover:text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 space-y-4">
              <p className="text-sm text-slate-600 leading-relaxed">
                {legalModalType === 'terms'
                  ? t.footer.legalModalTermsBody
                  : t.footer.legalModalPrivacyBody}
              </p>
              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={() => setLegalModalType(null)}
                  className="px-5 py-2.5 rounded-xl text-xs font-extrabold bg-[#0F172A] text-[#D4AF37] cursor-pointer"
                >
                  {t.tracksSection.closeBtn}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default App
