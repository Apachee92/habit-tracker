import webpush from 'web-push'

export async function sendPushNotification(
  subscription: PushSubscriptionJSON,
  payload: { title: string; body: string },
): Promise<void> {
  webpush.setVapidDetails(
    process.env.VAPID_EMAIL!,
    process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY!,
    process.env.VAPID_PRIVATE_KEY!,
  )
  await webpush.sendNotification(
    subscription as webpush.PushSubscription,
    JSON.stringify({ ...payload, icon: '/icons/icon-192x192.png', url: '/' }),
  )
}
