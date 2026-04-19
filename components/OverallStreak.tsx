interface Props {
  streak: number
  completedToday: number
}

export default function OverallStreak({ streak, completedToday }: Props) {
  return (
    <div className="text-center py-6">
      {streak > 0 ? (
        <>
          <div className="text-6xl mb-2">🔥</div>
          <div className="text-5xl font-bold text-white">{streak}</div>
          <div className="text-white/60 text-sm mt-1 uppercase tracking-widest">
            day streak
          </div>
        </>
      ) : (
        <>
          <div className="text-5xl mb-2">✨</div>
          <div className="text-white/60 text-sm uppercase tracking-widest">
            {completedToday > 0 ? `${completedToday}/3 done today` : 'Start your streak today'}
          </div>
        </>
      )}
    </div>
  )
}
