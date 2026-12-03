import { useEffect, useRef, useState } from 'react'

/** State that survives reload. Scoped by a key so each tool keeps its own. */
export function usePersisted<T>(key: string, initial: T) {
  const [value, setValue] = useState<T>(() => {
    try {
      const raw = localStorage.getItem(key)
      if (raw) return JSON.parse(raw) as T
    } catch {
      /* corrupt or unavailable, fall through */
    }
    return initial
  })

  const first = useRef(true)
  useEffect(() => {
    if (first.current) {
      first.current = false
      return
    }
    try {
      localStorage.setItem(key, JSON.stringify(value))
    } catch {
      /* quota or private mode */
    }
  }, [key, value])

  const reset = () => {
    try {
      localStorage.removeItem(key)
    } catch {
      /* noop */
    }
    setValue(initial)
  }

  return [value, setValue, reset] as const
}

/** Add working days to a date (negative goes backwards), skipping Sunday only. */
export function addWorkDays(from: Date, days: number): Date {
  const d = new Date(from)
  if (!Number.isFinite(days) || days === 0) return d
  const step = days > 0 ? 1 : -1
  let remaining = Math.abs(Math.round(days))
  while (remaining > 0) {
    d.setDate(d.getDate() + step)
    if (d.getDay() !== 0) remaining -= 1
  }
  return d
}

export function fmtDate(d: Date): string {
  return d.toLocaleDateString('id-ID', { day: '2-digit', month: 'short', year: 'numeric' })
}

export function daysBetween(a: Date, b: Date): number {
  return Math.round((b.getTime() - a.getTime()) / 86400000)
}
