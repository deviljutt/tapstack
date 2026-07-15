import { Link } from 'react-router-dom'
import { Clapperboard, Play } from 'lucide-react'
import { CustomerLayout, useToast } from '../components/CustomerLayout'

const miniGames = [
  {
    id: 'spin',
    title: 'Spin Wheel',
    reward: '+50–500 pts',
    color: 'bg-[#fff4e8] text-[#d97706]',
    emoji: '🎡',
  },
  {
    id: 'scratch',
    title: 'Scratch Card',
    reward: '+10–200 pts',
    color: 'bg-[#eef9e8] text-[#65a30d]',
    emoji: '🎫',
  },
  {
    id: 'coin',
    title: 'Coin Flip',
    reward: 'Double or 0',
    color: 'bg-[#eef6ff] text-[#2563eb]',
    emoji: '🪙',
  },
  {
    id: 'dice',
    title: 'Dice Roll',
    reward: '+20–300 pts',
    color: 'bg-[#f3effa] text-[#7c5cbf]',
    emoji: '🎲',
  },
  {
    id: 'slot',
    title: 'Slot Machine',
    reward: '+5–1,000 pts',
    color: 'bg-[#fff0f0] text-[#e11d48]',
    emoji: '🎰',
  },
  {
    id: 'card',
    title: 'Card Draw',
    reward: '+15–250 pts',
    color: 'bg-[#fff7ed] text-[#ea580c]',
    emoji: '🃏',
  },
]

function EarnContent() {
  const showToast = useToast()

  return (
    <div className="space-y-5 md:space-y-7">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h1 className="text-xl md:text-2xl font-bold text-gray-900 flex items-center gap-2">
            <span className="text-[#eab308]">⚡</span> Earn Points
          </h1>
          <p className="text-sm text-gray-500 mt-0.5">
            Play games & complete missions
          </p>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <span className="rounded-full bg-[#f8efd8] border border-[#e8d5a3]/60 px-3 py-1.5 text-xs font-bold text-[#b8954a]">
            3,400 pts
          </span>
          <button
            type="button"
            onClick={() => showToast('Redeem (demo)')}
            className="rounded-xl bg-tap-purple px-3.5 py-2 text-xs font-bold text-white"
          >
            Redeem $
          </button>
        </div>
      </div>

      <section className="rounded-3xl bg-gradient-to-br from-[#7c5cbf] to-[#a855c8] p-5 md:p-6 text-white shadow-lg shadow-purple-900/10">
        <div className="flex items-start justify-between mb-2">
          <div className="flex items-center gap-2">
            <Clapperboard className="w-5 h-5" />
            <h2 className="text-lg font-bold">Watch & Win</h2>
          </div>
          <span className="rounded-full bg-white/20 px-2.5 py-1 text-[11px] font-semibold">
            3/3 left
          </span>
        </div>
        <p className="text-sm text-white/85 leading-relaxed mb-4 max-w-lg">
          Watch a short video to unlock a free spin on the prize wheel & earn
          bonus points
        </p>
        <div className="flex gap-1.5 mb-4">
          {[0, 1, 2].map((i) => (
            <div key={i} className="h-1.5 flex-1 rounded-full bg-white/25" />
          ))}
        </div>
        <button
          type="button"
          onClick={() => showToast('Watch video (demo)')}
          className="w-full rounded-2xl bg-white py-3.5 text-sm font-bold text-tap-purple inline-flex items-center justify-center gap-2"
        >
          <Play className="w-4 h-4 fill-current" />
          Watch Video to Spin
        </button>
      </section>

      <section>
        <h2 className="text-base md:text-lg font-bold text-gray-900">
          Mini-Games
        </h2>
        <p className="text-xs md:text-sm text-gray-500 mt-0.5 mb-3">
          Spin, scratch & flip to earn instant points.
        </p>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5 md:gap-3">
          {miniGames.map((game) => (
            <button
              key={game.id}
              type="button"
              onClick={() => showToast(`${game.title} (demo)`)}
              className={`relative rounded-2xl ${game.color} p-4 text-left min-h-[120px] hover:scale-[1.02] transition`}
            >
              <span className="absolute top-2 right-2 rounded-md bg-white/70 px-1.5 py-0.5 text-[9px] font-bold tracking-wide text-gray-500">
                TAP
              </span>
              <div className="text-3xl mb-3">{game.emoji}</div>
              <p className="text-sm font-bold text-gray-900">{game.title}</p>
              <p className="text-xs font-semibold mt-0.5 opacity-80">
                {game.reward}
              </p>
            </button>
          ))}
        </div>
      </section>

      <section>
        <div className="flex items-end justify-between mb-3">
          <div>
            <h2 className="text-base md:text-lg font-bold text-gray-900">
              Deposit Missions
            </h2>
            <p className="text-xs md:text-sm text-gray-500 mt-0.5">
              Reach deposit milestones to unlock bonus points.
            </p>
          </div>
          <Link
            to="/earn/missions"
            className="text-sm font-semibold text-tap-purple shrink-0"
          >
            See all
          </Link>
        </div>
        <Link
          to="/earn/missions"
          className="block rounded-2xl bg-white border border-black/[0.05] p-4 shadow-sm hover:border-tap-purple/30 transition"
        >
          <div className="flex items-start justify-between mb-2">
            <div>
              <p className="text-[10px] font-bold tracking-[0.12em] text-gray-400 uppercase">
                Current Mission
              </p>
              <p className="text-base font-bold text-gray-900 mt-0.5">
                Regular Player
              </p>
            </div>
            <span className="rounded-full bg-tap-purple-soft text-tap-purple px-2.5 py-1 text-xs font-bold">
              +750 pts
            </span>
          </div>
          <div className="flex items-center justify-between text-xs text-gray-500 mb-2">
            <span>Deposited: $35 of $50</span>
            <span className="font-bold text-tap-purple">70%</span>
          </div>
          <div className="h-2 rounded-full bg-purple-100 overflow-hidden">
            <div className="h-full w-[70%] rounded-full bg-tap-purple" />
          </div>
        </Link>
      </section>
    </div>
  )
}

export function Earn() {
  return (
    <CustomerLayout>
      <EarnContent />
    </CustomerLayout>
  )
}
