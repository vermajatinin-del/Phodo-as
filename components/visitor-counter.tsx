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
    <div className="pointer-events-none fixed bottom-8 right-6 z-30 flex items-center gap-2 rounded-full border border-border bg-background px-3 py-1 text-sm text-foreground/70">
      <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-visitor-accent motion-safe:animate-pulse" />
      <span>{new Intl.NumberFormat('en').format(count)} {count === 1 ? 'explorer' : 'explorers'}</span>
    </div>
  )
}
