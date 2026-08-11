import { useSearchParams, useNavigate, Navigate } from 'react-router-dom'
import { courts } from '@/data/courts'
import { formatDateLong, capitalizeFirst } from '@/utils/format'
import { BookingSummary } from '@/components/booking/BookingSummary'
import { Button } from '@/components/ui/Button'
import { ChevronLeft, MapPin } from 'lucide-react'

export default function ReservationFlow() {
  const [params] = useSearchParams()
  const navigate = useNavigate()

  const courtId = params.get('courtId')
  const date = params.get('date')
  const time = params.get('time')
  const duration = Number(params.get('duration') ?? '1')

  const court = courtId ? courts.find((c) => c.id === courtId) : undefined

  if (!court || !date || !time) return <Navigate to="/buscar" replace />

  function handleContinue() {
    const checkoutParams = new URLSearchParams({ courtId: court!.id, date: date!, time: time!, duration: String(duration) })
    navigate(`/checkout?${checkoutParams.toString()}`)
  }

  return (
    <div className="mx-auto max-w-2xl px-4 py-8 sm:px-6">
      <button onClick={() => navigate(-1)} className="mb-6 flex items-center gap-1 text-sm font-semibold text-gray-500 hover:text-ink-900 dark:hover:text-white">
        <ChevronLeft size={16} /> Voltar
      </button>

      <h1 className="text-2xl font-extrabold text-ink-900 dark:text-white">Confirme sua reserva</h1>
      <p className="mt-1 text-sm text-gray-500">Revise os detalhes antes de continuar para o pagamento.</p>

      <div className="mt-6 flex gap-4 rounded-2xl border border-gray-100 p-4 dark:border-gray-800">
        <img src={court.images[0]} alt={court.name} className="h-20 w-20 rounded-xl object-cover" />
        <div>
          <h3 className="font-bold text-ink-900 dark:text-white">{court.name}</h3>
          <p className="flex items-center gap-1 text-xs text-gray-500">
            <MapPin size={12} /> {court.address}
          </p>
        </div>
      </div>

      <div className="mt-6 space-y-3 rounded-2xl border border-gray-100 p-5 dark:border-gray-800">
        <div className="flex justify-between text-sm">
          <span className="text-gray-500">Data</span>
          <span className="font-semibold text-ink-900 dark:text-white">{capitalizeFirst(formatDateLong(date))}</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-gray-500">Horário</span>
          <span className="font-semibold text-ink-900 dark:text-white">{time}</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-gray-500">Duração</span>
          <span className="font-semibold text-ink-900 dark:text-white">{duration}h</span>
        </div>
      </div>

      <div className="mt-6 rounded-2xl border border-gray-100 p-5 dark:border-gray-800">
        <BookingSummary pricePerHour={court.pricePerHour} durationHours={duration} />
      </div>

      <Button fullWidth size="lg" className="mt-6" onClick={handleContinue}>
        Continuar para pagamento
      </Button>
    </div>
  )
}
