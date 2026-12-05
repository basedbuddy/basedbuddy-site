import { NextResponse } from 'next/server'
import { getPulse } from '@/lib/pulse/server'

export const dynamic = 'force-dynamic'
export const maxDuration = 60

export async function GET() {
  const { sources, generatedAt } = await getPulse()
  return NextResponse.json(
    {
      checkedAt: generatedAt,
      sources: sources.map(({ name, status, error }) => ({ name, status, error })),
    },
    { headers: { 'Cache-Control': 'no-store' } },
  )
}
