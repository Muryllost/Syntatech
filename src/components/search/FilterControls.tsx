import { sports } from '@/data/sports'
import { AMENITY_OPTIONS, type Filters } from './filterOptions'
import { formatPrice } from '@/utils/format'
import { Star } from 'lucide-react'

export function FilterControls({ filters, setFilters }: { filters: Filters; setFilters: (f: Filters) => void }) {
  function toggleAmenity(key: string) {
    setFilters({
      ...filters,
      amenities: filters.amenities.includes(key) ? filters.amenities.filter((a) => a !== key) : [...filters.amenities, key],
    })
  }

  return (
    <div className="space-y-6">
      <div>
        <h4 className="mb-3 text-sm font-bold text-ink-900 dark:text-white">Esporte</h4>
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setFilters({ ...filters, sport: '' })}
            className={`rounded-full border px-3 py-1.5 text-xs font-semibold transition ${
              filters.sport === '' ? 'border-brand-600 bg-brand-600 text-white' : 'border-gray-200 text-gray-600 dark:border-gray-700 dark:text-gray-300'
            }`}
          >
            Todos
          </button>
          {sports.map((s) => (
            <button
              key={s.slug}
              onClick={() => setFilters({ ...filters, sport: s.slug })}
              className={`rounded-full border px-3 py-1.5 text-xs font-semibold transition ${
                filters.sport === s.slug
                  ? 'border-brand-600 bg-brand-600 text-white'
                  : 'border-gray-200 text-gray-600 dark:border-gray-700 dark:text-gray-300'
              }`}
            >
              {s.name}
            </button>
          ))}
        </div>
      </div>

      <div>
        <h4 className="mb-3 text-sm font-bold text-ink-900 dark:text-white">Preço por hora</h4>
        <input
          type="range"
          min={0}
          max={200}
          step={10}
          value={filters.maxPrice}
          onChange={(e) => setFilters({ ...filters, maxPrice: Number(e.target.value) })}
          className="w-full accent-brand-600"
        />
        <div className="mt-1 flex justify-between text-xs text-gray-500">
          <span>{formatPrice(0)}</span>
          <span>até {formatPrice(filters.maxPrice)}</span>
        </div>
      </div>

      <div>
        <h4 className="mb-3 text-sm font-bold text-ink-900 dark:text-white">Avaliação mínima</h4>
        <div className="flex gap-2">
          {[0, 3, 4, 4.5].map((r) => (
            <button
              key={r}
              onClick={() => setFilters({ ...filters, minRating: r })}
              className={`flex items-center gap-1 rounded-full border px-3 py-1.5 text-xs font-semibold transition ${
                filters.minRating === r
                  ? 'border-brand-600 bg-brand-600 text-white'
                  : 'border-gray-200 text-gray-600 dark:border-gray-700 dark:text-gray-300'
              }`}
            >
              {r === 0 ? 'Todas' : <><Star size={11} className="fill-current" /> {r}+</>}
            </button>
          ))}
        </div>
      </div>

      <div>
        <h4 className="mb-3 text-sm font-bold text-ink-900 dark:text-white">Tipo de quadra</h4>
        <div className="flex gap-2">
          {[
            { key: '', label: 'Todas' },
            { key: 'outdoor', label: 'Aberta' },
            { key: 'indoor', label: 'Coberta' },
          ].map((opt) => (
            <button
              key={opt.key}
              onClick={() => setFilters({ ...filters, courtType: opt.key })}
              className={`rounded-full border px-3 py-1.5 text-xs font-semibold transition ${
                filters.courtType === opt.key
                  ? 'border-brand-600 bg-brand-600 text-white'
                  : 'border-gray-200 text-gray-600 dark:border-gray-700 dark:text-gray-300'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      <div>
        <h4 className="mb-3 text-sm font-bold text-ink-900 dark:text-white">Comodidades</h4>
        <div className="space-y-2.5">
          {AMENITY_OPTIONS.map((a) => (
            <label key={a.key} className="flex cursor-pointer items-center gap-2.5 text-sm text-gray-700 dark:text-gray-300">
              <input
                type="checkbox"
                checked={filters.amenities.includes(a.key)}
                onChange={() => toggleAmenity(a.key)}
                className="h-4 w-4 rounded accent-brand-600"
              />
              {a.label}
            </label>
          ))}
        </div>
      </div>
    </div>
  )
}
