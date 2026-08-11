import type { Booking } from '@/types'

export const initialBookings: Booking[] = [
  {
    id: 'b1',
    code: 'SYN-8842',
    courtId: 'c1',
    date: '2026-08-15',
    time: '19:00',
    durationHours: 1,
    totalPrice: 128,
    status: 'proxima',
    createdAt: '2026-08-05',
  },
  {
    id: 'b2',
    code: 'SYN-7731',
    courtId: 'c5',
    date: '2026-08-20',
    time: '20:00',
    durationHours: 2,
    totalPrice: 228,
    status: 'proxima',
    createdAt: '2026-08-06',
  },
  {
    id: 'b3',
    code: 'SYN-6203',
    courtId: 'c4',
    date: '2026-07-22',
    time: '21:00',
    durationHours: 1,
    totalPrice: 96,
    status: 'concluida',
    createdAt: '2026-07-15',
  },
  {
    id: 'b4',
    code: 'SYN-5109',
    courtId: 'c2',
    date: '2026-07-10',
    time: '18:00',
    durationHours: 1,
    totalPrice: 106,
    status: 'cancelada',
    createdAt: '2026-07-02',
  },
]

export const mockUser = {
  id: 'u1',
  name: 'Gabriel Martins',
  email: 'gabriel.martins@email.com',
  phone: '(17) 99888-1234',
  avatar: 'https://i.pravatar.cc/200?img=12',
  memberSince: '2025-03-10',
}
