'use client'

import type { HabitDefinition } from '@/lib/habits'

interface Props {
  habit: HabitDefinition
  completed: boolean
  streak: number
  onToggle: () => void
  loading: boolean
}

export default function HabitCard({ habit, completed, streak, onToggle, loading }: Props) {
  return (
    <button
      onClick={onToggle}
      disabled={loading}
      className={`
        w-full text-left rounded-2xl p-5 transition-all duration-200 active:scale-95
        ${completed
          ? 'bg-gradient-to-r from-emerald-500 to-teal-500 text-white shadow-lg shadow-emerald-500/30'
          : 'bg-white/10 text-white/80 border border-white/10'
        }
      `}
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="text-2xl">{habit.icon}</span>
          <div>
            <p className={`font-semibold text-base ${completed ? 'text-white' : 'text-white/90'}`}>
              {habit.label}
            </p>
            {streak > 0 && (
              <p className={`text-xs mt-0.5 ${completed ? 'text-emerald-100' : 'text-white/50'}`}>
                🔥 {streak} day streak
              </p>
            )}
          </div>
        </div>
        <div className={`
          w-8 h-8 rounded-full flex items-center justify-center transition-all
          ${completed ? 'bg-white/20' : 'border-2 border-white/20'}
        `}>
          {completed && (
            <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
          )}
        </div>
      </div>
    </button>
  )
}
