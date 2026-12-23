import { useState, useEffect, useCallback } from 'react'

export function useLocalStorage<T>(key: string, initialValue: T) {
  const [value, setValue] = useState<T>(() => {
    try {
      const raw = window.localStorage.getItem(key)
      if (raw !== null) {
        return JSON.parse(raw) as T
      }
    } catch {
      // Ignore storage read errors and fall back to initial value
    }
    return initialValue
  })

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value))
    } catch {
      // Ignore quota / private mode write errors
    }
  }, [key, value])

  const reset = useCallback(() => {
    setValue(initialValue)
  }, [initialValue])

  return [value, setValue, reset] as const
}
