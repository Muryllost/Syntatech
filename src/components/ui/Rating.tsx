import { Star } from 'lucide-react'

export function Rating({ value, reviewCount, size = 14 }: { value: number; reviewCount?: number; size?: number }) {
  return (
    <span className="inline-flex items-center gap-1 text-sm font-medium text-gray-800 dark:text-gray-100">
      <Star size={size} className="fill-amber-400 text-amber-400" />
      {value.toFixed(1)}
      {reviewCount !== undefined && <span className="text-gray-400 font-normal">({reviewCount})</span>}
    </span>
  )
}
