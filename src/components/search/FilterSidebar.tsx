import { FilterControls } from './FilterControls'
import { defaultFilters, type Filters } from './filterOptions'

export function FilterSidebar({ filters, setFilters }: { filters: Filters; setFilters: (f: Filters) => void }) {
  return (
    <aside className="hidden w-72 shrink-0 lg:block">
      <div className="sticky top-24 max-h-[calc(100vh-7rem)] overflow-y-auto rounded-2xl border border-gray-100 p-5 dark:border-gray-800">
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-base font-bold text-ink-900 dark:text-white">Filtros</h3>
          <button onClick={() => setFilters(defaultFilters)} className="text-xs font-semibold text-brand-600 hover:underline">
            Limpar
          </button>
        </div>
        <FilterControls filters={filters} setFilters={setFilters} />
      </div>
    </aside>
  )
}
