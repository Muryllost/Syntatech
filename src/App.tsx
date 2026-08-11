import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { AppLayout } from '@/components/layout/AppLayout'
import { ToastProvider } from '@/components/ui/Toast'
import { ThemeProvider } from '@/hooks/ThemeProvider'

import Home from '@/pages/Home'
import Search from '@/pages/Search'
import CourtDetail from '@/pages/CourtDetail'
import ReservationFlow from '@/pages/ReservationFlow'
import Checkout from '@/pages/Checkout'
import Confirmation from '@/pages/Confirmation'
import MyBookings from '@/pages/MyBookings'
import Favorites from '@/pages/Favorites'
import Profile from '@/pages/Profile'
import OwnerLanding from '@/pages/OwnerLanding'
import OwnerDashboard from '@/pages/OwnerDashboard'
import HowItWorks from '@/pages/HowItWorks'
import NotFound from '@/pages/NotFound'

export default function App() {
  return (
    <ThemeProvider>
      <ToastProvider>
        <BrowserRouter>
          <Routes>
            <Route element={<AppLayout />}>
              <Route path="/" element={<Home />} />
              <Route path="/buscar" element={<Search />} />
              <Route path="/quadra/:slug" element={<CourtDetail />} />
              <Route path="/reserva" element={<ReservationFlow />} />
              <Route path="/checkout" element={<Checkout />} />
              <Route path="/confirmacao" element={<Confirmation />} />
              <Route path="/reservas" element={<MyBookings />} />
              <Route path="/favoritos" element={<Favorites />} />
              <Route path="/perfil" element={<Profile />} />
              <Route path="/anunciar" element={<OwnerLanding />} />
              <Route path="/dashboard" element={<OwnerDashboard />} />
              <Route path="/como-funciona" element={<HowItWorks />} />
              <Route path="*" element={<NotFound />} />
            </Route>
          </Routes>
        </BrowserRouter>
      </ToastProvider>
    </ThemeProvider>
  )
}
