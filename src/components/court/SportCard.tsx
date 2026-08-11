import { Link } from 'react-router-dom'
import type { Sport } from '@/types'

export function SportCard({ sport }: { sport: Sport }) {
  return (
    <Link
      to={`/buscar?esporte=${sport.slug}`}
      className="group relative flex h-32 w-40 shrink-0 flex-col justify-end overflow-hidden rounded-2xl shadow-soft transition-transform hover:-translate-y-1 sm:h-36 sm:w-48"
    >
      <img
        src={sport.image}
        alt={sport.name}
        loading="lazy"
        className="absolute inset-0 h-full w-full object-cover transition-transform duration-300 group-hover:scale-110"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
      <div className="relative p-3 text-white">
        <div className="text-sm font-bold">{sport.name}</div>
        <div className="text-xs text-white/80">{sport.courtCount} quadras</div>
      </div>
    </Link>
  )
}
