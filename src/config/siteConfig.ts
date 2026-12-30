import type { Language } from '../translations/translations'

export type ContactChannel = 'phone' | 'email' | 'whatsapp'

/**
 * Configuração centralizada de contato da Hemingway School.
 * Canal principal: linha oficial nos EUA (+1 (786) 347-8765 via Quo — ligação e SMS).
 * Canal secundário: e-mail da secretaria (secretaria@hemingwayschool.com).
 * Nota: este número ainda não está no WhatsApp — NÃO gerar links wa.me para ele.
 */
export const CONTACT_CONFIG = {
  channel: 'whatsapp' as ContactChannel,
  phoneDisplay: '+1 (786) 347-8765',
  phoneE164: '+17863478765',
  email: 'secretaria@hemingwayschool.com',
  whatsappNumber: '17863478765',
}

export const WHATSAPP_URL =
  'https://wa.me/17863478765?text=Hello!%20I%27d%20like%20to%20know%20more%20about%20Hemingway%20School%20tracks.'

/**
 * Configuração centralizada da oferta comercial das trilhas.
 */
export const OFFER_CONFIG = {
  priceUsd: 350,
  installmentsCount: 3,
  installmentPriceUsd: '116,67',
  accessMonths: 12,
  guaranteeDays: 7,
}

export interface TrackCheckoutLinks {
  cashUrl: string
  installmentsUrl: string
}

/**
 * Links oficiais de Checkout da Stripe por trilha:
 * - cashUrl: pagamento à vista (US$ 350)
 * - installmentsUrl: 3 cobranças mensais programadas de US$ 116,67
 */
export const STRIPE_CHECKOUT_LINKS: Record<string, TrackCheckoutLinks> = {
  hospitality: {
    cashUrl: 'https://buy.stripe.com/8x2aEX3O83eJfxX0qW7wA00',
    installmentsUrl: 'https://buy.stripe.com/6oUdR90BWcPjbhH1v07wA04',
  },
  leadership: {
    cashUrl: 'https://buy.stripe.com/5kQ4gzgAU6qVdpP5Lg7wA01',
    installmentsUrl: 'https://buy.stripe.com/9B614n4Sc2aFclLa1w7wA05',
  },
  integration: {
    cashUrl: 'https://buy.stripe.com/4gM6oH98sg1vdpPddI7wA02',
    installmentsUrl: 'https://buy.stripe.com/fZudR998s6qV2Lb7To7wA06',
  },
  english: {
    cashUrl: 'https://buy.stripe.com/bJe28r1G0bLfclL6Pk7wA03',
    installmentsUrl: 'https://buy.stripe.com/aFa4gz5WgbLf2Lba1w7wA07',
  },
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
