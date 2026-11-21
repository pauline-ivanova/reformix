'use client'

import { useEffect } from 'react'
import { usePathname, useSearchParams } from 'next/navigation'
import { trackPageVisit } from '@/lib/visit-trail'

/**
 * Records the session path trail for contact/alcance attribution.
 * Runs on first paint and every client navigation.
 */
export default function VisitTrailTracker() {
  const pathname = usePathname()
  const searchParams = useSearchParams()

  useEffect(() => {
    const search = searchParams?.toString()
    const path = `${pathname || '/'}${search ? `?${search}` : ''}`
    trackPageVisit(path)
  }, [pathname, searchParams])

  return null
}
