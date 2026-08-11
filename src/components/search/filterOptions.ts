export interface Filters {
  sport: string
  minPrice: number
  maxPrice: number
  minRating: number
  amenities: string[]
  courtType: string // '' | 'indoor' | 'outdoor'
  sortBy: string
}

export const defaultFilters: Filters = {
  sport: '',
  minPrice: 0,
  maxPrice: 200,
  minRating: 0,
  amenities: [],
  courtType: '',
  sortBy: 'recomendados',
}

export const AMENITY_OPTIONS = [
  { key: 'coberta', label: 'Coberta' },
  { key: 'iluminacao', label: 'Iluminação' },
  { key: 'estacionamento', label: 'Estacionamento' },
  { key: 'vestiario', label: 'Vestiário' },
  { key: 'chuveiro', label: 'Chuveiro' },
  { key: 'bar', label: 'Bar' },
  { key: 'arquibancada', label: 'Arquibancada' },
  { key: 'aluguel-equipamento', label: 'Aluguel de equipamento' },
]

export const SORT_OPTIONS = [
  { key: 'recomendados', label: 'Recomendados' },
  { key: 'proximos', label: 'Mais próximos' },
  { key: 'avaliados', label: 'Melhor avaliados' },
  { key: 'menor-preco', label: 'Menor preço' },
  { key: 'maior-preco', label: 'Maior preço' },
]
