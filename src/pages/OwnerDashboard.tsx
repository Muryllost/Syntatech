import { DollarSign, CalendarDays, Percent, Star } from 'lucide-react'
import { courts } from '@/data/courts'
import { formatPrice } from '@/utils/format'
import { Rating } from '@/components/ui/Rating'
import { Badge } from '@/components/ui/Badge'

const revenueByDay = [
  { day: 'Seg', value: 420 },
  { day: 'Ter', value: 610 },
  { day: 'Qua', value: 380 },
  { day: 'Qui', value: 720 },
  { day: 'Sex', value: 980 },
  { day: 'Sáb', value: 1340 },
  { day: 'Dom', value: 1100 },
]

const upcomingBookings = [
  { name: 'Rafael Souza', court: 'Arena Sports', time: 'Hoje, 19:00', value: 128 },
  { name: 'Marina Costa', court: 'Arena Sports', time: 'Hoje, 21:00', value: 128 },
  { name: 'Lucas Almeida', court: 'Arena Sports', time: 'Amanhã, 20:00', value: 128 },
]

const myCourts = courts.slice(0, 3)
const maxRevenue = Math.max(...revenueByDay.map((d) => d.value))

export default function OwnerDashboard() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-extrabold text-ink-900 dark:text-white">Dashboard</h1>
          <p className="text-sm text-gray-500">Painel do proprietário — visão geral do mês</p>
        </div>
        <Badge tone="brand">Dados de demonstração</Badge>
      </div>

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <StatCard icon={DollarSign} label="Receita do mês" value={formatPrice(18420)} trend="+12% vs mês anterior" />
        <StatCard icon={CalendarDays} label="Reservas" value="146" trend="+8 esta semana" />
        <StatCard icon={Percent} label="Taxa de ocupação" value="74%" trend="+5 p.p." />
        <StatCard icon={Star} label="Avaliação média" value="4.8" trend="95 avaliações" />
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        <div className="rounded-2xl border border-gray-100 p-5 lg:col-span-2 dark:border-gray-800">
          <h2 className="mb-5 text-base font-bold text-ink-900 dark:text-white">Receita por dia da semana</h2>
          <div className="flex h-48 items-end gap-3">
            {revenueByDay.map((d) => (
              <div key={d.day} className="flex flex-1 flex-col items-center gap-2">
                <div
                  className="w-full rounded-t-lg bg-brand-500 transition-all hover:bg-brand-600"
                  style={{ height: `${(d.value / maxRevenue) * 100}%` }}
                  title={formatPrice(d.value)}
                />
                <span className="text-xs font-medium text-gray-400">{d.day}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-gray-100 p-5 dark:border-gray-800">
          <h2 className="mb-4 text-base font-bold text-ink-900 dark:text-white">Próximas reservas</h2>
          <div className="space-y-4">
            {upcomingBookings.map((b, i) => (
              <div key={i} className="flex items-center justify-between text-sm">
                <div>
                  <p className="font-semibold text-ink-900 dark:text-white">{b.name}</p>
                  <p className="text-xs text-gray-500">{b.court} · {b.time}</p>
                </div>
                <span className="font-semibold text-ink-900 dark:text-white">{formatPrice(b.value)}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-6 rounded-2xl border border-gray-100 p-5 dark:border-gray-800">
        <h2 className="mb-4 text-base font-bold text-ink-900 dark:text-white">Minhas quadras</h2>
        <div className="space-y-3">
          {myCourts.map((c) => (
            <div key={c.id} className="flex items-center gap-4 border-b border-gray-50 pb-3 last:border-0 last:pb-0 dark:border-gray-800">
              <img src={c.images[0]} alt={c.name} className="h-14 w-14 rounded-xl object-cover" />
              <div className="min-w-0 flex-1">
                <p className="truncate font-semibold text-ink-900 dark:text-white">{c.name}</p>
                <Rating value={c.rating} reviewCount={c.reviewCount} />
              </div>
              <span className="text-sm font-semibold text-ink-900 dark:text-white">{formatPrice(c.pricePerHour)}/h</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

function StatCard({ icon: Icon, label, value, trend }: { icon: typeof DollarSign; label: string; value: string; trend: string }) {
  return (
    <div className="rounded-2xl border border-gray-100 p-4 dark:border-gray-800">
      <div className="mb-2 flex h-9 w-9 items-center justify-center rounded-lg bg-brand-50 text-brand-600 dark:bg-brand-950 dark:text-brand-300">
        <Icon size={18} />
      </div>
      <div className="text-xl font-extrabold text-ink-900 dark:text-white">{value}</div>
      <div className="text-xs text-gray-500">{label}</div>
      <div className="mt-1 text-[11px] font-medium text-brand-600">{trend}</div>
    </div>
  )
}
