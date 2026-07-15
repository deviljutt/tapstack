import { Check, Lock, Play } from 'lucide-react'
import { CustomerLayout, useToast } from '../components/CustomerLayout'

type Mission = {
  id: number
  title: string
  total: string
  reward: string
  status: 'claimed' | 'progress' | 'locked'
}

const missions: Mission[] = [
  {
    id: 1,
    title: 'First Deposit',
    total: '$10 total',
    reward: '+100 pts',
    status: 'claimed',
  },
  {
    id: 2,
    title: 'Getting Started',
    total: '$25 total',
    reward: '+300 pts',
    status: 'claimed',
  },
  {
    id: 3,
    title: 'Regular Player',
    total: '$50 total',
    reward: '+750 pts',
    status: 'progress',
  },
  {
    id: 4,
    title: 'High Roller',
    total: '$100 total',
    reward: '+1,500 pts',
    status: 'locked',
  },
  {
    id: 5,
    title: 'Power Depositor',
    total: '$250 total',
    reward: '+5,000 pts',
    status: 'locked',
  },
  {
    id: 6,
    title: 'VIP Unlocked',
    total: '$500 total',
    reward: '💎 VIP + 15,000 pts',
    status: 'locked',
  },
]

function MissionsContent() {
  const showToast = useToast()

  return (
    <div className="space-y-5 md:space-y-7 max-w-2xl mx-auto md:max-w-none">
      <div>
        <h1 className="text-xl md:text-2xl font-bold text-gray-900">
          Deposit Missions
        </h1>
        <p className="text-sm text-gray-500 mt-0.5">
          Reach deposit milestones to unlock bonus points.
        </p>
      </div>

      <section className="rounded-3xl bg-gradient-to-br from-[#7c5cbf] to-[#8b5cf6] p-5 md:p-6 text-white shadow-lg">
        <div className="flex items-start justify-between mb-1">
          <p className="text-[11px] font-bold tracking-[0.12em] text-white/70 uppercase">
            Current Mission
          </p>
          <span className="rounded-full bg-white/20 px-2.5 py-1 text-xs font-bold">
            +750 pts
          </span>
        </div>
        <h2 className="text-xl font-bold mb-3">Regular Player</h2>
        <div className="flex items-center justify-between text-sm text-white/85 mb-2">
          <span>Deposited: $35 of $50</span>
          <span className="font-bold">70%</span>
        </div>
        <div className="h-2.5 rounded-full bg-white/20 overflow-hidden mb-4">
          <div className="h-full w-[70%] rounded-full bg-white" />
        </div>
        <button
          type="button"
          onClick={() => showToast('Top up (demo)')}
          className="w-full rounded-2xl bg-white py-3.5 text-sm font-bold text-tap-purple"
        >
          + Top Up to Progress
        </button>
      </section>

      <div className="relative pl-2">
        <div className="absolute left-[27px] top-3 bottom-3 w-0.5 bg-gradient-to-b from-emerald-300 via-tap-purple to-gray-200" />
        <div className="space-y-3">
          {missions.map((m) => (
            <div key={m.id} className="relative flex gap-3">
              <div
                className={`relative z-10 w-10 h-10 rounded-full flex items-center justify-center shrink-0 border-4 border-[#faf9f6] md:border-[#eceae4] ${
                  m.status === 'claimed'
                    ? 'bg-emerald-500 text-white'
                    : m.status === 'progress'
                      ? 'bg-tap-purple text-white'
                      : 'bg-gray-200 text-gray-500'
                }`}
              >
                {m.status === 'claimed' ? (
                  <Check className="w-4 h-4" strokeWidth={3} />
                ) : m.status === 'progress' ? (
                  <Play className="w-3.5 h-3.5 fill-current" />
                ) : (
                  <span className="text-xs font-bold">{m.id}</span>
                )}
              </div>

              <div
                className={`flex-1 rounded-2xl border px-4 py-3.5 ${
                  m.status === 'locked'
                    ? 'bg-white/50 border-gray-200 opacity-60'
                    : m.status === 'progress'
                      ? 'bg-white border-tap-purple/30 shadow-sm'
                      : 'bg-white border-emerald-100'
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="text-sm font-bold text-gray-900 flex items-center gap-1.5">
                      {m.title}
                      {m.status === 'locked' && (
                        <Lock className="w-3.5 h-3.5 text-gray-400" />
                      )}
                    </p>
                    <p className="text-xs text-gray-400 mt-0.5">{m.total}</p>
                  </div>
                  <span
                    className={`text-xs font-bold shrink-0 ${
                      m.status === 'claimed'
                        ? 'text-emerald-600'
                        : m.status === 'progress'
                          ? 'text-tap-purple'
                          : 'text-gray-400'
                    }`}
                  >
                    {m.reward}
                  </span>
                </div>
                <p
                  className={`text-xs font-semibold mt-2 ${
                    m.status === 'claimed'
                      ? 'text-emerald-600'
                      : m.status === 'progress'
                        ? 'text-tap-purple'
                        : 'text-gray-400'
                  }`}
                >
                  {m.status === 'claimed' && '✓ Claimed'}
                  {m.status === 'progress' && 'In progress...'}
                  {m.status === 'locked' && 'Locked'}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export function DepositMissions() {
  return (
    <CustomerLayout>
      <MissionsContent />
    </CustomerLayout>
  )
}
