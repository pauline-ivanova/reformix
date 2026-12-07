'use client'

import type { AnchorHTMLAttributes, MouseEvent, ReactNode } from 'react'
import {
  trackLeadLinkClick,
  type ContactChannel,
} from '@/lib/ga4'

type TrackedContactLinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  href: string
  /** Stable id for GA4 breakdowns (e.g. footer_phone, contacto_whatsapp). */
  ctaId?: string
  /** Override auto-detect from href (`tel:` → phone, wa.me → whatsapp). */
  channel?: ContactChannel
  /** Override service dim; defaults to path-derived slug. */
  service?: string
  children: ReactNode
}

/**
 * Plain `<a>` that fires consent-gated `phone_click` / `whatsapp_click`
 * (or `cta_click` if href is neither). Use for tel: / wa.me outside Next Link.
 */
export default function TrackedContactLink({
  href,
  ctaId,
  channel,
  service,
  onClick,
  children,
  ...rest
}: TrackedContactLinkProps) {
  const handleClick = (e: MouseEvent<HTMLAnchorElement>) => {
    const linkText =
      typeof children === 'string'
        ? children
        : e.currentTarget.textContent?.trim() || undefined

    trackLeadLinkClick({
      linkUrl: href,
      linkText,
      ctaId,
      channel,
      service,
    })
    onClick?.(e)
  }

  return (
    <a href={href} onClick={handleClick} {...rest}>
      {children}
    </a>
  )
}
