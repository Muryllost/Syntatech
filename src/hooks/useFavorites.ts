import { useCallback, useEffect, useState } from 'react'

const STORAGE_KEY = 'syntatech:favorites'

function readStorage(): string[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? (JSON.parse(raw) as string[]) : []
  } catch {
    return []
  }
}

export function useFavorites() {
  const [favorites, setFavorites] = useState<string[]>(() => readStorage())

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(favorites))
  }, [favorites])

  const isFavorite = useCallback((courtId: string) => favorites.includes(courtId), [favorites])

  const toggleFavorite = useCallback((courtId: string) => {
    setFavorites((prev) => (prev.includes(courtId) ? prev.filter((id) => id !== courtId) : [...prev, courtId]))
  }, [])

  return { favorites, isFavorite, toggleFavorite }
}
