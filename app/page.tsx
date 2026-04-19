'use client'

import { useEffect, useState, useCallback } from 'react'
import Link from 'next/link'
import HabitCard from '@/components/HabitCard'
import OverallStreak from '@/components/OverallStreak'
import MotivationalMessage from '@/components/MotivationalMessage'
import NotificationToggle from '@/components/NotificationToggle'
import { HABITS } from '@/lib/habits'
import type { DayRecord, Streaks } from '@/lib/habits'

interface DashboardData {
  today: DayRecord
  streaks: Streaks
  message: string
  date: string
}

function formatHeaderDate(dateStr: string): string {
  const d = new Date(dateStr + 'T00:00:00')
  return d.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' })
}

export default function Dashboard() {
  const [data, setData] = useState<DashboardData | null>(null)
  const [loadingHabit, setLoadingHabit] = useState<string | null>(null)
  const [error, setError] = useState(false)

  const load = useCallback(async () => {
    try {
      const res = await fetch('/api/habits')
      if (!res.ok) throw new Error()
      setData(await res.json())
    } catch {
      setError(true)
    }
  }, [])

  useEffect(() => { load() }, [load])

  async function toggle(habitId: string) {
    if (!data || loadingHabit) return
    setLoadingHabit(habitId)

    const prev = data
    setData(d => d ? { ...d, today: { ...d.today, [habitId]: !d.today[habitId as keyof DayRecord] } } : d)

    try {
      const res = await fetch('/api/habits', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ habit: habitId }),
      })
      if (!res.ok) throw new Error()
      const { today, streaks } = await res.json()
      setData(d => d ? { ...d, today, streaks } : d)
    } catch {
      setData(prev)
    } finally {
      setLoadingHabit(null)
    }
  }

  const completedToday = data
    ? [data.today.journaling, data.today.supplements, data.today.calories].filter(Boolean).length
    : 0

  return (
    <main
      className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white"
      style={{ paddingTop: 'env(safe-area-inset-top)', paddingBottom: 'env(safe-area-inset-bottom)' }}
    >
      <div className="max-w-md mx-auto px-4 py-6">
        <div className="flex items-center justify-between mb-2">
          <h1 className="text-xl font-bold text-white">Habit Tracker</h1>
          <Link href="/log" className="text-white/50 text-sm hover:text-white/80 transition-colors">
            History →
          </Link>
        </div>
        {data && (
          <p className="text-white/40 text-sm mb-6">{formatHeaderDate(data.date)}</p>
        )}

        {error && (
          <div className="bg-red-500/10 border border-red-500/20 rounded-xl p-4 mb-6 text-center text-red-300 text-sm">
            Could not load habits. Check your connection.
          </div>
        )}

        {!data && !error && (
          <div className="space-y-3 animate-pulse">
            <div className="h-32 bg-white/5 rounded-2xl" />
            <div className="h-16 bg-white/5 rounded-2xl" />
            <div className="h-20 bg-white/5 rounded-2xl" />
            <div className="h-20 bg-white/5 rounded-2xl" />
            <div className="h-20 bg-white/5 rounded-2xl" />
          </div>
        )}

        {data && (
          <>
            <OverallStreak streak={data.streaks.overall} completedToday={completedToday} />
            <MotivationalMessage message={data.message} />

            <div className="flex gap-1.5 justify-center mb-6">
              {[0, 1, 2].map(i => (
                <div
                  key={i}
                  className={`h-1.5 flex-1 rounded-full transition-all ${i < completedToday ? 'bg-emerald-500' : 'bg-white/10'}`}
                />
              ))}
            </div>

            <div className="space-y-3 mb-6">
              {HABITS.map(habit => (
                <HabitCard
                  key={habit.id}
                  habit={habit}
                  completed={data.today[habit.id]}
                  streak={data.streaks[habit.id]}
                  onToggle={() => toggle(habit.id)}
                  loading={loadingHabit === habit.id}
                />
              ))}
            </div>

            <NotificationToggle />
          </>
        )}
      </div>
    </main>
  )
}
