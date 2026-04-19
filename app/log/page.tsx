import Link from 'next/link'
import HabitLog from '@/components/HabitLog'
import { getAllDays } from '@/lib/kv'

export const dynamic = 'force-dynamic'

export default async function LogPage() {
  let entries: import('@/lib/habits').DayRecord[] = []
  let dbError: string | null = null

  try {
    entries = await getAllDays()
  } catch (err) {
    console.error('[/log]', err)
    dbError = String(err)
  }

  return (
    <main
      className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white"
      style={{ paddingTop: 'env(safe-area-inset-top)', paddingBottom: 'env(safe-area-inset-bottom)' }}
    >
      <div className="max-w-md mx-auto px-4 py-6">
        <div className="flex items-center gap-3 mb-6">
          <Link href="/" className="text-white/50 hover:text-white/80 transition-colors text-sm">
            ← Back
          </Link>
          <h1 className="text-xl font-bold text-white">History</h1>
        </div>

        {dbError ? (
          <div className="bg-red-500/10 border border-red-500/20 rounded-xl p-4 text-red-300 text-sm">
            <p className="font-medium mb-1">Could not load history</p>
            <p className="text-red-300/70 text-xs font-mono">{dbError}</p>
          </div>
        ) : (
          <HabitLog entries={entries} />
        )}
      </div>
    </main>
  )
}
