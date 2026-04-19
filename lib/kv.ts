import { Redis } from '@upstash/redis'
import type { DayRecord } from './habits'

function getRedis(): Redis {
  const url = process.env.UPSTASH_REDIS_REST_URL ?? process.env.KV_REST_API_URL
  const token = process.env.UPSTASH_REDIS_REST_TOKEN ?? process.env.KV_REST_API_TOKEN
  if (!url || !token) {
    throw new Error(
      'Redis not configured. Set UPSTASH_REDIS_REST_URL and UPSTASH_REDIS_REST_TOKEN in Vercel environment variables.',
    )
  }
  return new Redis({ url, token })
}

export async function getDay(date: string): Promise<DayRecord | null> {
  return getRedis().get<DayRecord>(`habits:log:${date}`)
}

export async function setDay(record: DayRecord): Promise<void> {
  await getRedis().set(`habits:log:${record.date}`, record)
}

export async function getAllDays(): Promise<DayRecord[]> {
  const redis = getRedis()
  const keys = await redis.keys('habits:log:*')
  if (keys.length === 0) return []
  const values = await redis.mget<DayRecord[]>(...keys)
  return values
    .filter((v): v is DayRecord => v !== null)
    .sort((a, b) => b.date.localeCompare(a.date))
}

export async function getPushSubscription(): Promise<PushSubscriptionJSON | null> {
  return getRedis().get<PushSubscriptionJSON>('push:subscription')
}

export async function setPushSubscription(sub: PushSubscriptionJSON): Promise<void> {
  await getRedis().set('push:subscription', sub)
}
