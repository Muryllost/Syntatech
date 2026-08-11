import { Link } from 'react-router-dom'
import { Heart } from 'lucide-react'
import { useFavorites } from '@/hooks/useFavorites'
import { courts } from '@/data/courts'
import { CourtCard } from '@/components/court/CourtCard'
import { EmptyState } from '@/components/ui/EmptyState'
import { Button } from '@/components/ui/Button'

export default function Favorites() {
  const { favorites, isFavorite, toggleFavorite } = useFavorites()
  const favoriteCourts = courts.filter((c) => favorites.includes(c.id))

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <h1 className="text-2xl font-extrabold text-ink-900 dark:text-white">Favoritos</h1>
      <p className="mt-1 text-sm text-gray-500">Quadras que você salvou para reservar depois.</p>

      <div className="mt-6">
        {favoriteCourts.length === 0 ? (
          <EmptyState
            icon={Heart}
            title="Você ainda não tem favoritos"
            description="Toque no coração de uma quadra para salvá-la aqui."
            action={
              <Link to="/buscar">
                <Button>Explorar quadras</Button>
              </Link>
            }
          />
        ) : (
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {favoriteCourts.map((court) => (
              <CourtCard key={court.id} court={court} isFavorite={isFavorite(court.id)} onToggleFavorite={toggleFavorite} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
