import { Store, Ticket } from 'lucide-react'
import { CustomerLayout, useToast } from '../components/CustomerLayout'

const tickets = [
  [1, 2, 6, 18, 32, 44],
  [3, 9, 14, 21, 33, 41],
  [5, 11, 17, 25, 36, 48],
  [2, 8, 15, 27, 39, 45],
  [4, 10, 19, 28, 35, 47],
  [6, 12, 20, 29, 38, 42],
  [1, 7, 16, 24, 34, 46],
  [8, 13, 22, 30, 37, 49],
  [3, 9, 18, 26, 31, 43],
  [5, 11, 23, 28, 40, 48],
  [2, 14, 19, 32, 36, 44],
  [7, 15, 21, 27, 33, 45],
]

function GiveawayContent() {
  const showToast = useToast()

  return (
    <div className="space-y-5 md:space-y-7">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h1 className="text-xl md:text-2xl font-bold text-gray-900 flex items-center gap-2">
            TapStack Giveaway
            <Ticket className="w-5 h-5 text-[#f43f5e]" />
          </h1>
          <p className="text-sm text-gray-500 mt-0.5">
            Your monthly mega draw entries.
          </p>
        </div>
        <span className="rounded-full bg-[#ffe8d6] text-[#c2410c] px-3 py-1.5 text-xs font-bold shrink-0">
          214 tickets
        </span>
      </div>

      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#1a3358] to-[#1e3a5f] p-5 md:p-7 text-white shadow-lg">
        <div className="absolute -right-4 top-3 rotate-12 opacity-10 pointer-events-none">
          <Ticket className="w-28 h-28" />
        </div>
        <div className="flex items-center gap-2 text-[#fbbf24] mb-3">
          <Store className="w-4 h-4" />
          <span className="text-[11px] font-bold tracking-[0.12em]">
            MONTHLY MEGA DRAW
          </span>
        </div>
        <p className="text-4xl md:text-5xl font-bold font-display mb-2">
          $25,000
        </p>
        <p className="text-sm text-white/70 max-w-md mb-5">
          Match all 6 drawn numbers to win the giveaway. More tickets, more
          chances.
        </p>
        <div className="grid grid-cols-2 gap-3 max-w-md">
          <div className="rounded-2xl bg-white/10 px-4 py-3">
            <p className="text-[10px] font-bold tracking-wider text-white/50">
              DRAWS
            </p>
            <p className="text-lg font-bold mt-0.5">Jul 31</p>
          </div>
          <div className="rounded-2xl bg-white/10 px-4 py-3">
            <p className="text-[10px] font-bold tracking-wider text-white/50">
              DEADLINE IN
            </p>
            <p className="text-lg font-bold mt-0.5">15 days</p>
          </div>
        </div>
      </section>

      <div className="rounded-2xl bg-[#fff4e8] border border-[#fde0c0] px-4 py-3 text-sm text-[#9a3412] leading-relaxed">
        <span className="inline-flex items-center gap-1.5">
          <Ticket className="w-4 h-4 text-[#f43f5e] shrink-0" />
          Collect <strong>free numbers</strong> from every purchase, your{' '}
          <strong>daily check-in</strong>, and by <strong>watching video ads</strong>{' '}
          (up to 10/day). Higher tiers earn bonus numbers.
        </span>
      </div>

      <section>
        <div className="flex items-end justify-between mb-3 gap-3">
          <div>
            <h2 className="text-base md:text-lg font-bold text-gray-900">
              Your Numbers
            </h2>
            <p className="text-xs text-gray-500 mt-0.5">
              Sorted by first number.
            </p>
          </div>
          <button
            type="button"
            onClick={() => showToast('Highlight draw (demo)')}
            className="rounded-full border border-gray-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-gray-700 shrink-0"
          >
            Highlight draw
          </button>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2.5 md:gap-3">
          {tickets.map((nums, i) => (
            <button
              key={i}
              type="button"
              onClick={() => showToast(`Ticket #${i + 1}`)}
              className="rounded-2xl bg-white border border-black/[0.06] px-3 py-3 shadow-sm hover:border-amber-300 transition"
            >
              <div className="flex flex-wrap justify-center gap-1.5">
                {nums.map((n) => (
                  <span
                    key={n}
                    className="w-7 h-7 rounded-full bg-[#fbbf24] text-[#78350f] text-[11px] font-bold flex items-center justify-center"
                  >
                    {n}
                  </span>
                ))}
              </div>
            </button>
          ))}
        </div>
      </section>
    </div>
  )
}

export function Giveaway() {
  return (
    <CustomerLayout>
      <GiveawayContent />
    </CustomerLayout>
  )
}
