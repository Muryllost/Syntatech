export function DatePicker({
  dates,
  selected,
  onSelect,
}: {
  dates: string[]
  selected: string | null
  onSelect: (date: string) => void
}) {
  const today = new Date().toISOString().slice(0, 10)

  return (
    <div className="flex gap-2 overflow-x-auto pb-1">
      {dates.map((iso) => {
        const d = new Date(iso + 'T00:00:00')
        const isToday = iso === today
        const isSelected = iso === selected
        return (
          <button
            key={iso}
            onClick={() => onSelect(iso)}
            className={`flex min-w-[64px] flex-col items-center rounded-xl border px-3 py-2.5 transition ${
              isSelected
                ? 'border-brand-600 bg-brand-600 text-white'
                : 'border-gray-200 bg-white text-gray-700 hover:border-brand-300 dark:border-gray-700 dark:bg-ink-900 dark:text-gray-200'
            }`}
          >
            <span className="text-[10px] font-medium uppercase opacity-80">
              {d.toLocaleDateString('pt-BR', { weekday: 'short' })}
            </span>
            <span className="text-lg font-bold">{d.getDate()}</span>
            {isToday && <span className="text-[9px] font-semibold opacity-80">Hoje</span>}
          </button>
        )
      })}
    </div>
  )
}
