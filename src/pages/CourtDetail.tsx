import { useParams, Link, Navigate } from 'react-router-dom'
import { MapPin, Phone, Globe, ShieldCheck, Clock } from 'lucide-react'
import { getCourtBySlug } from '@/data/courts'
import { getReviewsForCourt } from '@/data/reviews'
import { Gallery } from '@/components/court/Gallery'
import { Rating } from '@/components/ui/Rating'
import { ReviewCard } from '@/components/court/ReviewCard'
import { BookingCard } from '@/components/booking/BookingCard'
import { Badge } from '@/components/ui/Badge'
import { amenityLabel, badgeLabel } from '@/utils/format'
import { getSportName } from '@/data/sports'
import { MapMock } from '@/components/search/MapMock'
import { useState } from 'react'
import { Heart } from 'lucide-react'
import { useFavorites } from '@/hooks/useFavorites'
import { Button } from '@/components/ui/Button'

export default function CourtDetail() {
  const { slug } = useParams()
  const court = slug ? getCourtBySlug(slug) : undefined
  const { isFavorite, toggleFavorite } = useFavorites()
  const [selectedPin, setSelectedPin] = useState<string | null>(court?.id ?? null)

  if (!court) return <Navigate to="/buscar" replace />

  const reviews = getReviewsForCourt(court.id)

  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
      <nav className="mb-4 text-xs text-gray-400">
        <Link to="/">Início</Link> / <Link to="/buscar">Buscar</Link> / <span className="text-gray-600 dark:text-gray-300">{court.name}</span>
      </nav>

      <div className="mb-4 flex items-start justify-between gap-4">
        <div>
          <div className="mb-1 flex flex-wrap items-center gap-2">
            {court.badges.map((b) => (
              <Badge key={b} tone="brand">
                {badgeLabel(b)}
              </Badge>
            ))}
          </div>
          <h1 className="text-2xl font-extrabold text-ink-900 dark:text-white sm:text-3xl">{court.name}</h1>
          <div className="mt-1 flex flex-wrap items-center gap-3 text-sm text-gray-500">
            <Rating value={court.rating} reviewCount={court.reviewCount} />
            <span className="flex items-center gap-1">
              <MapPin size={14} /> {court.address}
            </span>
            <span className="flex items-center gap-1">
              <Clock size={14} /> {court.openingHours}
            </span>
          </div>
        </div>
        <button
          onClick={() => toggleFavorite(court.id)}
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-gray-200 hover:bg-gray-50 dark:border-gray-700 dark:hover:bg-gray-800"
          aria-label="Favoritar"
        >
          <Heart size={18} className={isFavorite(court.id) ? 'fill-red-500 text-red-500 animate-heart-pop' : 'text-gray-500'} />
        </button>
      </div>

      <Gallery images={court.images} name={court.name} />

      <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-3">
        <div className="space-y-10 lg:col-span-2">
          <section>
            <h2 className="text-lg font-bold text-ink-900 dark:text-white">Sobre a quadra</h2>
            <p className="mt-2 text-sm leading-relaxed text-gray-600 dark:text-gray-300">{court.longDescription}</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {court.sports.map((s) => (
                <Badge key={s} tone="neutral">
                  {getSportName(s)}
                </Badge>
              ))}
            </div>
          </section>

          <section>
            <h2 className="text-lg font-bold text-ink-900 dark:text-white">Comodidades</h2>
            <div className="mt-3 grid grid-cols-2 gap-y-2.5 sm:grid-cols-3">
              {court.amenities.map((a) => (
                <div key={a} className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-300">
                  <ShieldCheck size={15} className="text-brand-600" /> {amenityLabel(a)}
                </div>
              ))}
            </div>
          </section>

          <section>
            <h2 className="text-lg font-bold text-ink-900 dark:text-white">Regras da quadra</h2>
            <ul className="mt-3 space-y-1.5 text-sm text-gray-600 dark:text-gray-300">
              {court.rules.map((r, i) => (
                <li key={i} className="flex gap-2">
                  <span className="text-brand-600">•</span> {r}
                </li>
              ))}
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-bold text-ink-900 dark:text-white">Localização</h2>
            <p className="mt-1 mb-3 text-sm text-gray-500">{court.address} — {court.city}, {court.state}</p>
            <div className="h-64">
              <MapMock courts={[court]} hoveredId={null} onHover={() => {}} selectedId={selectedPin} onSelect={setSelectedPin} />
            </div>
          </section>

          <section>
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-ink-900 dark:text-white">Avaliações</h2>
              <Rating value={court.rating} reviewCount={court.reviewCount} />
            </div>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {reviews.map((r) => (
                <ReviewCard key={r.id} review={r} />
              ))}
            </div>
          </section>

          {(court.phone || court.website) && (
            <section>
              <h2 className="text-lg font-bold text-ink-900 dark:text-white">Contato</h2>
              <div className="mt-3 flex flex-col gap-2 text-sm text-gray-600 dark:text-gray-300">
                {court.phone && (
                  <span className="flex items-center gap-2">
                    <Phone size={15} className="text-brand-600" /> {court.phone}
                  </span>
                )}
                {court.website && (
                  <a href={court.website} target="_blank" rel="noreferrer" className="flex items-center gap-2 hover:underline">
                    <Globe size={15} className="text-brand-600" /> {court.website}
                  </a>
                )}
              </div>
            </section>
          )}
        </div>

        <div className="hidden lg:block">
          <div className="sticky top-24">
            <BookingCard court={court} />
          </div>
        </div>
      </div>

      {/* Mobile sticky booking CTA */}
      <div className="fixed bottom-16 left-0 right-0 z-30 flex items-center justify-between border-t border-gray-100 bg-white p-4 shadow-lifted lg:hidden dark:border-gray-800 dark:bg-ink-950">
        <div>
          <div className="text-lg font-bold text-ink-900 dark:text-white">
            {court.pricePerHour.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL', minimumFractionDigits: 0 })}
          </div>
          <div className="text-xs text-gray-500">por hora</div>
        </div>
        <Link to={`#reservar`}>
          <Button onClick={() => document.getElementById('mobile-booking')?.scrollIntoView({ behavior: 'smooth' })}>Reservar</Button>
        </Link>
      </div>
      <div id="mobile-booking" className="mt-8 lg:hidden">
        <BookingCard court={court} />
      </div>
    </div>
  )
}
