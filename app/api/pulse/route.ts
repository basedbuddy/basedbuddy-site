import { NextResponse } from 'next/server'
import { getPulse } from '@/lib/pulse/server'

export const dynamic = 'force-dynamic'
export const maxDuration = 60

export async function GET() {
  const { metrics, tables, generatedAt, agenteconomyEnabled } = await getPulse()
  return NextResponse.json(
    { metrics, tables, generatedAt, agenteconomyEnabled },
    { headers: { 'Cache-Control': 'public, s-maxage=60, stale-while-revalidate=300' } },
  )
}
