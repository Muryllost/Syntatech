import { Link } from 'react-router-dom'
import { CalendarCheck, TrendingUp, Users, LayoutDashboard } from 'lucide-react'
import { OwnerCard } from '@/components/owner/OwnerCard'
import { Button } from '@/components/ui/Button'

export default function OwnerLanding() {
  return (
    <div>
      <section className="bg-ink-950 px-4 py-20 text-center sm:px-6">
        <h1 className="mx-auto max-w-2xl text-3xl font-extrabold text-white sm:text-4xl">
          Transforme sua quadra em um negócio digital.
        </h1>
        <p className="mx-auto mt-4 max-w-lg text-gray-300">
          Junte-se à Syntatech e leve sua quadra esportiva para quem está procurando o próximo jogo em Bebedouro.
        </p>
        <Link to="/dashboard">
          <Button size="lg" className="mt-8">
            Cadastrar minha quadra
          </Button>
        </Link>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <h2 className="mb-8 text-center text-2xl font-extrabold text-ink-900 dark:text-white">Por que anunciar na Syntatech?</h2>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <OwnerCard icon={CalendarCheck} title="Receba reservas online" description="Chega de agenda no papel: gerencie tudo pelo painel." />
          <OwnerCard icon={TrendingUp} title="Aumente sua ocupação" description="Preencha os horários vagos com novos jogadores da região." />
          <OwnerCard icon={LayoutDashboard} title="Organize sua agenda" description="Veja reservas, cancelamentos e receita em um só lugar." />
          <OwnerCard icon={Users} title="Conquiste novos jogadores" description="Apareça para quem está buscando uma quadra como a sua." />
        </div>
      </section>

      <section className="bg-surface-subtle px-4 py-16 dark:bg-ink-900 sm:px-6">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-2xl font-extrabold text-ink-900 dark:text-white">Pronto para começar?</h2>
          <p className="mt-2 text-sm text-gray-500">Leva menos de 5 minutos para cadastrar sua primeira quadra.</p>
          <Link to="/dashboard">
            <Button size="lg" className="mt-6">
              Cadastrar minha quadra
            </Button>
          </Link>
        </div>
      </section>
    </div>
  )
}
