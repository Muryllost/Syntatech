import type { Review } from '@/types'

const NAMES = [
  'Rafael Souza', 'Marina Costa', 'Lucas Almeida', 'Juliana Ferreira', 'Pedro Henrique',
  'Camila Ribeiro', 'Bruno Martins', 'Fernanda Lima', 'Diego Rocha', 'Ana Paula Santos',
  'Thiago Nogueira', 'Larissa Pereira', 'Gustavo Barbosa', 'Beatriz Cardoso', 'Vinícius Teixeira',
]

const COMMENTS = [
  'Estrutura muito boa, super recomendo para jogar com os amigos.',
  'Quadra bem cuidada e atendimento excelente, voltarei com certeza.',
  'Ótima localização e fácil de reservar pelo app.',
  'Ambiente agradável, só senti falta de mais vagas de estacionamento.',
  'Iluminação perfeita para jogos à noite. Nota 10.',
  'Preço justo pelo que oferece. Vestiário limpo e organizado.',
  'Melhor quadra da região, já é minha terceira vez aqui.',
  'Experiência muito boa, o processo de reserva foi rápido e simples.',
  'Gramado em ótimo estado, dá gosto de jogar.',
  'Equipe atenciosa e local muito bem cuidado.',
]

function seededRating(seed: number): number {
  const options = [4.0, 4.2, 4.5, 4.7, 4.8, 5.0]
  return options[seed % options.length]
}

function daysAgo(n: number): string {
  const d = new Date()
  d.setDate(d.getDate() - n)
  return d.toISOString().slice(0, 10)
}

export function getReviewsForCourt(courtId: string, count = 6): Review[] {
  const reviews: Review[] = []
  for (let i = 0; i < count; i++) {
    const seed = courtId.charCodeAt(1) * (i + 1)
    reviews.push({
      id: `${courtId}-rev-${i}`,
      courtId,
      authorName: NAMES[seed % NAMES.length],
      authorAvatar: `https://i.pravatar.cc/100?img=${(seed % 70) + 1}`,
      rating: seededRating(seed),
      comment: COMMENTS[seed % COMMENTS.length],
      date: daysAgo(seed % 120),
    })
  }
  return reviews
}
