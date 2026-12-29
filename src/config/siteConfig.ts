import type { Language } from '../translations/translations'

export type ContactChannel = 'phone' | 'email' | 'whatsapp'

/**
 * Configuração centralizada de contato da Hemingway School.
 * Canal principal: linha oficial nos EUA (+1 (786) 347-8765 via Quo — ligação e SMS).
 * Canal secundário: e-mail da secretaria (secretaria@hemingwayschool.com).
 * Nota: este número ainda não está no WhatsApp — NÃO gerar links wa.me para ele.
 */
export const CONTACT_CONFIG = {
  channel: 'phone' as ContactChannel,
  phoneDisplay: '+1 (786) 347-8765',
  phoneE164: '+17863478765',
  email: 'secretaria@hemingwayschool.com',
  whatsappNumber: '',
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

export function getPhoneHref(): string {
  return `tel:${CONTACT_CONFIG.phoneE164}`
}

export function getEmailHref(lang: Language, customSubject?: string): string {
  const defaultSubjects: Record<Language, string> = {
    pt: 'Atendimento Hemingway School — Informações sobre Matrícula',
    en: 'Hemingway School Inquiry — Enrollment Information',
    es: 'Atención Hemingway School — Información sobre Matrícula',
  }
  const subject = encodeURIComponent(customSubject || defaultSubjects[lang])
  return `mailto:${CONTACT_CONFIG.email}?subject=${subject}`
}
