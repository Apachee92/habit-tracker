import { NextResponse } from 'next/server'
import { setPushSubscription } from '@/lib/kv'

export async function POST(request: Request) {
  const sub = await request.json() as PushSubscriptionJSON
  if (!sub.endpoint) {
    return NextResponse.json({ error: 'Invalid subscription' }, { status: 400 })
  }
  await setPushSubscription(sub)
  return NextResponse.json({ ok: true })
}
