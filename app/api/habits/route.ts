import { NextResponse } from 'next/server'
import { getDay, setDay, getAllDays } from '@/lib/kv'
import { todayKey, emptyRecord, calculateStreaks, motivationalMessage, HABITS } from '@/lib/habits'
import type { HabitId } from '@/lib/habits'

export async function GET() {
  try {
    const date = todayKey()
    const [todayRecord, allDays] = await Promise.all([
      getDay(date),
      getAllDays(),
    ])

    const today = todayRecord ?? emptyRecord(date)
    const allWithToday = todayRecord
      ? allDays
      : [today, ...allDays.filter(d => d.date !== date)]

    const streaks = calculateStreaks(allWithToday)
    const message = motivationalMessage(streaks.overall)

    return NextResponse.json({ today, streaks, message, date })
  } catch (err) {
    console.error('[/api/habits GET]', err)
    return NextResponse.json({ error: String(err) }, { status: 500 })
  }
}

export async function POST(request: Request) {
  try {
    const { habit } = await request.json() as { habit: HabitId }

    if (!HABITS.find(h => h.id === habit)) {
      return NextResponse.json({ error: 'Invalid habit' }, { status: 400 })
    }

    const date = todayKey()
    const existing = await getDay(date) ?? emptyRecord(date)
    const updated = { ...existing, [habit]: !existing[habit] }
    await setDay(updated)

    const allDays = await getAllDays()
    const allWithToday = [updated, ...allDays.filter(d => d.date !== date)]
    const streaks = calculateStreaks(allWithToday)

    return NextResponse.json({ today: updated, streaks })
  } catch (err) {
    console.error('[/api/habits POST]', err)
    return NextResponse.json({ error: String(err) }, { status: 500 })
  }
}
