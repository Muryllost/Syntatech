import type { TimeSlot } from '@/types'

export function TimeSlotPicker({
  slots,
  selected,
  onSelect,
}: {
  slots: TimeSlot[]
  selected: string | null
  onSelect: (time: string) => void
}) {
  return (
    <div className="grid grid-cols-3 gap-2 sm:grid-cols-4">
      {slots.map((slot) => {
        const isSelected = slot.time === selected
        return (
          <button
            key={slot.time}
            disabled={!slot.available}
            onClick={() => onSelect(slot.time)}
            className={`rounded-xl border px-3 py-2.5 text-sm font-semibold transition ${
              !slot.available
                ? 'cursor-not-allowed border-gray-100 bg-gray-50 text-gray-300 line-through dark:border-gray-800 dark:bg-gray-900 dark:text-gray-700'
                : isSelected
                ? 'border-brand-600 bg-brand-600 text-white'
                : 'border-gray-200 bg-white text-gray-700 hover:border-brand-400 dark:border-gray-700 dark:bg-ink-900 dark:text-gray-200'
            }`}
          >
            {slot.time}
          </button>
        )
      })}
    </div>
  )
}
