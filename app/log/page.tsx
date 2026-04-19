import Link from 'next/link'
import HabitLog from '@/components/HabitLog'
import { getAllDays } from '@/lib/kv'

export const dynamic = 'force-dynamic'

export default async function LogPage() {
  const entries = await getAllDays()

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

        <HabitLog entries={entries} />
      </div>
    </main>
  )
}
