import { useCallback, useEffect } from 'react'

const STORAGE_KEY = 'beisbol_offline_queue'

interface QueuedEvent {
  url: string
  payload: unknown
  timestamp: string
}

function getQueue(): QueuedEvent[] {
  try {
    const data = localStorage.getItem(STORAGE_KEY)
    return data ? JSON.parse(data) : []
  } catch {
    return []
  }
}

function saveQueue(queue: QueuedEvent[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(queue))
}

export function useOfflineQueue() {
  const syncQueue = useCallback(async () => {
    const queue = getQueue()
    if (queue.length === 0) return

    const apiBase = import.meta.env.VITE_API_URL ?? ''
    const remaining: QueuedEvent[] = []

    for (const event of queue) {
      try {
        const res = await fetch(`${apiBase}${event.url}`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(event.payload),
        })
        if (!res.ok) remaining.push(event)
      } catch {
        remaining.push(event)
      }
    }

    saveQueue(remaining)
  }, [])

  useEffect(() => {
    window.addEventListener('online', syncQueue)
    return () => window.removeEventListener('online', syncQueue)
  }, [syncQueue])

  const queueEvent = useCallback(
    (url: string, payload: unknown) => {
      const queue = getQueue()
      queue.push({ url, payload, timestamp: new Date().toISOString() })
      saveQueue(queue)

      if (navigator.onLine) {
        syncQueue()
      }
    },
    [syncQueue]
  )

  return { queueEvent, syncQueue, getQueue }
}
