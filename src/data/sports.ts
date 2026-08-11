import type { Sport } from '@/types'

export const sports: Sport[] = [
  {
    slug: 'futebol',
    name: 'Futebol',
    icon: 'Circle',
    image: 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?w=600&q=80',
    courtCount: 6,
  },
  {
    slug: 'society',
    name: 'Society',
    icon: 'CircleDot',
    image: 'https://images.unsplash.com/photo-1522778119026-d647f0596c20?w=600&q=80',
    courtCount: 5,
  },
  {
    slug: 'futsal',
    name: 'Futsal',
    icon: 'CircleDashed',
    image: 'https://images.unsplash.com/photo-1552667466-07770ae110d0?w=600&q=80',
    courtCount: 4,
  },
  {
    slug: 'basquete',
    name: 'Basquete',
    icon: 'CircleDot',
    image: 'https://images.unsplash.com/photo-1546519638-68e109498ffc?w=600&q=80',
    courtCount: 3,
  },
  {
    slug: 'tenis',
    name: 'Tênis',
    icon: 'CircleDot',
    image: 'https://images.unsplash.com/photo-1595435934249-5df7ed86e1c0?w=600&q=80',
    courtCount: 3,
  },
  {
    slug: 'beach-tennis',
    name: 'Beach Tennis',
    icon: 'Sun',
    image: 'https://images.unsplash.com/photo-1622279457486-62dcc4a431d6?w=600&q=80',
    courtCount: 3,
  },
  {
    slug: 'volei',
    name: 'Vôlei',
    icon: 'CircleDot',
    image: 'https://images.unsplash.com/photo-1592656094267-764a45160876?w=600&q=80',
    courtCount: 2,
  },
  {
    slug: 'padel',
    name: 'Padel',
    icon: 'CircleDot',
    image: 'https://images.unsplash.com/photo-1670504760815-53c07f0d8a1a?w=600&q=80',
    courtCount: 3,
  },
  {
    slug: 'pickleball',
    name: 'Pickleball',
    icon: 'CircleDot',
    image: 'https://images.unsplash.com/photo-1687092784306-dcd1a1d34aec?w=600&q=80',
    courtCount: 2,
  },
]

export function getSportName(slug: string): string {
  return sports.find((s) => s.slug === slug)?.name ?? slug
}
