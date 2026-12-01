import { NextResponse, type NextRequest } from 'next/server'
import { BASE_IQ_PATH } from '@/lib/base-iq/paths'
import {
  createAdminClient,
  createRouteClient,
  isBaseIqConfigured,
  upsertPlayer,
} from '@/lib/base-iq/server/supabase'

export async function GET(request: NextRequest) {
  const { searchParams, origin } = request.nextUrl
  const code = searchParams.get('code')
  const back = new URL(BASE_IQ_PATH, origin)

  if (!code || !isBaseIqConfigured()) {
    back.searchParams.set('signin', 'failed')
    return NextResponse.redirect(back)
  }

  const supabase = await createRouteClient()
  const { data, error } = await supabase.auth.exchangeCodeForSession(code)
  if (error || !data.user) {
    console.error('[base-iq] auth callback', error)
    back.searchParams.set('signin', 'failed')
    return NextResponse.redirect(back)
  }

  try {
    await upsertPlayer(createAdminClient(), data.user)
  } catch (upsertError) {
    console.error('[base-iq] player upsert', upsertError)
  }

  return NextResponse.redirect(back)
}
