import { useState } from 'react'
import { Clock, ChevronRight, Zap } from 'lucide-react'
import { CustomerLayout, useToast } from '../components/CustomerLayout'

const filters = [
  { id: 'all', label: 'All' },
  { id: 'ls', label: 'Lucky Strike', letter: 'L', color: '#7c5cbf' },
  { id: 'nova', label: 'Nova Game', letter: 'N', color: '#0ea5e9' },
  { id: 'galaxy', label: 'Galaxy', letter: 'G', color: '#f59e0b' },
]

const promos = [
  {
    id: '1',
    vendor: 'Lucky Strike Arcade',
    headline: '+20% Bonus Credits',
    badge: '+20%',
    title: 'New Year Bonus',
    tag: 'Bonus Credits',
    description:
      'Get 20% extra credits on every top-up this week at Lucky Strike.',
    ends: 'Ends Jan 15',
    gradient: 'from-[#7c5cbf] to-[#d946a6]',
  },
  {
    id: '2',
    vendor: 'Nova Game Zone',
    headline: 'Free Play Sat & Sun',
    badge: 'FREE',
    title: 'VIP Weekend Freeplay',
    tag: 'Freeplay',
    tagIcon: true,
    description: 'Enjoy 30 minutes of free play every Saturday and Sunday.',
    ends: 'Ends Jan 31',
    gradient: 'from-[#0284c7] to-[#22d3ee]',
  },
  {
    id: '3',
    vendor: 'Galaxy Arcade',
    headline: 'Double Points Night',
    badge: '2x',
    title: 'Galaxy Points Blast',
    tag: 'Points',
    description: 'Earn double TapStack points on all Galaxy games Friday nights.',
    ends: 'Ends Feb 7',
    gradient: 'from-[#ea580c] to-[#fbbf24]',
  },
]

function PromosContent() {
  const showToast = useToast()
  const [filter, setFilter] = useState('all')

  return (
    <div className="space-y-4 md:space-y-6">
      <div>
        <h1 className="text-xl md:text-2xl font-bold text-gray-900">
          Promotions
        </h1>
        <p className="text-sm text-gray-500 mt-0.5">From your saved vendors.</p>
      </div>

      <div className="flex gap-2 overflow-x-auto pb-1 -mx-1 px-1 scrollbar-none">
        {filters.map((f) => {
          const active = filter === f.id
          return (
            <button
              key={f.id}
              type="button"
              onClick={() => setFilter(f.id)}
              className={`inline-flex items-center gap-1.5 shrink-0 rounded-full px-3.5 py-2 text-sm font-semibold border transition ${
                active
                  ? 'border-orange-400 bg-white text-gray-900 shadow-sm'
                  : 'border-transparent bg-white/70 text-gray-500'
              }`}
            >
              {f.letter && (
                <span
                  className="w-5 h-5 rounded-md text-white text-[10px] font-bold flex items-center justify-center"
                  style={{ backgroundColor: f.color }}
                >
                  {f.letter}
                </span>
              )}
              {f.label}
            </button>
          )
        })}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {promos.map((promo) => (
          <article
            key={promo.id}
            className="rounded-3xl overflow-hidden bg-white border border-black/[0.05] shadow-sm"
          >
            <div
              className={`bg-gradient-to-br ${promo.gradient} px-5 py-6 text-white relative min-h-[140px]`}
            >
              <span className="absolute top-3 right-3 rounded-full bg-white/20 backdrop-blur px-2.5 py-1 text-xs font-bold">
                {promo.badge}
              </span>
              <p className="text-sm font-medium text-white/80 mb-1">
                {promo.vendor}
              </p>
              <h2 className="text-2xl font-bold font-display leading-tight max-w-[85%]">
                {promo.headline}
              </h2>
            </div>
            <div className="p-5">
              <div className="flex items-center gap-2 mb-2">
                <h3 className="text-base font-bold text-gray-900">
                  {promo.title}
                </h3>
                <span className="inline-flex items-center gap-1 rounded-full bg-orange-50 text-orange-600 px-2 py-0.5 text-[10px] font-bold">
                  {promo.tagIcon && <Zap className="w-3 h-3" />}
                  {promo.tag}
                </span>
              </div>
              <p className="text-sm text-gray-500 leading-relaxed mb-4">
                {promo.description}
              </p>
              <div className="flex items-center justify-between gap-3">
                <p className="inline-flex items-center gap-1.5 text-xs text-gray-400">
                  <Clock className="w-3.5 h-3.5" />
                  {promo.ends}
                </p>
                <button
                  type="button"
                  onClick={() => showToast(`${promo.title} (demo)`)}
                  className="inline-flex items-center gap-1 rounded-xl bg-[#f97316] px-4 py-2.5 text-sm font-bold text-white"
                >
                  Play Now
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  )
}

export function Promos() {
  return (
    <CustomerLayout>
      <PromosContent />
    </CustomerLayout>
  )
}
