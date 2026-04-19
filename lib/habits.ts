export type HabitId = 'journaling' | 'supplements' | 'calories'

export interface HabitDefinition {
  id: HabitId
  label: string
  icon: string
  description: string
}

export interface DayRecord {
  date: string // YYYY-MM-DD
  journaling: boolean
  supplements: boolean
  calories: boolean
}

export interface Streaks {
  journaling: number
  supplements: number
  calories: number
  overall: number
}

export const HABITS: HabitDefinition[] = [
  { id: 'journaling', label: 'Daily Journaling', icon: '📓', description: 'Write in your journal' },
  { id: 'supplements', label: 'Supplements', icon: '💊', description: 'Take your daily supplements' },
  { id: 'calories', label: 'Calorie Counting', icon: '🥗', description: 'Log your food intake' },
]

export function todayKey(): string {
  return new Date().toISOString().slice(0, 10)
}

export function emptyRecord(date: string): DayRecord {
  return { date, journaling: false, supplements: false, calories: false }
}

export function calculateStreaks(records: DayRecord[]): Streaks {
  const sorted = [...records].sort((a, b) => b.date.localeCompare(a.date))
  const today = todayKey()
  const yesterday = new Date(Date.now() - 86400000).toISOString().slice(0, 10)

  // Start counting from today or yesterday (if today isn't logged yet)
  const latestDate = sorted[0]?.date
  const startFrom = latestDate === today || latestDate === yesterday ? latestDate : null

  function countStreak(key: HabitId | 'overall'): number {
    if (!startFrom) return 0
    let streak = 0
    let expected = startFrom
    for (const r of sorted) {
      if (r.date !== expected) break
      const done = key === 'overall'
        ? r.journaling && r.supplements && r.calories
        : r[key]
      if (!done) break
      streak++
      const d = new Date(expected)
      d.setDate(d.getDate() - 1)
      expected = d.toISOString().slice(0, 10)
    }
    return streak
  }

  return {
    journaling: countStreak('journaling'),
    supplements: countStreak('supplements'),
    calories: countStreak('calories'),
    overall: countStreak('overall'),
  }
}

export function motivationalMessage(overall: number): string {
  if (overall === 0) return "Every great streak starts with day one."
  if (overall <= 2) return "Good start — keep showing up."
  if (overall <= 6) return "You're building real momentum."
  if (overall <= 13) return "One week strong. This is becoming a habit."
  if (overall <= 29) return "Two weeks in. You're serious about this."
  if (overall <= 59) return "A full month. You're not the same person."
  return "This is who you are now."
}
