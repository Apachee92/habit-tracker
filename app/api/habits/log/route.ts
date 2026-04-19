import { NextResponse } from 'next/server'
import { getAllDays } from '@/lib/kv'

export const dynamic = 'force-dynamic'

export async function GET() {
  try {
    const entries = await getAllDays()
    return NextResponse.json({ entries })
  } catch (err) {
    console.error('[/api/habits/log GET]', err)
    return NextResponse.json({ error: String(err) }, { status: 500 })
  }
}
