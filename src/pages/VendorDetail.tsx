import { useMemo, useState } from 'react'
import { Navigate, useNavigate, useParams } from 'react-router-dom'
import { ArrowLeft, MessageCircle, Star } from 'lucide-react'
import { CustomerLayout, useToast } from '../components/CustomerLayout'
import { vendors } from '../data/vendors'
import { getVendorGames } from '../data/vendorGames'

function VendorContent() {
  const { id } = useParams()
  const navigate = useNavigate()
  const showToast = useToast()
  const vendor = vendors.find((v) => v.id === id)
  const games = useMemo(() => (id ? getVendorGames(id) : []), [id])
  const [favorites, setFavorites] = useState<Record<string, boolean>>({})

  if (!vendor) {
    return <Navigate to="/games" replace />
  }

  function toggleFavorite(gameId: string) {
    setFavorites((prev) => ({ ...prev, [gameId]: !prev[gameId] }))
  }

  return (
    <div className="space-y-4 md:space-y-6 relative pb-16 md:pb-4">
      <div className="flex items-start gap-3">
        <button
          type="button"
          onClick={() => navigate('/games')}
          className="w-10 h-10 rounded-full bg-white border border-black/5 shadow-sm flex items-center justify-center shrink-0 mt-0.5"
          aria-label="Back to games"
        >
          <ArrowLeft className="w-5 h-5 text-gray-700" />
        </button>
        <div className="flex-1 min-w-0">
          <h1 className="text-xl md:text-2xl font-bold text-gray-900 truncate">
            {vendor.name}
          </h1>
          <p className="text-sm text-gray-500 mt-0.5">
            Tap a game to load credits
          </p>
        </div>
        <span className="rounded-full bg-tap-purple-soft text-tap-purple px-3 py-1.5 text-xs font-bold shrink-0">
          3,400 pts
        </span>
      </div>

      <div className="grid grid-cols-2 gap-3 md:gap-4 max-w-xl">
        <div className="rounded-2xl bg-white border border-sky-100 shadow-sm px-4 py-3.5">
          <p className="text-[10px] font-bold tracking-[0.12em] text-gray-400 uppercase">
            Cash Balance
          </p>
          <p className="text-2xl md:text-3xl font-bold font-display text-sky-600 mt-1">
            $125.00
          </p>
        </div>
        <div className="rounded-2xl bg-white border border-amber-100 shadow-sm px-4 py-3.5">
          <p className="text-[10px] font-bold tracking-[0.12em] text-gray-400 uppercase">
            Venue
          </p>
          <p
            className="text-2xl md:text-3xl font-bold font-display mt-1"
            style={{ color: vendor.color }}
          >
            {vendor.initials}
          </p>
        </div>
      </div>

      <section>
        <h2 className="text-[11px] font-bold tracking-[0.12em] text-gray-400 uppercase mb-3">
          Available Games
        </h2>
        <div className="space-y-2.5 md:grid md:grid-cols-2 lg:grid-cols-3 md:gap-3 md:space-y-0">
          {games.map((game) => {
            const fav = !!favorites[game.id]
            return (
              <article
                key={game.id}
                className="rounded-2xl bg-white border border-black/[0.05] shadow-sm px-3 py-3.5"
              >
                <div className="flex items-start gap-2.5">
                  <button
                    type="button"
                    onClick={() => toggleFavorite(game.id)}
                    className="mt-2 shrink-0"
                    aria-label={fav ? 'Unfavorite' : 'Favorite'}
                  >
                    <Star
                      className={`w-4 h-4 ${
                        fav
                          ? 'text-amber-400 fill-amber-400'
                          : 'text-gray-300'
                      }`}
                    />
                  </button>

                  <div
                    className={`w-12 h-12 rounded-xl ${game.iconBg} flex items-center justify-center text-2xl shrink-0`}
                  >
                    {game.emoji}
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-1.5 mb-1">
                          <span
                            className={`inline-flex items-center gap-1 rounded-full px-1.5 py-0.5 text-[10px] font-bold ${
                              game.active
                                ? 'bg-emerald-50 text-emerald-600'
                                : 'bg-gray-100 text-gray-400'
                            }`}
                          >
                            <span
                              className={`w-1.5 h-1.5 rounded-full ${
                                game.active ? 'bg-emerald-500' : 'bg-gray-400'
                              }`}
                            />
                            {game.active ? 'ACTIVE' : 'INACTIVE'}
                          </span>
                          <span
                            className={`inline-flex items-center rounded-full px-1.5 py-0.5 text-[10px] font-bold ${
                              game.mode === 'auto'
                                ? 'bg-teal-50 text-teal-600'
                                : 'bg-orange-50 text-orange-500'
                            }`}
                          >
                            {game.mode === 'auto' ? '⚡ AUTO' : '✋ MANUAL'}
                          </span>
                        </div>
                        <h3 className="text-sm font-bold text-gray-900 truncate">
                          {game.name}
                        </h3>
                      </div>
                      <div className="text-right shrink-0">
                        <p className="text-[10px] text-gray-400">Balance</p>
                        <p className="text-sm font-bold text-gray-900">
                          {game.balance}
                        </p>
                      </div>
                    </div>

                    <div className="flex justify-end gap-2 mt-3">
                      <button
                        type="button"
                        onClick={() =>
                          showToast(`Load credits — ${game.name}`)
                        }
                        className={`rounded-xl border px-3.5 py-1.5 text-xs font-bold ${game.loadColor}`}
                      >
                        Load
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          showToast(`Redeem — ${game.name}`)
                        }
                        className="rounded-xl bg-[#fce8eb] text-[#d6455d] px-3.5 py-1.5 text-xs font-bold"
                      >
                        Redeem
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      </section>

      <button
        type="button"
        onClick={() => showToast('Support chat (demo)')}
        className="fixed right-5 bottom-24 md:bottom-8 z-30 w-14 h-14 rounded-full bg-[#f97316] text-white shadow-lg shadow-orange-500/30 flex items-center justify-center hover:scale-105 transition"
        aria-label="Support chat"
      >
        <MessageCircle className="w-6 h-6" fill="currentColor" />
        <span className="absolute -top-0.5 -right-0.5 w-5 h-5 rounded-full bg-[#e11d48] text-[10px] font-bold flex items-center justify-center border-2 border-white">
          1
        </span>
      </button>
    </div>
  )
}

export function VendorDetail() {
  return (
    <CustomerLayout>
      <VendorContent />
    </CustomerLayout>
  )
}
