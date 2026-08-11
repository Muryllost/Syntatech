import { Link } from 'react-router-dom'
import { Instagram, Facebook, Twitter } from 'lucide-react'
import { Logo } from '@/components/ui/Logo'

export function Footer() {
  return (
    <footer className="mt-16 border-t border-gray-100 bg-surface-subtle pb-24 pt-12 md:pb-12 dark:border-gray-800 dark:bg-ink-950">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-8 px-4 sm:px-6 md:grid-cols-5 lg:px-8">
        <div className="col-span-2">
          <Link to="/">
            <Logo size={32} />
          </Link>
          <p className="mt-3 max-w-xs text-sm text-gray-500">Seu próximo jogo começa aqui. O marketplace de quadras esportivas do Brasil.</p>
          <div className="mt-4 flex gap-3 text-gray-400">
            <Instagram size={18} />
            <Facebook size={18} />
            <Twitter size={18} />
          </div>
        </div>
        <div>
          <h4 className="text-sm font-bold text-ink-900 dark:text-white">Produto</h4>
          <ul className="mt-3 space-y-2 text-sm text-gray-500">
            <li><Link to="/buscar">Encontrar quadras</Link></li>
            <li><Link to="/como-funciona">Como funciona</Link></li>
            <li><Link to="/anunciar">Para proprietários</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="text-sm font-bold text-ink-900 dark:text-white">Empresa</h4>
          <ul className="mt-3 space-y-2 text-sm text-gray-500">
            <li>Sobre a Syntatech</li>
            <li>Carreiras</li>
            <li>Imprensa</li>
          </ul>
        </div>
        <div>
          <h4 className="text-sm font-bold text-ink-900 dark:text-white">Suporte</h4>
          <ul className="mt-3 space-y-2 text-sm text-gray-500">
            <li>Central de ajuda</li>
            <li>Contato</li>
            <li>Termos de uso</li>
          </ul>
        </div>
      </div>
      <div className="mx-auto mt-10 max-w-7xl border-t border-gray-200 px-4 pt-6 text-xs text-gray-400 sm:px-6 lg:px-8 dark:border-gray-800">
        © {new Date().getFullYear()} Syntatech. Bebedouro — SP. Todos os direitos reservados.
      </div>
    </footer>
  )
}
