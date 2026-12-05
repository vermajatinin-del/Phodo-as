'use client'

import useSWR from 'swr'

const SESSION_KEY = 'photo-journal-visitor-count'

async function getVisitCount(): Promise<number | null> {
  let stored: string | null = null
  try {
    stored = sessionStorage.getItem(SESSION_KEY)
    if (stored === 'pending') return null
    if (stored !== null && /^\d+$/.test(stored)) return Number(stored)
    sessionStorage.setItem(SESSION_KEY, 'pending')
  } catch {
    // Storage may be disabled; SWR still deduplicates requests in this page.
  }

  try {
    const response = await fetch('/api/visitors', { method: 'POST', cache: 'no-store' })
    if (!response.ok) throw new Error('Visitor count unavailable')
    const { count }: { count: number } = await response.json()
    if (!Number.isSafeInteger(count) || count < 0) throw new Error('Invalid visitor count')
    try { sessionStorage.setItem(SESSION_KEY, String(count)) } catch {}
    return count
  } catch {
    try { sessionStorage.removeItem(SESSION_KEY) } catch {}
    return null
  }
}

export function VisitorCounter() {
  const { data: count } = useSWR('photo-journal-visitor-count', getVisitCount, {
    revalidateOnFocus: false,
    revalidateOnReconnect: false,
    shouldRetryOnError: false,
  })

  if (count == null) return null

  return (
    <div className="pointer-events-none fixed bottom-4 right-6 z-40 pb-[env(safe-area-inset-bottom,16px)] sm:bottom-8 sm:pb-0">
      <div className="visitor-counter pointer-events-auto inline-flex items-center gap-2 overflow-hidden rounded-full px-3.5 py-1.5 text-[13px] font-medium tracking-[-0.01em] tabular-nums">
        <span aria-hidden="true" className="visitor-counter-dot h-2 w-2 rounded-full motion-safe:animate-pulse" />
        <span>{new Intl.NumberFormat('en').format(count)} {count === 1 ? 'explorer' : 'explorers'}</span>
      </div>
    </div>
  )
}
