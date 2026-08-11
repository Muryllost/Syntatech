export function formatPrice(value: number): string {
  return value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL', minimumFractionDigits: 0 })
}

export function formatDateLong(iso: string): string {
  const d = new Date(iso + 'T00:00:00')
  return d.toLocaleDateString('pt-BR', { weekday: 'long', day: '2-digit', month: 'long' })
}

export function formatDateShort(iso: string): string {
  const d = new Date(iso + 'T00:00:00')
  return d.toLocaleDateString('pt-BR', { day: '2-digit', month: 'short' })
}

export function capitalizeFirst(text: string): string {
  return text.charAt(0).toUpperCase() + text.slice(1)
}

export function amenityLabel(key: string): string {
  const map: Record<string, string> = {
    coberta: 'Quadra coberta',
    iluminacao: 'Iluminação noturna',
    estacionamento: 'Estacionamento',
    vestiario: 'Vestiário',
    chuveiro: 'Chuveiro',
    bar: 'Bar / Lanchonete',
    arquibancada: 'Arquibancada',
    'aluguel-equipamento': 'Aluguel de equipamento',
  }
  return map[key] ?? key
}

export function badgeLabel(key: string): string {
  const map: Record<string, string> = {
    'disponivel-hoje': 'Disponível hoje',
    'mais-reservada': 'Mais reservada',
    'melhor-avaliada': 'Melhor avaliada',
    destaque: 'Destaque',
  }
  return map[key] ?? key
}
