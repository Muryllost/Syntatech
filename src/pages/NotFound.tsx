import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/Button'

export default function NotFound() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center px-4 text-center">
      <h1 className="text-6xl font-extrabold text-brand-600">404</h1>
      <p className="mt-3 text-lg font-bold text-ink-900 dark:text-white">Essa página saiu de campo.</p>
      <p className="mt-1 text-sm text-gray-500">A página que você procura não existe ou foi movida.</p>
      <Link to="/" className="mt-6">
        <Button>Voltar para a Home</Button>
      </Link>
    </div>
  )
}
