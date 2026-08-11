import { formatPrice } from '@/utils/format'

export function BookingSummary({
  pricePerHour,
  durationHours,
}: {
  pricePerHour: number
  durationHours: number
}) {
  const subtotal = pricePerHour * durationHours
  const fee = Math.round(subtotal * 0.08)
  const total = subtotal + fee

  return (
    <div className="space-y-2 border-t border-gray-100 pt-4 text-sm dark:border-gray-800">
      <div className="flex justify-between text-gray-500">
        <span>
          {formatPrice(pricePerHour)} × {durationHours}h
        </span>
        <span>{formatPrice(subtotal)}</span>
      </div>
      <div className="flex justify-between text-gray-500">
        <span>Taxa de serviço</span>
        <span>{formatPrice(fee)}</span>
      </div>
      <div className="flex justify-between border-t border-gray-100 pt-2 text-base font-bold text-ink-900 dark:border-gray-800 dark:text-white">
        <span>Total</span>
        <span>{formatPrice(total)}</span>
      </div>
    </div>
  )
}

export function calculateTotal(pricePerHour: number, durationHours: number) {
  const subtotal = pricePerHour * durationHours
  const fee = Math.round(subtotal * 0.08)
  return subtotal + fee
}
