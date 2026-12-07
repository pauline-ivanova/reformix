/**
 * Consent-gated GA4 helpers for lead-gen events + SPA pageviews.
 * Sends only when gtag is loaded (after analytics/marketing consent).
 */

import { readStoredCookieConsent } from '@/lib/cookie-consent'
import {
  inferContactChannel,
  inferServiceFromPath,
  type ContactChannel,
} from '@/lib/ga4-params'

export type GaEventParams = Record<string, string | number | boolean | undefined>

export { inferContactChannel, inferServiceFromPath }
export type { ContactChannel }

export function currentPagePath(): string {
  if (typeof window === 'undefined') return ''
  return `${window.location.pathname}${window.location.search}`
}

function hasAnalyticsConsent(): boolean {
  const prefs = readStoredCookieConsent()
  return Boolean(prefs?.analytics || prefs?.marketing)
}

function measurementId(): string {
  return process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID?.trim() ?? ''
}

/** True when GA4 script is present and consent allows analytics. */
export function canTrackGa(): boolean {
  if (typeof window === 'undefined') return false
  if (!measurementId()) return false
  if (!window.gtag) return false
  if (!hasAnalyticsConsent()) return false
  return Boolean(document.getElementById('ga4-gtag'))
}

export function trackGaEvent(eventName: string, params: GaEventParams = {}): void {
  if (!canTrackGa() || !eventName) return

  const cleaned: Record<string, string | number | boolean> = {}
  for (const [key, value] of Object.entries(params)) {
    if (value === undefined || value === '') continue
    cleaned[key] = value
  }

  window.gtag?.('event', eventName, cleaned)
}

export function trackPageView(pagePath: string, pageTitle?: string): void {
  const id = measurementId()
  if (!canTrackGa() || !id || !pagePath) return

  window.gtag?.('event', 'page_view', {
    page_path: pagePath,
    page_title: pageTitle || (typeof document !== 'undefined' ? document.title : undefined),
    page_location:
      typeof window !== 'undefined' ? `${window.location.origin}${pagePath}` : undefined,
    send_to: id,
  })
}

type LeadClickOpts = {
  linkUrl: string
  linkText?: string
  ctaId?: string
  service?: string
}

function trackLeadClick(eventName: string, opts: LeadClickOpts): void {
  const pagePath = currentPagePath()
  trackGaEvent(eventName, {
    page_path: pagePath,
    service: opts.service ?? inferServiceFromPath(pagePath),
    link_url: opts.linkUrl,
    link_text: opts.linkText,
    cta_id: opts.ctaId,
  })
}

export function trackCtaClick(opts: LeadClickOpts): void {
  trackLeadClick('cta_click', opts)
}

/** Click on `tel:` — intent to call (not a completed call). */
export function trackPhoneClick(opts: LeadClickOpts): void {
  trackLeadClick('phone_click', opts)
}

/** Click on WhatsApp (`wa.me` / api.whatsapp.com). */
export function trackWhatsAppClick(opts: LeadClickOpts): void {
  trackLeadClick('whatsapp_click', opts)
}

/**
 * Route a lead link to phone_click / whatsapp_click / cta_click by href.
 * Prefer this from shared link components so Hero WhatsApp is not counted as generic CTA.
 */
export function trackLeadLinkClick(
  opts: LeadClickOpts & { channel?: ContactChannel },
): void {
  const channel = opts.channel ?? inferContactChannel(opts.linkUrl)
  if (channel === 'phone') {
    trackPhoneClick(opts)
    return
  }
  if (channel === 'whatsapp') {
    trackWhatsAppClick(opts)
    return
  }
  trackCtaClick(opts)
}

export function trackFormStart(opts: { service?: string } = {}): void {
  const pagePath = currentPagePath()
  trackGaEvent('form_start', {
    page_path: pagePath,
    service: opts.service || inferServiceFromPath(pagePath) || undefined,
  })
}

export function trackFormSubmit(opts: { service?: string } = {}): void {
  const pagePath = currentPagePath()
  trackGaEvent('form_submit', {
    page_path: pagePath,
    service: opts.service || inferServiceFromPath(pagePath) || undefined,
  })
}

export function trackFormError(opts: {
  service?: string
  errorType: string
}): void {
  const pagePath = currentPagePath()
  trackGaEvent('form_error', {
    page_path: pagePath,
    service: opts.service || inferServiceFromPath(pagePath) || undefined,
    error_type: opts.errorType,
  })
}
