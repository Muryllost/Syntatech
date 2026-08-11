export type SportSlug =
  | 'futebol'
  | 'society'
  | 'futsal'
  | 'basquete'
  | 'volei'
  | 'tenis'
  | 'beach-tennis'
  | 'padel'
  | 'pickleball'
  | 'multiesportes'

export interface Sport {
  slug: SportSlug
  name: string
  icon: string // lucide icon name
  image: string
  courtCount: number
}

export type Amenity =
  | 'coberta'
  | 'iluminacao'
  | 'estacionamento'
  | 'vestiario'
  | 'chuveiro'
  | 'bar'
  | 'arquibancada'
  | 'aluguel-equipamento'

export interface Review {
  id: string
  courtId: string
  authorName: string
  authorAvatar: string
  rating: number
  comment: string
  date: string
  sport?: SportSlug
}

export interface TimeSlot {
  time: string // "18:00"
  available: boolean
}

export interface Availability {
  date: string // ISO date "2026-08-12"
  slots: TimeSlot[]
}

export type CourtBadge = 'disponivel-hoje' | 'mais-reservada' | 'melhor-avaliada' | 'destaque'

export interface Court {
  id: string
  slug: string
  name: string
  description: string
  longDescription: string
  address: string
  city: string
  state: string
  lat: number
  lng: number
  sport: SportSlug
  sports: SportSlug[]
  pricePerHour: number
  rating: number
  reviewCount: number
  images: string[]
  amenities: Amenity[]
  openingHours: string
  distanceKm: number
  availability: Availability[]
  featured: boolean
  badges: CourtBadge[]
  phone?: string
  website?: string
  rules: string[]
  courtType: 'indoor' | 'outdoor'
}

export type BookingStatus = 'proxima' | 'concluida' | 'cancelada'

export interface Booking {
  id: string
  code: string
  courtId: string
  date: string
  time: string
  durationHours: number
  totalPrice: number
  status: BookingStatus
  createdAt: string
}

export interface User {
  id: string
  name: string
  email: string
  phone: string
  avatar: string
  memberSince: string
}
