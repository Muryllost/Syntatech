import type { LucideIcon } from 'lucide-react'

export function OwnerCard({ icon: Icon, title, description }: { icon: LucideIcon; title: string; description: string }) {
  return (
    <div className="rounded-2xl border border-gray-100 p-6 transition hover:shadow-card dark:border-gray-800">
      <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-brand-50 text-brand-600 dark:bg-brand-950 dark:text-brand-300">
        <Icon size={22} />
      </div>
      <h3 className="text-base font-bold text-ink-900 dark:text-white">{title}</h3>
      <p className="mt-1.5 text-sm text-gray-500">{description}</p>
    </div>
  )
}
