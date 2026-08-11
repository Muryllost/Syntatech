# Syntatech — Front-end Premium

Marketplace de aluguel e reserva de quadras esportivas ("Airbnb das quadras esportivas"), com mercado inicial em Bebedouro — SP.

**Este projeto é 100% front-end.** Não há backend, banco de dados ou autenticação real — tudo funciona com mock data, React state e `localStorage` (favoritos e reservas).

## Stack

- React 18 + TypeScript
- Vite
- Tailwind CSS (paleta e tokens próprios da marca)
- React Router
- Framer Motion
- Lucide React (ícones)

## Como rodar

```bash
npm install
npm run dev
```

Acesse `http://localhost:5173`.

Para gerar a build de produção:

```bash
npm run build
npm run preview
```

## Estrutura

```
src/
  components/   # UI, layout, court, search, booking, owner
  pages/        # Home, Search, CourtDetail, ReservationFlow, Checkout, Confirmation, MyBookings, Favorites, Profile, OwnerLanding, OwnerDashboard, HowItWorks
  data/         # mock data: courts.ts, sports.ts, reviews.ts, bookings.ts
  types/        # interfaces TypeScript do domínio
  hooks/        # useFavorites, useBookings (localStorage)
  utils/        # formatação e geração de disponibilidade mock
```

## Páginas

| Rota | Descrição |
|---|---|
| `/` | Home com hero, busca, esportes e destaques |
| `/buscar` | Busca com filtros, ordenação e mapa mock |
| `/quadra/:slug` | Detalhes da quadra, galeria, avaliações, reserva |
| `/reserva` | Revisão da reserva antes do checkout |
| `/checkout` | Checkout visual (PIX/Cartão simulados) |
| `/confirmacao` | Confirmação com QR code mock |
| `/reservas` | Minhas reservas (próximas / histórico / canceladas) |
| `/favoritos` | Quadras favoritadas |
| `/perfil` | Perfil do usuário |
| `/anunciar` | Landing page para proprietários |
| `/dashboard` | Dashboard visual do proprietário |
| `/como-funciona` | Como funciona + esportes disponíveis |

## Dados mock

18 quadras (3 reais de Bebedouro + 15 fictícias) em `src/data/courts.ts`, fáceis de editar/expandir. Basta adicionar um novo objeto `Court` ao array.

## Próximos passos sugeridos

- Conectar a um backend real (API REST/GraphQL) substituindo os arquivos em `src/data`
- Autenticação real (ex: NextAuth, Clerk, Supabase Auth)
- Pagamento real (Stripe, Mercado Pago, PagSeguro)
- Mapa real (Google Maps / Mapbox) no lugar do `MapMock`
