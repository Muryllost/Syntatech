import type { Availability } from '@/types'

const BASE_SLOTS = ['07:00', '08:00', '09:00', '18:00', '19:00', '20:00', '21:00', '22:00']

function todayPlus(days: number): string {
  const d = new Date()
  d.setDate(d.getDate() + days)
  return d.toISOString().slice(0, 10)
}

/**
 * Gera 7 dias de disponibilidade mock, com um padrão pseudo-aleatório
 * determinístico baseado no id da quadra, para que cada quadra tenha
 * um mapa de horários diferente mas estável entre renders.
 */
export function generateAvailability(seed: number): Availability[] {
  const days: Availability[] = []
  for (let d = 0; d < 7; d++) {
    const slots = BASE_SLOTS.map((time, i) => {
      const pseudo = (seed * 31 + d * 17 + i * 7) % 10
      return { time, available: pseudo > 2 }
    })
    days.push({ date: todayPlus(d), slots })
  }
  return days
}
