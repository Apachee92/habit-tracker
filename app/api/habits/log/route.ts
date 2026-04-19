import { NextResponse } from 'next/server'
import { getAllDays } from '@/lib/kv'

export async function GET() {
  const entries = await getAllDays()
  return NextResponse.json({ entries })
}
