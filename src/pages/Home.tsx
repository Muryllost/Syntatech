import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, ShieldCheck, Zap, Users } from 'lucide-react'
import { SearchBar } from '@/components/search/SearchBar'
import { SportCard } from '@/components/court/SportCard'
import { CourtCard } from '@/components/court/CourtCard'
import { sports } from '@/data/sports'
import { getFeaturedCourts } from '@/data/courts'
import { useFavorites } from '@/hooks/useFavorites'
import { Button } from '@/components/ui/Button'

export default function Home() {
  const { isFavorite, toggleFavorite } = useFavorites()
  const featured = getFeaturedCourts()

  return (
    <div>
      {/* HERO */}
      <section className="relative bg-gradient-to-b from-ink-950 via-ink-900 to-ink-950 px-4 pb-28 pt-16 sm:px-6 sm:pt-24 lg:px-8">
        <div className="absolute inset-0 overflow-hidden">
          <div
            className="absolute inset-0 opacity-20"
            style={{
              backgroundImage:
                "url('https://images.unsplash.com/photo-1552667466-07770ae110d0?w=1600&q=60')",
              backgroundSize: 'cover',
              backgroundPosition: 'center',
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink-950 via-ink-950/80 to-ink-950/40" />
        </div>
        <div className="relative mx-auto max-w-5xl text-center">
          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl md:text-6xl"
          >
            Seu próximo jogo <span className="text-brand-400">começa aqui.</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mx-auto mt-4 max-w-xl text-base text-gray-300 sm:text-lg"
          >
            Encontre e reserve quadras esportivas incríveis perto de você.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-8"
          >
            <SearchBar />
          </motion.div>
        </div>
      </section>

      {/* ESPORTES */}
      <section id="esportes" className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="mb-6 flex items-end justify-between">
          <div>
            <h2 className="text-2xl font-extrabold text-ink-900 dark:text-white">Escolha seu esporte</h2>
            <p className="mt-1 text-sm text-gray-500">Nove modalidades, uma cidade cheia de opções.</p>
          </div>
        </div>
        <div className="flex gap-3 overflow-x-auto pb-2">
          {sports.map((s) => (
            <SportCard key={s.slug} sport={s} />
          ))}
        </div>
      </section>

      {/* QUADRAS EM DESTAQUE */}
      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-6 flex items-end justify-between">
          <div>
            <h2 className="text-2xl font-extrabold text-ink-900 dark:text-white">Quadras em destaque</h2>
            <p className="mt-1 text-sm text-gray-500">As mais bem avaliadas em Bebedouro, SP.</p>
          </div>
          <Link to="/buscar" className="hidden items-center gap-1 text-sm font-semibold text-brand-600 hover:underline sm:flex">
            Ver todas <ArrowRight size={15} />
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {featured.map((court) => (
            <CourtCard key={court.id} court={court} isFavorite={isFavorite(court.id)} onToggleFavorite={toggleFavorite} />
          ))}
        </div>
        <Link to="/buscar" className="mt-6 flex items-center justify-center gap-1 text-sm font-semibold text-brand-600 hover:underline sm:hidden">
          Ver todas as quadras <ArrowRight size={15} />
        </Link>
      </section>

      {/* CONFIANÇA */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-6 sm:grid-cols-3">
          <div className="rounded-2xl bg-surface-subtle p-6 dark:bg-ink-900">
            <Zap className="text-brand-600" size={24} />
            <h3 className="mt-3 text-base font-bold text-ink-900 dark:text-white">Reserva em segundos</h3>
            <p className="mt-1 text-sm text-gray-500">Encontre, escolha o horário e confirme sem complicação.</p>
          </div>
          <div className="rounded-2xl bg-surface-subtle p-6 dark:bg-ink-900">
            <ShieldCheck className="text-brand-600" size={24} />
            <h3 className="mt-3 text-base font-bold text-ink-900 dark:text-white">Quadras verificadas</h3>
            <p className="mt-1 text-sm text-gray-500">Avaliações reais de quem já jogou por lá.</p>
          </div>
          <div className="rounded-2xl bg-surface-subtle p-6 dark:bg-ink-900">
            <Users className="text-brand-600" size={24} />
            <h3 className="mt-3 text-base font-bold text-ink-900 dark:text-white">Feito para o esporte amador</h3>
            <p className="mt-1 text-sm text-gray-500">Do futebol de fim de tarde ao torneio de padel do fim de semana.</p>
          </div>
        </div>
      </section>

      {/* CTA PROPRIETÁRIOS */}
      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-between gap-6 rounded-3xl bg-ink-900 px-6 py-10 text-center sm:flex-row sm:text-left sm:px-12">
          <div>
            <h3 className="text-xl font-extrabold text-white sm:text-2xl">Tem uma quadra esportiva?</h3>
            <p className="mt-1 max-w-md text-sm text-gray-300">Transforme sua quadra em um negócio digital e receba reservas online.</p>
          </div>
          <Link to="/anunciar">
            <Button size="lg">Anunciar minha quadra</Button>
          </Link>
        </div>
      </section>
    </div>
  )
}
