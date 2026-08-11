import { useState, useRef, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { MapPin, Search, Calendar, Clock, ChevronDown } from 'lucide-react'
import { sports } from '@/data/sports'
import { capitalizeFirst } from '@/utils/format'
import { AnimatePresence, motion } from 'framer-motion'

const LOCATIONS = ['Bebedouro, SP', 'Centro, Bebedouro', 'Zona Norte, Bebedouro', 'Zona Sul, Bebedouro']
const TIMES = ['07:00', '08:00', '09:00', '18:00', '19:00', '20:00', '21:00', '22:00']

type OpenField = 'location' | 'sport' | 'date' | 'time' | null

export function SearchBar({ compact = false }: { compact?: boolean }) {
  const navigate = useNavigate()
  const [openField, setOpenField] = useState<OpenField>(null)
  const [location, setLocation] = useState('Bebedouro, SP')
  const [sport, setSport] = useState('')
  const [date, setDate] = useState('')
  const [time, setTime] = useState('')
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    function onClickOutside(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpenField(null)
    }
    document.addEventListener('mousedown', onClickOutside)
    return () => document.removeEventListener('mousedown', onClickOutside)
  }, [])

  function handleSearch() {
    const params = new URLSearchParams()
    if (sport) params.set('esporte', sport)
    if (date) params.set('data', date)
    if (time) params.set('horario', time)
    navigate(`/buscar?${params.toString()}`)
  }

  const next7Days = Array.from({ length: 7 }).map((_, i) => {
    const d = new Date()
    d.setDate(d.getDate() + i)
    return d
  })

  const fieldBase = 'flex-1 flex items-center gap-3 px-5 py-3.5 cursor-pointer relative text-left min-w-0'

  return (
    <div ref={ref} className={`relative mx-auto w-full ${compact ? 'max-w-3xl' : 'max-w-4xl'}`}>
      <div className="flex flex-col rounded-2xl border border-gray-200 bg-white shadow-lifted md:flex-row md:items-center md:rounded-full dark:border-gray-700 dark:bg-ink-900">
        <div
          className={`${fieldBase} rounded-t-2xl md:rounded-full md:border-r border-gray-100 dark:border-gray-800`}
          onClick={() => setOpenField(openField === 'location' ? null : 'location')}
        >
          <MapPin size={18} className="shrink-0 text-brand-600" />
          <div className="min-w-0">
            <div className="text-xs font-semibold text-gray-500">Localização</div>
            <div className="truncate text-sm font-medium text-ink-900 dark:text-white">{location}</div>
          </div>
          <AnimatePresence>
            {openField === 'location' && (
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 8 }}
                className="absolute left-0 top-full z-20 mt-2 max-h-72 w-72 overflow-y-auto rounded-xl border border-gray-100 bg-white p-2 shadow-lifted dark:border-gray-800 dark:bg-ink-900"
              >
                {LOCATIONS.map((loc) => (
                  <button
                    key={loc}
                    className="block w-full rounded-lg px-3 py-2 text-left text-sm text-gray-700 hover:bg-gray-50 dark:text-gray-200 dark:hover:bg-gray-800"
                    onClick={() => {
                      setLocation(loc)
                      setOpenField(null)
                    }}
                  >
                    {loc}
                  </button>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div
          className={`${fieldBase} md:border-r border-gray-100 dark:border-gray-800`}
          onClick={() => setOpenField(openField === 'sport' ? null : 'sport')}
        >
          <Search size={18} className="shrink-0 text-brand-600" />
          <div className="min-w-0">
            <div className="text-xs font-semibold text-gray-500">Esporte</div>
            <div className="truncate text-sm font-medium text-ink-900 dark:text-white">
              {sport ? sports.find((s) => s.slug === sport)?.name : 'Qual esporte?'}
            </div>
          </div>
          <AnimatePresence>
            {openField === 'sport' && (
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 8 }}
                className="absolute left-0 top-full z-20 mt-2 grid max-h-72 w-72 grid-cols-2 gap-1 overflow-y-auto rounded-xl border border-gray-100 bg-white p-2 shadow-lifted dark:border-gray-800 dark:bg-ink-900"
              >
                {sports.map((s) => (
                  <button
                    key={s.slug}
                    className={`rounded-lg px-3 py-2 text-left text-sm hover:bg-gray-50 dark:hover:bg-gray-800 ${
                      sport === s.slug ? 'bg-brand-50 text-brand-700 dark:bg-brand-950' : 'text-gray-700 dark:text-gray-200'
                    }`}
                    onClick={() => {
                      setSport(s.slug)
                      setOpenField(null)
                    }}
                  >
                    {s.name}
                  </button>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div
          className={`${fieldBase} md:border-r border-gray-100 dark:border-gray-800`}
          onClick={() => setOpenField(openField === 'date' ? null : 'date')}
        >
          <Calendar size={18} className="shrink-0 text-brand-600" />
          <div className="min-w-0">
            <div className="text-xs font-semibold text-gray-500">Data</div>
            <div className="truncate text-sm font-medium text-ink-900 dark:text-white">
              {date ? new Date(date).toLocaleDateString('pt-BR', { day: '2-digit', month: 'short' }) : 'Escolha uma data'}
            </div>
          </div>
          <AnimatePresence>
            {openField === 'date' && (
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 8 }}
                className="absolute left-0 top-full z-20 mt-2 max-h-72 w-72 overflow-y-auto rounded-xl border border-gray-100 bg-white p-2 shadow-lifted dark:border-gray-800 dark:bg-ink-900"
              >
                {next7Days.map((d) => {
                  const iso = d.toISOString().slice(0, 10)
                  return (
                    <button
                      key={iso}
                      className={`block w-full rounded-lg px-3 py-2 text-left text-sm hover:bg-gray-50 dark:hover:bg-gray-800 ${
                        date === iso ? 'bg-brand-50 text-brand-700 dark:bg-brand-950' : 'text-gray-700 dark:text-gray-200'
                      }`}
                      onClick={() => {
                        setDate(iso)
                        setOpenField(null)
                      }}
                    >
                      {capitalizeFirst(d.toLocaleDateString('pt-BR', { weekday: 'short', day: '2-digit', month: 'short' }))}
                    </button>
                  )
                })}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className={`${fieldBase} rounded-b-2xl md:rounded-none`} onClick={() => setOpenField(openField === 'time' ? null : 'time')}>
          <Clock size={18} className="shrink-0 text-brand-600" />
          <div className="min-w-0">
            <div className="text-xs font-semibold text-gray-500">Horário</div>
            <div className="truncate text-sm font-medium text-ink-900 dark:text-white">{time || 'Qual horário?'}</div>
          </div>
          <ChevronDown size={16} className="ml-auto shrink-0 text-gray-400 md:hidden" />
          <AnimatePresence>
            {openField === 'time' && (
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 8 }}
                className="absolute left-0 top-full z-20 mt-2 grid max-h-72 w-56 grid-cols-2 gap-1 overflow-y-auto rounded-xl border border-gray-100 bg-white p-2 shadow-lifted dark:border-gray-800 dark:bg-ink-900"
              >
                {TIMES.map((t) => (
                  <button
                    key={t}
                    className={`rounded-lg px-3 py-2 text-sm hover:bg-gray-50 dark:hover:bg-gray-800 ${
                      time === t ? 'bg-brand-50 text-brand-700 dark:bg-brand-950' : 'text-gray-700 dark:text-gray-200'
                    }`}
                    onClick={() => {
                      setTime(t)
                      setOpenField(null)
                    }}
                  >
                    {t}
                  </button>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="p-2 md:pr-2">
          <button
            onClick={handleSearch}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-brand-600 px-6 py-3.5 text-sm font-bold text-white transition hover:bg-brand-700 md:w-auto md:rounded-full"
          >
            <Search size={18} />
            Encontrar quadras
          </button>
        </div>
      </div>
    </div>
  )
}
