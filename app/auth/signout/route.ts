import { NextResponse } from 'next/server'
import {
  createRouteClient,
  isBaseIqConfigured,
} from '@/lib/base-iq/server/supabase'

export async function POST() {
  if (isBaseIqConfigured()) {
    const supabase = await createRouteClient()
    await supabase.auth.signOut()
  }
  return NextResponse.json({ ok: true })
}
