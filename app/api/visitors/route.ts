import { Redis } from '@upstash/redis'
import { NextResponse } from 'next/server'

const COUNTER_KEY = 'photo-journal:visitors'
const FALLBACK_URL = 'https://abacus.jasoncameron.dev/hit/jatindesign-photojournal/visits'

export async function POST() {
  const url = process.env.UPSTASH_REDIS_REST_URL ?? process.env.KV_REST_API_URL
  const token = process.env.UPSTASH_REDIS_REST_TOKEN ?? process.env.KV_REST_API_TOKEN

  try {
    let count: number
    if (url && token) {
      count = await new Redis({ url, token }).incr(COUNTER_KEY)
    } else {
      const response = await fetch(FALLBACK_URL, { cache: 'no-store', signal: AbortSignal.timeout(5000) })
      if (!response.ok) throw new Error('Visitor counter unavailable')
      const data: { value?: unknown } = await response.json()
      if (typeof data.value !== 'number' || !Number.isSafeInteger(data.value) || data.value < 0) {
        throw new Error('Invalid visitor count')
      }
      count = data.value
    }
    return NextResponse.json({ count }, { headers: { 'Cache-Control': 'no-store' } })
  } catch {
    return NextResponse.json({ error: 'Visitor counter unavailable' }, { status: 503, headers: { 'Cache-Control': 'no-store' } })
  }
}
