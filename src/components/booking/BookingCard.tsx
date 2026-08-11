import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import type { Court } from '@/types'
import { DatePicker } from './DatePicker'
import { TimeSlotPicker } from './TimeSlotPicker'
import { BookingSummary } from './BookingSummary'
import { Button } from '@/components/ui/Button'
import { PriceDisplay } from '@/components/ui/PriceDisplay'
import { Minus, Plus } from 'lucide-react'

export function BookingCard({ court }: { court: Court }) {
  const navigate = useNavigate()
  const [date, setDate] = useState<string | null>(court.availability[0]?.date ?? null)
  const [time, setTime] = useState<string | null>(null)
  const [duration, setDuration] = useState(1)

  const dayAvailability = court.availability.find((a) => a.date === date)

  function handleContinue() {
    if (!date || !time) return
    const params = new URLSearchParams({ courtId: court.id, date, time, duration: String(duration) })
    navigate(`/reserva?${params.toString()}`)
  }

  return (
    <div className="rounded-2xl border border-gray-100 p-5 shadow-card dark:border-gray-800">
      <div className="mb-4 flex items-baseline justify-between">
        <h3 className="text-lg font-bold text-ink-900 dark:text-white">Reserve sua quadra</h3>
        <PriceDisplay value={court.pricePerHour} />
      </div>

      <div className="mb-4">
        <p className="mb-2 text-xs font-semibold uppercase text-gray-500">Data</p>
        <DatePicker
          dates={court.availability.map((a) => a.date)}
          selected={date}
          onSelect={(d) => {
            setDate(d)
            setTime(null)
          }}
        />
      </div>

      <div className="mb-4">
        <p className="mb-2 text-xs font-semibold uppercase text-gray-500">Horário</p>
        {dayAvailability ? (
          <TimeSlotPicker slots={dayAvailability.slots} selected={time} onSelect={setTime} />
        ) : (
          <p className="text-sm text-gray-400">Selecione uma data</p>
        )}
      </div>

      <div className="mb-4 flex items-center justify-between">
        <p className="text-xs font-semibold uppercase text-gray-500">Duração</p>
        <div className="flex items-center gap-3 rounded-full border border-gray-200 px-2 py-1 dark:border-gray-700">
          <button
            onClick={() => setDuration((d) => Math.max(1, d - 1))}
            className="flex h-7 w-7 items-center justify-center rounded-full text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-800"
          >
            <Minus size={14} />
          </button>
          <span className="w-10 text-center text-sm font-semibold text-ink-900 dark:text-white">{duration}h</span>
          <button
            onClick={() => setDuration((d) => Math.min(4, d + 1))}
            className="flex h-7 w-7 items-center justify-center rounded-full text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-800"
          >
            <Plus size={14} />
          </button>
        </div>
      </div>

      <BookingSummary pricePerHour={court.pricePerHour} durationHours={duration} />

      <Button fullWidth size="lg" className="mt-4" disabled={!date || !time} onClick={handleContinue}>
        Continuar
      </Button>
    </div>
  )
}
