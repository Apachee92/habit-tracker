import type { DayRecord } from '@/lib/habits'

interface Props {
  entries: DayRecord[]
}

function formatDate(dateStr: string): string {
  const d = new Date(dateStr + 'T00:00:00')
  return d.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' })
}

function Dot({ done }: { done: boolean }) {
  return (
    <span className={`inline-block w-3 h-3 rounded-full ${done ? 'bg-emerald-500' : 'bg-white/20'}`} />
  )
}

export default function HabitLog({ entries }: Props) {
  if (entries.length === 0) {
    return (
      <div className="text-center text-white/40 py-16 text-sm">
        No history yet. Start tracking today!
      </div>
    )
  }

  const totalByHabit = entries.reduce(
    (acc, e) => ({
      journaling: acc.journaling + (e.journaling ? 1 : 0),
      supplements: acc.supplements + (e.supplements ? 1 : 0),
      calories: acc.calories + (e.calories ? 1 : 0),
    }),
    { journaling: 0, supplements: 0, calories: 0 },
  )

  return (
    <div>
      {/* Summary */}
      <div className="grid grid-cols-3 gap-3 mb-6">
        {[
          { label: '📓 Journal', count: totalByHabit.journaling },
          { label: '💊 Supps', count: totalByHabit.supplements },
          { label: '🥗 Calories', count: totalByHabit.calories },
        ].map(({ label, count }) => (
          <div key={label} className="bg-white/5 rounded-xl p-3 text-center">
            <div className="text-xl font-bold text-white">{count}</div>
            <div className="text-white/50 text-xs mt-0.5">{label}</div>
          </div>
        ))}
      </div>

      {/* Log entries */}
      <div className="space-y-2">
        {entries.map(entry => {
          const allDone = entry.journaling && entry.supplements && entry.calories
          return (
            <div
              key={entry.date}
              className={`
                flex items-center justify-between rounded-xl px-4 py-3
                ${allDone ? 'bg-emerald-500/10 border border-emerald-500/20' : 'bg-white/5'}
              `}
            >
              <span className="text-white/70 text-sm">{formatDate(entry.date)}</span>
              <div className="flex items-center gap-2">
                <Dot done={entry.journaling} />
                <Dot done={entry.supplements} />
                <Dot done={entry.calories} />
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
