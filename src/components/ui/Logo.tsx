export function LogoMark({ size = 32, className = '' }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 140 140" className={className}>
      <rect width="140" height="140" rx="34" fill="#131a2e" />
      <path d="M25 118 C50 85 65 60 90 45" fill="none" stroke="#0f9750" strokeWidth="6" strokeLinecap="round" opacity="0.35" />
      <path d="M30 110 C50 70 70 50 110 30" fill="none" stroke="#0f9750" strokeWidth="12" strokeLinecap="round" />
      <circle cx="115" cy="26" r="9" fill="#0f9750" />
    </svg>
  )
}

export function Logo({ size = 32, showWordmark = true, className = '' }: { size?: number; showWordmark?: boolean; className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2 ${className}`}>
      <LogoMark size={size} />
      {showWordmark && (
        <span className="text-lg font-extrabold tracking-tight text-ink-900 dark:text-white">Syntatech</span>
      )}
    </span>
  )
}
