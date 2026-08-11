import { Outlet, useLocation } from 'react-router-dom'
import { Header } from './Header'
import { Footer } from './Footer'
import { MobileNavigation } from './MobileNavigation'
import { useEffect } from 'react'

export function AppLayout() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  const hideFooter = pathname.startsWith('/checkout') || pathname.startsWith('/reserva')

  return (
    <div className="flex min-h-screen flex-col bg-white dark:bg-ink-950">
      <Header />
      <main className="flex-1">
        <Outlet />
      </main>
      {!hideFooter && <Footer />}
      <MobileNavigation />
    </div>
  )
}
