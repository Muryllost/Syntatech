import type { Court } from '@/types'
import { formatPrice } from '@/utils/format'
import { Link } from 'react-router-dom'

// Posições pseudo-fixas para os pins, derivadas do id, para simular um mapa sem API real.
function pinPosition(seedStr: string) {
  const seed = seedStr.charCodeAt(seedStr.length - 1) + seedStr.length * 13
  const left = 12 + ((seed * 37) % 76)
  const top = 14 + ((seed * 53) % 68)
  return { left: `${left}%`, top: `${top}%` }
}

export function MapMock({
  courts,
  hoveredId,
  onHover,
  selectedId,
  onSelect,
}: {
  courts: Court[]
  hoveredId: string | null
  onHover: (id: string | null) => void
  selectedId: string | null
  onSelect: (id: string | null) => void
}) {
  const selected = courts.find((c) => c.id === selectedId)

  return (
    <div className="relative h-full min-h-[420px] w-full overflow-hidden rounded-2xl bg-[#eef1ea] dark:bg-[#151d1a]">
      {/* Base do "mapa": quarteirões, parque, água e vias — puramente ilustrativo */}
      <svg className="absolute inset-0 h-full w-full" viewBox="0 0 400 400" preserveAspectRatio="none" aria-hidden>
        <rect width="400" height="400" fill="#eef1ea" className="dark:opacity-0" />

        <g className="opacity-90">
          {[
            [20, 20, 90, 70],
            [130, 20, 100, 70],
            [250, 15, 130, 80],
            [20, 110, 90, 90],
            [250, 120, 130, 60],
            [20, 220, 150, 70],
            [200, 210, 90, 80],
            [310, 210, 70, 90],
            [20, 310, 130, 70],
            [170, 310, 210, 70],
          ].map(([x, y, w, h], i) => (
            <rect key={i} x={x} y={y} width={w} height={h} rx="4" fill="#e2e7db" className="dark:fill-[#1c2622]" />
          ))}
        </g>

        <rect x="130" y="110" width="100" height="90" rx="10" fill="#cfe3c2" className="dark:fill-[#203a2c]" />
        <circle cx="155" cy="140" r="10" fill="#b7d6a3" className="dark:fill-[#2c4a37]" />
        <circle cx="195" cy="165" r="14" fill="#b7d6a3" className="dark:fill-[#2c4a37]" />
        <circle cx="175" cy="185" r="9" fill="#b7d6a3" className="dark:fill-[#2c4a37]" />

        <path
          d="M0 380 C60 360 120 400 180 385 C240 370 300 400 400 385 L400 400 L0 400 Z"
          fill="#bcd6e6"
          className="dark:fill-[#16283a]"
        />

        <rect x="0" y="98" width="400" height="10" fill="#ffffff" className="dark:fill-[#0f1512]" />
        <rect x="0" y="200" width="400" height="8" fill="#ffffff" className="dark:fill-[#0f1512]" />
        <rect x="0" y="292" width="400" height="9" fill="#ffffff" className="dark:fill-[#0f1512]" />
        <rect x="115" y="0" width="9" height="400" fill="#ffffff" className="dark:fill-[#0f1512]" />
        <rect x="243" y="0" width="8" height="400" fill="#ffffff" className="dark:fill-[#0f1512]" />
        <rect x="300" y="0" width="7" height="400" fill="#ffffff" className="dark:fill-[#0f1512]" />

        <rect x="60" y="0" width="3" height="400" fill="#f4f6f1" className="dark:fill-[#131a17]" />
        <rect x="190" y="0" width="3" height="400" fill="#f4f6f1" className="dark:fill-[#131a17]" />
        <rect x="0" y="150" width="400" height="3" fill="#f4f6f1" className="dark:fill-[#131a17]" />
        <rect x="0" y="255" width="400" height="3" fill="#f4f6f1" className="dark:fill-[#131a17]" />
      </svg>

      <span className="absolute left-3 top-[23%] text-[9px] font-medium uppercase tracking-wide text-gray-400">
        Av. Central
      </span>
      <span className="absolute left-[29%] top-2 origin-left -rotate-90 text-[9px] font-medium uppercase tracking-wide text-gray-400">
        R. das Flores
      </span>

      {courts.map((court) => {
        const pos = pinPosition(court.id)
        const isActive = hoveredId === court.id || selectedId === court.id
        return (
          <button
            key={court.id}
            style={pos}
            className={`absolute -translate-x-1/2 -translate-y-1/2 rounded-full border-2 px-2.5 py-1 text-xs font-bold shadow-lifted transition-all ${
              isActive
                ? 'z-10 scale-110 border-brand-700 bg-brand-600 text-white'
                : 'border-white bg-ink-900 text-white dark:border-ink-700'
            }`}
            onMouseEnter={() => onHover(court.id)}
            onMouseLeave={() => onHover(null)}
            onClick={() => onSelect(selectedId === court.id ? null : court.id)}
          >
            {formatPrice(court.pricePerHour).replace(',00', '')}
          </button>
        )
      })}

      {selected && (
        <div className="absolute bottom-4 left-4 right-4 rounded-xl bg-white p-3 shadow-lifted dark:bg-ink-900 sm:w-72">
          <Link to={`/quadra/${selected.slug}`} className="flex gap-3">
            <img src={selected.images[0]} className="h-16 w-16 rounded-lg object-cover" alt={selected.name} />
            <div className="min-w-0">
              <div className="truncate text-sm font-bold text-ink-900 dark:text-white">{selected.name}</div>
              <div className="text-xs text-gray-500">{selected.address}</div>
              <div className="mt-1 text-sm font-bold text-brand-700 dark:text-brand-400">{formatPrice(selected.pricePerHour)}/hora</div>
            </div>
          </Link>
        </div>
      )}
    </div>
  )
}
