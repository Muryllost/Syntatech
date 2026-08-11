import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { SlidersHorizontal, Map as MapIcon, List, Search as SearchIcon } from 'lucide-react'
import { courts as allCourts } from '@/data/courts'
import { CourtCard } from '@/components/court/CourtCard'
import { CourtCardSkeleton } from '@/components/ui/Skeleton'
import { EmptyState } from '@/components/ui/EmptyState'
import { FilterSidebar } from '@/components/search/FilterSidebar'
import { FilterDrawer } from '@/components/search/FilterDrawer'
import { MapMock } from '@/components/search/MapMock'
import { SORT_OPTIONS, defaultFilters, type Filters } from '@/components/search/filterOptions'
import { useFavorites } from '@/hooks/useFavorites'
import { SearchBar } from '@/components/search/SearchBar'

export default function Search() {
  const [params] = useSearchParams()
  const { isFavorite, toggleFavorite } = useFavorites()
  const [filters, setFilters] = useState<Filters>({ ...defaultFilters, sport: params.get('esporte') ?? '' })
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [mobileView, setMobileView] = useState<'list' | 'map'>('list')
  const [hoveredId, setHoveredId] = useState<string | null>(null)
  const [selectedPinId, setSelectedPinId] = useState<string | null>(null)

  const results = useMemo(() => {
    let list = allCourts.filter((c) => {
      if (filters.sport && !c.sports.includes(filters.sport as never)) return false
      if (c.pricePerHour > filters.maxPrice) return false
      if (c.rating < filters.minRating) return false
      if (filters.courtType && c.courtType !== filters.courtType) return false
      if (filters.amenities.length && !filters.amenities.every((a) => c.amenities.includes(a as never))) return false
      return true
    })

    switch (filters.sortBy) {
      case 'proximos':
        list = [...list].sort((a, b) => a.distanceKm - b.distanceKm)
        break
      case 'avaliados':
        list = [...list].sort((a, b) => b.rating - a.rating)
        break
      case 'menor-preco':
        list = [...list].sort((a, b) => a.pricePerHour - b.pricePerHour)
        break
      case 'maior-preco':
        list = [...list].sort((a, b) => b.pricePerHour - a.pricePerHour)
        break
      default:
        list = [...list].sort((a, b) => Number(b.featured) - Number(a.featured))
    }
    return list
  }, [filters])

  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
      <div className="mb-6 hidden lg:block">
        <SearchBar compact />
      </div>

      <div className="mb-4 flex items-center justify-between">
        <div>
          <h1 className="text-xl font-extrabold text-ink-900 dark:text-white">Quadras em Bebedouro, SP</h1>
          <p className="text-sm text-gray-500">{results.length} quadras encontradas</p>
        </div>
        <div className="flex items-center gap-2">
          <select
            value={filters.sortBy}
            onChange={(e) => setFilters({ ...filters, sortBy: e.target.value })}
            className="rounded-xl border border-gray-200 bg-white px-3 py-2 text-sm font-medium text-gray-700 outline-none dark:border-gray-700 dark:bg-ink-900 dark:text-gray-200"
          >
            {SORT_OPTIONS.map((o) => (
              <option key={o.key} value={o.key}>
                {o.label}
              </option>
            ))}
          </select>
          <button
            onClick={() => setDrawerOpen(true)}
            className="flex items-center gap-1.5 rounded-xl border border-gray-200 px-3 py-2 text-sm font-semibold text-gray-700 lg:hidden dark:border-gray-700 dark:text-gray-200"
          >
            <SlidersHorizontal size={15} /> Filtros
          </button>
        </div>
      </div>

      <div className="flex gap-6">
        <FilterSidebar filters={filters} setFilters={setFilters} />

        <div className="min-w-0 flex-1">
          <div className="flex gap-6">
            <div className={`min-w-0 flex-1 ${mobileView === 'map' ? 'hidden lg:block' : ''}`}>
              {results.length === 0 ? (
                <EmptyState
                  icon={SearchIcon}
                  title="Nenhuma quadra encontrada"
                  description="Tente ajustar os filtros ou escolher outro esporte."
                  action={
                    <button onClick={() => setFilters(defaultFilters)} className="text-sm font-semibold text-brand-600 hover:underline">
                      Limpar filtros
                    </button>
                  }
                />
              ) : (
                <div className="grid grid-cols-2 gap-4 sm:grid-cols-2 xl:grid-cols-3">
                  {results.map((court) => (
                    <CourtCard
                      key={court.id}
                      court={court}
                      isFavorite={isFavorite(court.id)}
                      onToggleFavorite={toggleFavorite}
                      onHover={setHoveredId}
                      highlighted={hoveredId === court.id}
                    />
                  ))}
                </div>
              )}
            </div>

            <div className={`hidden w-[380px] shrink-0 xl:block ${mobileView === 'map' ? '!block w-full lg:!hidden' : ''}`}>
              <div className="sticky top-24 h-[calc(100vh-7rem)]">
                <MapMock courts={results} hoveredId={hoveredId} onHover={setHoveredId} selectedId={selectedPinId} onSelect={setSelectedPinId} />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile map/list toggle */}
      <button
        onClick={() => setMobileView((v) => (v === 'list' ? 'map' : 'list'))}
        className="fixed bottom-20 left-1/2 z-30 flex -translate-x-1/2 items-center gap-2 rounded-full bg-ink-900 px-5 py-3 text-sm font-semibold text-white shadow-lifted lg:hidden"
      >
        {mobileView === 'list' ? (
          <>
            <MapIcon size={16} /> Ver mapa
          </>
        ) : (
          <>
            <List size={16} /> Ver lista
          </>
        )}
      </button>

      <FilterDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} filters={filters} setFilters={setFilters} resultCount={results.length} />
    </div>
  )
}
