import { useState } from 'react'
import { useSearchParams, useNavigate, Navigate } from 'react-router-dom'
import { courts } from '@/data/courts'
import { Input } from '@/components/ui/Input'
import { Button } from '@/components/ui/Button'
import { BookingSummary, calculateTotal } from '@/components/booking/BookingSummary'
import { ChevronLeft, QrCode, CreditCard, Loader2 } from 'lucide-react'
import { useBookings } from '@/hooks/useBookings'
import { formatDateLong, capitalizeFirst } from '@/utils/format'

type PaymentMethod = 'pix' | 'cartao'

export default function Checkout() {
  const [params] = useSearchParams()
  const navigate = useNavigate()
  const { addBooking } = useBookings()

  const courtId = params.get('courtId')
  const date = params.get('date')
  const time = params.get('time')
  const duration = Number(params.get('duration') ?? '1')
  const court = courtId ? courts.find((c) => c.id === courtId) : undefined

  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [method, setMethod] = useState<PaymentMethod>('pix')
  const [cardNumber, setCardNumber] = useState('')
  const [cardName, setCardName] = useState('')
  const [cardExpiry, setCardExpiry] = useState('')
  const [cardCvv, setCardCvv] = useState('')
  const [processing, setProcessing] = useState(false)

  if (!court || !date || !time) return <Navigate to="/buscar" replace />

  const isValid = name.trim().length > 2 && email.includes('@') && phone.trim().length >= 8

  function handleConfirm() {
    if (!isValid) return
    setProcessing(true)
    setTimeout(() => {
      const code = `SYN-${Math.floor(1000 + Math.random() * 9000)}`
      addBooking({
        id: `b-${Date.now()}`,
        code,
        courtId: court!.id,
        date: date!,
        time: time!,
        durationHours: duration,
        totalPrice: calculateTotal(court!.pricePerHour, duration),
        status: 'proxima',
        createdAt: new Date().toISOString().slice(0, 10),
      })
      navigate(`/confirmacao?code=${code}&courtId=${court!.id}&date=${date}&time=${time}&duration=${duration}`)
    }, 1800)
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6">
      <button onClick={() => navigate(-1)} className="mb-6 flex items-center gap-1 text-sm font-semibold text-gray-500 hover:text-ink-900 dark:hover:text-white">
        <ChevronLeft size={16} /> Voltar
      </button>

      <h1 className="text-2xl font-extrabold text-ink-900 dark:text-white">Checkout</h1>
      <p className="mt-1 text-sm text-gray-500">Pagamento 100% simulado — nenhuma cobrança real será feita.</p>

      <div className="mt-6 grid gap-8 lg:grid-cols-3">
        <div className="space-y-8 lg:col-span-2">
          <section>
            <h2 className="mb-3 text-base font-bold text-ink-900 dark:text-white">Seus dados</h2>
            <div className="space-y-3">
              <Input label="Nome completo" placeholder="Seu nome" value={name} onChange={(e) => setName(e.target.value)} />
              <Input label="E-mail" type="email" placeholder="voce@email.com" value={email} onChange={(e) => setEmail(e.target.value)} />
              <Input label="Telefone" placeholder="(17) 99999-9999" value={phone} onChange={(e) => setPhone(e.target.value)} />
            </div>
          </section>

          <section>
            <h2 className="mb-3 text-base font-bold text-ink-900 dark:text-white">Forma de pagamento</h2>
            <div className="mb-4 grid grid-cols-2 gap-3">
              <button
                onClick={() => setMethod('pix')}
                className={`flex flex-col items-center gap-2 rounded-xl border p-4 transition ${
                  method === 'pix' ? 'border-brand-600 bg-brand-50 dark:bg-brand-950' : 'border-gray-200 dark:border-gray-700'
                }`}
              >
                <QrCode size={22} className={method === 'pix' ? 'text-brand-600' : 'text-gray-500'} />
                <span className="text-sm font-semibold text-ink-900 dark:text-white">PIX</span>
              </button>
              <button
                onClick={() => setMethod('cartao')}
                className={`flex flex-col items-center gap-2 rounded-xl border p-4 transition ${
                  method === 'cartao' ? 'border-brand-600 bg-brand-50 dark:bg-brand-950' : 'border-gray-200 dark:border-gray-700'
                }`}
              >
                <CreditCard size={22} className={method === 'cartao' ? 'text-brand-600' : 'text-gray-500'} />
                <span className="text-sm font-semibold text-ink-900 dark:text-white">Cartão</span>
              </button>
            </div>

            {method === 'pix' ? (
              <div className="flex flex-col items-center gap-3 rounded-2xl border border-dashed border-gray-200 p-6 text-center dark:border-gray-700">
                <div className="flex h-40 w-40 items-center justify-center rounded-xl bg-gray-100 dark:bg-gray-800">
                  <QrCode size={100} className="text-gray-400" />
                </div>
                <p className="text-xs text-gray-500">QR Code simulado — em produção, escaneie para pagar via PIX.</p>
              </div>
            ) : (
              <div className="space-y-3">
                <Input label="Número do cartão" placeholder="0000 0000 0000 0000" value={cardNumber} onChange={(e) => setCardNumber(e.target.value)} />
                <Input label="Nome no cartão" placeholder="Como está no cartão" value={cardName} onChange={(e) => setCardName(e.target.value)} />
                <div className="grid grid-cols-2 gap-3">
                  <Input label="Validade" placeholder="MM/AA" value={cardExpiry} onChange={(e) => setCardExpiry(e.target.value)} />
                  <Input label="CVV" placeholder="123" value={cardCvv} onChange={(e) => setCardCvv(e.target.value)} />
                </div>
              </div>
            )}
          </section>
        </div>

        <div>
          <div className="sticky top-24 rounded-2xl border border-gray-100 p-5 dark:border-gray-800">
            <div className="flex gap-3">
              <img src={court.images[0]} alt={court.name} className="h-16 w-16 rounded-xl object-cover" />
              <div>
                <h3 className="text-sm font-bold text-ink-900 dark:text-white">{court.name}</h3>
                <p className="text-xs text-gray-500">{capitalizeFirst(formatDateLong(date))}</p>
                <p className="text-xs text-gray-500">{time} · {duration}h</p>
              </div>
            </div>
            <div className="mt-4">
              <BookingSummary pricePerHour={court.pricePerHour} durationHours={duration} />
            </div>
            <Button fullWidth size="lg" className="mt-5" disabled={!isValid} loading={processing} onClick={handleConfirm}>
              {processing ? (
                <span className="flex items-center gap-2">
                  <Loader2 size={16} className="animate-spin" /> Processando...
                </span>
              ) : (
                'Confirmar reserva'
              )}
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
