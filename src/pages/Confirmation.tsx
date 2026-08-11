import { useSearchParams, Link, Navigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { CheckCircle2, QrCode, CalendarPlus, Share2, MapPin } from 'lucide-react'
import { courts } from '@/data/courts'
import { formatDateLong, formatPrice, capitalizeFirst } from '@/utils/format'
import { calculateTotal } from '@/components/booking/BookingSummary'
import { Button } from '@/components/ui/Button'
import { useToast } from '@/components/ui/Toast'

export default function Confirmation() {
  const [params] = useSearchParams()
  const { showToast } = useToast()

  const code = params.get('code')
  const courtId = params.get('courtId')
  const date = params.get('date')
  const time = params.get('time')
  const duration = Number(params.get('duration') ?? '1')
  const court = courtId ? courts.find((c) => c.id === courtId) : undefined

  if (!court || !date || !time || !code) return <Navigate to="/" replace />

  const total = calculateTotal(court.pricePerHour, duration)

  return (
    <div className="mx-auto flex max-w-lg flex-col items-center px-4 py-12 text-center sm:px-6">
      <motion.div
        initial={{ scale: 0.6, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 200, damping: 14 }}
        className="flex h-20 w-20 items-center justify-center rounded-full bg-brand-50 text-brand-600 dark:bg-brand-950 dark:text-brand-300"
      >
        <CheckCircle2 size={44} />
      </motion.div>

      <h1 className="mt-6 text-2xl font-extrabold text-ink-900 dark:text-white sm:text-3xl">Reserva confirmada!</h1>
      <p className="mt-2 text-sm text-gray-500">Prepare a chuteira — seu jogo já está marcado.</p>

      <div className="mt-8 w-full rounded-2xl border border-gray-100 p-6 text-left dark:border-gray-800">
        <div className="flex gap-4">
          <img src={court.images[0]} alt={court.name} className="h-16 w-16 rounded-xl object-cover" />
          <div>
            <h3 className="font-bold text-ink-900 dark:text-white">{court.name}</h3>
            <p className="flex items-center gap-1 text-xs text-gray-500">
              <MapPin size={12} /> {court.address}
            </p>
          </div>
        </div>

        <div className="mt-5 grid grid-cols-2 gap-4 border-t border-gray-100 pt-5 text-sm dark:border-gray-800">
          <div>
            <p className="text-gray-400">Data</p>
            <p className="font-semibold text-ink-900 dark:text-white">{capitalizeFirst(formatDateLong(date))}</p>
          </div>
          <div>
            <p className="text-gray-400">Horário</p>
            <p className="font-semibold text-ink-900 dark:text-white">{time} · {duration}h</p>
          </div>
          <div>
            <p className="text-gray-400">Valor total</p>
            <p className="font-semibold text-ink-900 dark:text-white">{formatPrice(total)}</p>
          </div>
          <div>
            <p className="text-gray-400">Código da reserva</p>
            <p className="font-mono font-semibold text-ink-900 dark:text-white">{code}</p>
          </div>
        </div>

        <div className="mt-5 flex justify-center border-t border-gray-100 pt-5 dark:border-gray-800">
          <div className="flex h-28 w-28 items-center justify-center rounded-xl bg-gray-50 dark:bg-gray-800">
            <QrCode size={72} className="text-gray-400" />
          </div>
        </div>
      </div>

      <div className="mt-6 flex w-full flex-col gap-3 sm:flex-row">
        <Link to="/reservas" className="flex-1">
          <Button fullWidth>Ver minha reserva</Button>
        </Link>
        <Button variant="outline" fullWidth icon={<CalendarPlus size={16} />} onClick={() => showToast('Evento adicionado ao calendário')}>
          Adicionar ao calendário
        </Button>
        <Button variant="ghost" fullWidth icon={<Share2 size={16} />} onClick={() => showToast('Link de compartilhamento copiado', 'info')}>
          Compartilhar
        </Button>
      </div>
    </div>
  )
}
