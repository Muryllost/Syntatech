import { Link } from 'react-router-dom'
import { CalendarDays, Heart, Settings, LogOut, ChevronRight, Bell, Lock, Moon, Sun } from 'lucide-react'
import { mockUser } from '@/data/bookings'
import { useBookings } from '@/hooks/useBookings'
import { useFavorites } from '@/hooks/useFavorites'
import { useTheme } from '@/hooks/ThemeProvider'

const menuItems = [
  { icon: CalendarDays, label: 'Minhas reservas', to: '/reservas' },
  { icon: Heart, label: 'Favoritos', to: '/favoritos' },
  { icon: Bell, label: 'Notificações', to: '#' },
  { icon: Lock, label: 'Privacidade e segurança', to: '#' },
  { icon: Settings, label: 'Configurações', to: '#' },
]

export default function Profile() {
  const { bookings } = useBookings()
  const { favorites } = useFavorites()
  const { theme, toggleTheme } = useTheme()

  return (
    <div className="mx-auto max-w-2xl px-4 py-8 sm:px-6">
      <div className="flex items-center gap-4">
        <img src={mockUser.avatar} alt={mockUser.name} className="h-20 w-20 rounded-full object-cover" />
        <div>
          <h1 className="text-xl font-extrabold text-ink-900 dark:text-white">{mockUser.name}</h1>
          <p className="text-sm text-gray-500">{mockUser.email}</p>
          <p className="text-sm text-gray-500">{mockUser.phone}</p>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-2 gap-4">
        <div className="rounded-2xl border border-gray-100 p-4 text-center dark:border-gray-800">
          <div className="text-2xl font-extrabold text-ink-900 dark:text-white">{bookings.length}</div>
          <div className="text-xs text-gray-500">Reservas</div>
        </div>
        <div className="rounded-2xl border border-gray-100 p-4 text-center dark:border-gray-800">
          <div className="text-2xl font-extrabold text-ink-900 dark:text-white">{favorites.length}</div>
          <div className="text-xs text-gray-500">Favoritos</div>
        </div>
      </div>

      <div className="mt-8">
        <h2 className="mb-3 text-sm font-bold uppercase text-gray-400">Preferências</h2>
        <div className="rounded-2xl border border-gray-100 dark:border-gray-800">
          <button
            onClick={toggleTheme}
            className="flex w-full items-center gap-3 border-b border-gray-100 px-4 py-3.5 text-left text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-800 dark:text-gray-200 dark:hover:bg-gray-800"
          >
            {theme === 'dark' ? <Sun size={18} className="text-gray-400" /> : <Moon size={18} className="text-gray-400" />}
            Modo escuro
            <span className="ml-auto text-xs font-semibold text-gray-400">{theme === 'dark' ? 'Ativado' : 'Desativado'}</span>
          </button>
          {menuItems.map((item, i) => (
            <Link
              key={item.label}
              to={item.to}
              className={`flex items-center gap-3 px-4 py-3.5 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:text-gray-200 dark:hover:bg-gray-800 ${
                i !== menuItems.length - 1 ? 'border-b border-gray-100 dark:border-gray-800' : ''
              }`}
            >
              <item.icon size={18} className="text-gray-400" />
              {item.label}
              <ChevronRight size={16} className="ml-auto text-gray-300" />
            </Link>
          ))}
        </div>
      </div>

      <button className="mt-8 flex items-center gap-2 text-sm font-semibold text-red-500">
        <LogOut size={16} /> Sair da conta
      </button>
    </div>
  )
}
