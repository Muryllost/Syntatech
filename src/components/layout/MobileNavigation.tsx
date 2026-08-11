import { NavLink } from 'react-router-dom'
import { Home, Search, CalendarDays, Heart, User } from 'lucide-react'

const items = [
  { to: '/', label: 'Início', icon: Home, end: true },
  { to: '/buscar', label: 'Buscar', icon: Search },
  { to: '/reservas', label: 'Reservas', icon: CalendarDays },
  { to: '/favoritos', label: 'Favoritos', icon: Heart },
  { to: '/perfil', label: 'Perfil', icon: User },
]

export function MobileNavigation() {
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 border-t border-gray-100 bg-white/95 backdrop-blur-md pb-[env(safe-area-inset-bottom)] md:hidden dark:border-gray-800 dark:bg-ink-950/95">
      <div className="flex items-center justify-around">
        {items.map(({ to, label, icon: Icon, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            className={({ isActive }) =>
              `flex flex-1 flex-col items-center gap-1 py-2.5 text-[11px] font-medium transition-colors ${
                isActive ? 'text-brand-600' : 'text-gray-400'
              }`
            }
          >
            {({ isActive }) => (
              <>
                <Icon size={22} strokeWidth={isActive ? 2.4 : 2} />
                {label}
              </>
            )}
          </NavLink>
        ))}
      </div>
    </nav>
  )
}
