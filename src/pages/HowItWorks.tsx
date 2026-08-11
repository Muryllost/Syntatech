import { Link } from 'react-router-dom'
import { Search, CalendarCheck, Trophy, MapPin } from 'lucide-react'
import { SportCard } from '@/components/court/SportCard'
import { sports } from '@/data/sports'
import { Button } from '@/components/ui/Button'

const steps = [
  { icon: Search, title: 'Encontre', description: 'Busque quadras por esporte, data e localização em segundos.' },
  { icon: CalendarCheck, title: 'Reserve', description: 'Escolha o horário ideal e confirme sua reserva online.' },
  { icon: Trophy, title: 'Jogue', description: 'Chegue na hora marcada e aproveite seu jogo.' },
]

export default function HowItWorks() {
  return (
    <div>
      <section className="px-4 py-16 text-center sm:px-6">
        <h1 className="text-3xl font-extrabold text-ink-900 dark:text-white sm:text-4xl">Encontre. Reserve. Jogue.</h1>
        <p className="mx-auto mt-3 max-w-lg text-gray-500">A forma mais simples de marcar seu próximo jogo em Bebedouro, SP.</p>
      </section>

      <section className="mx-auto max-w-5xl px-4 pb-16 sm:px-6">
        <div className="grid gap-6 sm:grid-cols-3">
          {steps.map((s, i) => (
            <div key={s.title} className="relative rounded-2xl border border-gray-100 p-6 text-center dark:border-gray-800">
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-brand-50 text-brand-600 dark:bg-brand-950 dark:text-brand-300">
                <s.icon size={26} />
              </div>
              <div className="mb-1 text-xs font-bold uppercase text-brand-600">Passo {i + 1}</div>
              <h3 className="text-lg font-bold text-ink-900 dark:text-white">{s.title}</h3>
              <p className="mt-1.5 text-sm text-gray-500">{s.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="esportes" className="mx-auto max-w-6xl px-4 pb-16 sm:px-6">
        <h2 className="mb-6 text-center text-2xl font-extrabold text-ink-900 dark:text-white">Esportes disponíveis</h2>
        <div className="flex flex-wrap justify-center gap-3">
          {sports.map((s) => (
            <SportCard key={s.slug} sport={s} />
          ))}
        </div>
      </section>

      <section className="bg-surface-subtle px-4 py-16 dark:bg-ink-900 sm:px-6">
        <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
          <MapPin className="mb-3 text-brand-600" size={28} />
          <h2 className="text-2xl font-extrabold text-ink-900 dark:text-white">Começando por Bebedouro, SP</h2>
          <p className="mt-2 max-w-md text-sm text-gray-500">
            A Syntatech nasceu em Bebedouro e vai expandir para toda a região, São Paulo e o Brasil.
          </p>
          <Link to="/buscar" className="mt-6">
            <Button size="lg">Encontrar quadras agora</Button>
          </Link>
        </div>
      </section>
    </div>
  )
}
