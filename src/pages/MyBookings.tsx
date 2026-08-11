import { useState } from 'react'
import { Link } from 'react-router-dom'
import { CalendarX2, MapPin } from 'lucide-react'
import { useBookings } from '@/hooks/useBookings'
import { courts } from '@/data/courts'
import { formatDateLong, formatPrice, capitalizeFirst } from '@/utils/format'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { EmptyState } from '@/components/ui/EmptyState'
import { useToast } from '@/components/ui/Toast'
import type { BookingStatus } from '@/types'

const TABS: { key: BookingStatus; label: string }[] = [
  { key: 'proxima', label: 'Próximas' },
  { key: 'concluida', label: 'Histórico' },
  { key: 'cancelada', label: 'Canceladas' },
]

const STATUS_TONE = { proxima: 'brand', concluida: 'neutral', cancelada: 'danger' } as const

export default function MyBookings() {
  const { bookings, cancelBooking } = useBookings()
  const { showToast } = useToast()
  const [tab, setTab] = useState<BookingStatus>('proxima')

  const filtered = bookings.filter((b) => b.status === tab)

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6">
      <h1 className="text-2xl font-extrabold text-ink-900 dark:text-white">Minhas reservas</h1>

      <div className="mt-5 flex gap-2 border-b border-gray-100 dark:border-gray-800">
        {TABS.map((t) => (
          <button
            key={t.key}
            onClick={() => setTab(t.key)}
            className={`border-b-2 px-4 py-2.5 text-sm font-semibold transition ${
              tab === t.key ? 'border-brand-600 text-brand-700 dark:text-brand-400' : 'border-transparent text-gray-400'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className="mt-6 space-y-4">
        {filtered.length === 0 ? (
          <EmptyState
            icon={CalendarX2}
            title="Nenhuma reserva por aqui"
            description="Suas reservas aparecerão nesta aba assim que você marcar um jogo."
            action={
              <Link to="/buscar">
                <Button>Encontrar quadras</Button>
              </Link>
            }
          />
        ) : (
          filtered.map((booking) => {
            const court = courts.find((c) => c.id === booking.courtId)
            if (!court) return null
            return (
              <div key={booking.id} className="flex flex-col gap-4 rounded-2xl border border-gray-100 p-4 sm:flex-row sm:items-center dark:border-gray-800">
                <img src={court.images[0]} alt={court.name} className="h-20 w-full rounded-xl object-cover sm:w-24" />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <h3 className="font-bold text-ink-900 dark:text-white">{court.name}</h3>
                    <Badge tone={STATUS_TONE[booking.status]}>{TABS.find((t) => t.key === booking.status)?.label.replace(/s$/, '')}</Badge>
                  </div>
                  <p className="flex items-center gap-1 text-xs text-gray-500">
                    <MapPin size={12} /> {court.address}
                  </p>
                  <p className="mt-1 text-sm text-gray-600 dark:text-gray-300">
                    {capitalizeFirst(formatDateLong(booking.date))} · {booking.time} · {booking.durationHours}h
                  </p>
                  <p className="text-sm font-semibold text-ink-900 dark:text-white">{formatPrice(booking.totalPrice)}</p>
                </div>
                <div className="flex shrink-0 gap-2">
                  <Link to={`/quadra/${court.slug}`}>
                    <Button variant="outline" size="sm">
                      Ver quadra
                    </Button>
                  </Link>
                  {booking.status === 'proxima' && (
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => {
                        cancelBooking(booking.id)
                        showToast('Reserva cancelada', 'info')
                      }}
                    >
                      Cancelar
                    </Button>
                  )}
                  {booking.status === 'concluida' && (
                    <Link to={`/quadra/${court.slug}`}>
                      <Button size="sm">Reservar novamente</Button>
                    </Link>
                  )}
                </div>
              </div>
            )
          })
        )}
      </div>
    </div>
  )
}
