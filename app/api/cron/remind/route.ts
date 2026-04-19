import { NextResponse } from 'next/server'
import { getPushSubscription, getDay } from '@/lib/kv'
import { sendPushNotification } from '@/lib/push'
import { todayKey } from '@/lib/habits'

export async function GET(request: Request) {
  const auth = request.headers.get('authorization')
  if (auth !== `Bearer ${process.env.CRON_SECRET}`) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const sub = await getPushSubscription()
  if (!sub) {
    return NextResponse.json({ ok: false, reason: 'No subscription' })
  }

  const today = await getDay(todayKey())
  const done = [today?.journaling, today?.supplements, today?.calories].filter(Boolean).length
  const remaining = 3 - done

  const body = remaining === 0
    ? "All done today — great work! Keep the streak alive tomorrow."
    : remaining === 3
      ? "Don't forget to log your habits for today — journal, supplements, calories."
      : `You've completed ${done}/3 habits today. ${remaining} left — finish strong.`

  await sendPushNotification(sub, {
    title: "Time to check in",
    body,
  })

  return NextResponse.json({ ok: true })
}
