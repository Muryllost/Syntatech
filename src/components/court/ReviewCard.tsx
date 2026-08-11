import type { Review } from '@/types'
import { Rating } from '@/components/ui/Rating'
import { formatDateShort } from '@/utils/format'

export function ReviewCard({ review }: { review: Review }) {
  return (
    <div className="rounded-2xl border border-gray-100 p-4 dark:border-gray-800">
      <div className="flex items-center gap-3">
        <img src={review.authorAvatar} alt={review.authorName} className="h-10 w-10 rounded-full object-cover" />
        <div>
          <div className="text-sm font-semibold text-ink-900 dark:text-white">{review.authorName}</div>
          <div className="text-xs text-gray-400">{formatDateShort(review.date)}</div>
        </div>
        <div className="ml-auto">
          <Rating value={review.rating} />
        </div>
      </div>
      <p className="mt-3 text-sm leading-relaxed text-gray-600 dark:text-gray-300">{review.comment}</p>
    </div>
  )
}
