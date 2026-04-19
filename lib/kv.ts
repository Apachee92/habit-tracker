import { Redis } from '@upstash/redis'
import type { DayRecord } from './habits'

const redis = new Redis({
  url: process.env.UPSTASH_REDIS_REST_URL!,
  token: process.env.UPSTASH_REDIS_REST_TOKEN!,
})

export async function getDay(date: string): Promise<DayRecord | null> {
  return redis.get<DayRecord>(`habits:log:${date}`)
}

export async function setDay(record: DayRecord): Promise<void> {
  await redis.set(`habits:log:${record.date}`, record)
}

export async function getAllDays(): Promise<DayRecord[]> {
  const keys = await redis.keys('habits:log:*')
  if (keys.length === 0) return []
  const values = await redis.mget<DayRecord[]>(...keys)
  return values
    .filter((v): v is DayRecord => v !== null)
    .sort((a, b) => b.date.localeCompare(a.date))
}

export async function getPushSubscription(): Promise<PushSubscriptionJSON | null> {
  return redis.get<PushSubscriptionJSON>('push:subscription')
}

export async function setPushSubscription(sub: PushSubscriptionJSON): Promise<void> {
  await redis.set('push:subscription', sub)
}
