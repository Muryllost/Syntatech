import { Link } from 'react-router-dom'
import { Heart, MapPin } from 'lucide-react'
import type { Court } from '@/types'
import { Rating } from '@/components/ui/Rating'
import { PriceDisplay } from '@/components/ui/PriceDisplay'
import { Badge } from '@/components/ui/Badge'
import { badgeLabel } from '@/utils/format'
import { getSportName as sportName } from '@/data/sports'
import { motion } from 'framer-motion'

const BADGE_TONE: Record<string, 'brand' | 'ink' | 'warning' | 'success'> = {
  'disponivel-hoje': 'success',
  'mais-reservada': 'warning',
  'melhor-avaliada': 'brand',
  destaque: 'ink',
}

export function CourtCard({
  court,
  isFavorite,
  onToggleFavorite,
  onHover,
  highlighted,
}: {
  court: Court
  isFavorite: boolean
  onToggleFavorite: (id: string) => void
  onHover?: (id: string | null) => void
  highlighted?: boolean
}) {
  return (
    <motion.div
      layout
      onMouseEnter={() => onHover?.(court.id)}
      onMouseLeave={() => onHover?.(null)}
      className={`group relative w-full rounded-2xl transition-shadow ${
        highlighted ? 'ring-2 ring-brand-500' : ''
      }`}
    >
      <Link to={`/quadra/${court.slug}`} className="block">
        <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-gray-100">
          <img
            src={court.images[0]}
            alt={court.name}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
          {court.badges[0] && (
            <div className="absolute left-3 top-3">
              <Badge tone={BADGE_TONE[court.badges[0]] ?? 'neutral'}>{badgeLabel(court.badges[0])}</Badge>
            </div>
          )}
        </div>
      </Link>
      <button
        onClick={(e) => {
          e.preventDefault()
          onToggleFavorite(court.id)
        }}
        aria-label="Favoritar"
        className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 shadow-soft backdrop-blur transition hover:scale-110 dark:bg-ink-900/80"
      >
        <Heart
          size={16}
          className={isFavorite ? 'fill-red-500 text-red-500 animate-heart-pop' : 'text-gray-600 dark:text-gray-300'}
        />
      </button>

      <Link to={`/quadra/${court.slug}`} className="mt-3 block space-y-1">
        <div className="flex items-start justify-between gap-2">
          <h3 className="line-clamp-1 text-sm font-bold text-ink-900 dark:text-white">{court.name}</h3>
          <Rating value={court.rating} reviewCount={court.reviewCount} size={13} />
        </div>
        <p className="flex items-center gap-1 text-xs text-gray-500">
          <MapPin size={12} /> {court.address} · {court.distanceKm} km
        </p>
        <p className="text-xs text-gray-500">{sportName(court.sport)}</p>
        <div className="flex items-center justify-between pt-1">
          <PriceDisplay value={court.pricePerHour} size="md" />
        </div>
      </Link>
    </motion.div>
  )
}
