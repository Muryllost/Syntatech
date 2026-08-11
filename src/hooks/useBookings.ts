import { useCallback, useEffect, useState } from 'react'
import type { Booking } from '@/types'
import { initialBookings } from '@/data/bookings'

const STORAGE_KEY = 'syntatech:bookings'

function readStorage(): Booking[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? (JSON.parse(raw) as Booking[]) : initialBookings
  } catch {
    return initialBookings
  }
}

export function useBookings() {
  const [bookings, setBookings] = useState<Booking[]>(() => readStorage())

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(bookings))
  }, [bookings])

  const addBooking = useCallback((booking: Booking) => {
    setBookings((prev) => [booking, ...prev])
  }, [])

  const cancelBooking = useCallback((id: string) => {
    setBookings((prev) => prev.map((b) => (b.id === id ? { ...b, status: 'cancelada' as const } : b)))
  }, [])

  return { bookings, addBooking, cancelBooking }
}
