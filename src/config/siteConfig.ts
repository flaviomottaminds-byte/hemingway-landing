import type { Language } from '../translations/translations'

export type ContactChannel = 'email' | 'whatsapp'

/**
 * Configuração centralizada de contato da Hemingway School.
 * Para ativar o WhatsApp quando o número definitivo dos EUA estiver pronto:
 * 1. Altere `channel` para `'whatsapp'`
 * 2. Preencha `whatsappNumber` apenas com dígitos (ex: '17725550100')
 */
export const CONTACT_CONFIG = {
  channel: 'email' as ContactChannel,
  email: 'secretaria@hemingwayschool.com',
  whatsappNumber: '', // Preencher quando o número definitivo dos EUA for ativado
}

/**
 * Configuração centralizada da oferta comercial das trilhas.
 */
export const OFFER_CONFIG = {
  priceUsd: 350,
  installmentsCount: 3,
  accessMonths: 12,
  guaranteeDays: 7,
}

/**
 * Mantém a seção de depoimentos oculta até a escola possuir alunos reais formados.
 */
export const SHOW_TESTIMONIALS = false

export const TRACK_SLUGS: Record<string, string> = {
  hospitality: '/trilhas/hospitality-excelencia-servicos',
  leadership: '/trilhas/lideranca-gestao-negocios',
  integration: '/trilhas/integracao-direitos-vida-pratica',
  english: '/trilhas/ingles-profissional-trabalho',
}

export function getTrackIdByPath(pathname: string): string | null {
  const normalized = pathname.replace(/\/+$/, '') || '/'
  for (const [id, slug] of Object.entries(TRACK_SLUGS)) {
    if (slug === normalized) {
      return id
    }
  }
  return null
}

export function getContactHref(lang: Language, customSubjectOrMessage?: string): string {
  if (CONTACT_CONFIG.channel === 'whatsapp' && CONTACT_CONFIG.whatsappNumber) {
    const defaultMsgs: Record<Language, string> = {
      pt: 'Olá! Gostaria de falar com a secretaria da Hemingway School sobre as trilhas.',
      en: 'Hello! I would like to contact the Hemingway School admissions office about the tracks.',
      es: '¡Hola! Me gustaría hablar con la secretaría de Hemingway School sobre las rutas.',
    }
    const text = encodeURIComponent(customSubjectOrMessage || defaultMsgs[lang])
    return `https://wa.me/${CONTACT_CONFIG.whatsappNumber}?text=${text}`
  }

  const defaultSubjects: Record<Language, string> = {
    pt: 'Atendimento Hemingway School — Informações sobre Matrícula',
    en: 'Hemingway School Inquiry — Enrollment Information',
    es: 'Atención Hemingway School — Información sobre Matrícula',
  }
  const subject = encodeURIComponent(customSubjectOrMessage || defaultSubjects[lang])
  return `mailto:${CONTACT_CONFIG.email}?subject=${subject}`
}
