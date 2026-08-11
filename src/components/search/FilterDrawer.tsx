import { AnimatePresence, motion } from 'framer-motion'
import { X } from 'lucide-react'
import { FilterControls } from './FilterControls'
import { defaultFilters, type Filters } from './filterOptions'
import { Button } from '@/components/ui/Button'

export function FilterDrawer({
  open,
  onClose,
  filters,
  setFilters,
  resultCount,
}: {
  open: boolean
  onClose: () => void
  filters: Filters
  setFilters: (f: Filters) => void
  resultCount: number
}) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div className="fixed inset-0 z-[90] lg:hidden" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <div className="absolute inset-0 bg-black/40" onClick={onClose} />
          <motion.div
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 300 }}
            className="absolute bottom-0 left-0 right-0 max-h-[85vh] overflow-y-auto rounded-t-3xl bg-white p-5 pb-28 dark:bg-ink-950"
          >
            <div className="mb-4 flex items-center justify-between">
              <h3 className="text-lg font-bold text-ink-900 dark:text-white">Filtros</h3>
              <button onClick={onClose} className="rounded-full p-1.5 hover:bg-gray-100 dark:hover:bg-gray-800">
                <X size={20} />
              </button>
            </div>
            <FilterControls filters={filters} setFilters={setFilters} />
            <div className="fixed bottom-0 left-0 right-0 flex gap-3 border-t border-gray-100 bg-white p-4 dark:border-gray-800 dark:bg-ink-950">
              <Button variant="outline" onClick={() => setFilters(defaultFilters)}>
                Limpar
              </Button>
              <Button fullWidth onClick={onClose}>
                Ver {resultCount} quadras
              </Button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
