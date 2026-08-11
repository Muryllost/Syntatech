import { formatPrice } from '@/utils/format'

export function PriceDisplay({ value, suffix = '/hora', size = 'md' }: { value: number; suffix?: string; size?: 'sm' | 'md' | 'lg' }) {
  const sizeClass = size === 'lg' ? 'text-2xl' : size === 'sm' ? 'text-sm' : 'text-base'
  return (
    <span className={`inline-flex items-baseline gap-1 whitespace-nowrap py-0.5 font-bold leading-normal text-ink-900 dark:text-white ${sizeClass}`}>
      {formatPrice(value)}
      <span className="text-sm font-normal leading-normal text-gray-400">{suffix}</span>
    </span>
  )
}
