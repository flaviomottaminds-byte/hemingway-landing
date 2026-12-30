declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void
    _fbq?: unknown
  }
}

export const META_PIXEL_ID = '1526225492729194'

function safeFbq(...args: unknown[]): void {
  if (typeof window !== 'undefined' && typeof window.fbq === 'function') {
    window.fbq(...args)
  }
}

export function trackPageView(): void {
  safeFbq('track', 'PageView')
}

export function trackWhatsAppClick(source: 'hero' | 'floating', language: string): void {
  safeFbq('track', 'Contact', {
    contact_method: 'WhatsApp',
    source,
    language,
  })
  safeFbq('trackCustom', 'WhatsAppClick', {
    source,
    language,
  })
}

export function trackInitiateCheckout(params: {
  trackId: string
  trackTitle: string
  plan: 'cash' | 'installments' | 'track_cta'
  value: number
  language: string
}): void {
  safeFbq('track', 'InitiateCheckout', {
    value: params.value,
    currency: 'USD',
    content_name: params.trackTitle,
    content_ids: [params.trackId],
    content_type: 'product',
    plan: params.plan,
    language: params.language,
  })
}

export function trackViewContent(params: {
  contentName: string
  trackId?: string
  value?: number
  language?: string
}): void {
  safeFbq('track', 'ViewContent', {
    content_name: params.contentName,
    ...(params.trackId ? { content_ids: [params.trackId], content_type: 'product' } : { content_type: 'product_group' }),
    ...(params.value !== undefined ? { value: params.value, currency: 'USD' } : {}),
    ...(params.language ? { language: params.language } : {}),
  })
}
