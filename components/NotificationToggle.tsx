'use client'

import { useEffect, useState } from 'react'

type Status = 'unsupported' | 'not-standalone' | 'default' | 'granted' | 'denied' | 'loading'

export default function NotificationToggle() {
  const [status, setStatus] = useState<Status>('loading')

  useEffect(() => {
    if (!('Notification' in window) || !('serviceWorker' in navigator)) {
      setStatus('unsupported')
      return
    }
    const isStandalone = window.matchMedia('(display-mode: standalone)').matches
    if (!isStandalone) {
      setStatus('not-standalone')
      return
    }
    setStatus(Notification.permission as Status)
  }, [])

  async function enable() {
    setStatus('loading')
    try {
      const permission = await Notification.requestPermission()
      if (permission !== 'granted') { setStatus('denied'); return }

      const reg = await navigator.serviceWorker.ready
      const existing = await reg.pushManager.getSubscription()
      const sub = existing ?? await reg.pushManager.subscribe({
        userVisibleOnly: true,
        applicationServerKey: process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY,
      })

      await fetch('/api/push/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(sub.toJSON()),
      })
      setStatus('granted')
    } catch {
      setStatus('default')
    }
  }

  if (status === 'loading') return null

  if (status === 'not-standalone') {
    return (
      <div className="rounded-xl bg-amber-500/10 border border-amber-500/20 p-4 text-center text-sm text-amber-300">
        <p className="font-medium mb-1">Add to Home Screen to enable reminders</p>
        <p className="text-amber-300/70 text-xs">
          Tap Share → "Add to Home Screen" in Safari, then open from there.
        </p>
      </div>
    )
  }

  if (status === 'unsupported') {
    return (
      <p className="text-center text-white/30 text-xs">
        Push notifications not supported in this browser.
      </p>
    )
  }

  if (status === 'denied') {
    return (
      <p className="text-center text-white/40 text-xs">
        Notifications blocked. Go to Settings → Safari → Notifications to re-enable.
      </p>
    )
  }

  if (status === 'granted') {
    return (
      <div className="flex items-center justify-center gap-2 text-emerald-400 text-sm">
        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
          <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
          <path d="M13.73 21a2 2 0 0 1-3.46 0" />
        </svg>
        <span>8pm reminders on</span>
      </div>
    )
  }

  // default — not yet asked
  return (
    <button
      onClick={enable}
      className="w-full rounded-xl bg-white/5 border border-white/10 py-3 text-sm text-white/70 hover:bg-white/10 transition-colors"
    >
      🔔 Enable 8pm reminders
    </button>
  )
}
