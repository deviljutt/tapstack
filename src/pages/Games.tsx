import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  Gamepad2,
  Landmark,
  RefreshCw,
  Star,
  Wallet,
} from 'lucide-react'
import { CustomerLayout, useToast } from '../components/CustomerLayout'
import { vendors } from '../data/vendors'
import { recentActivity, type ActivityItem } from '../data/activity'

const toneClass = {
  green: 'text-emerald-600',
  red: 'text-rose-500',
  purple: 'text-tap-purple',
} as const

const iconMap = {
  topup: Wallet,
  game: Gamepad2,
  star: Star,
  redeem: RefreshCw,
  withdraw: Landmark,
} as const

const iconBg = {
  topup: 'bg-emerald-100 text-emerald-600',
  game: 'bg-blue-100 text-blue-600',
  star: 'bg-amber-100 text-amber-600',
  redeem: 'bg-purple-100 text-tap-purple',
  withdraw: 'bg-slate-100 text-slate-600',
} as const

function ActivityRow({ item }: { item: ActivityItem }) {
  const Icon = iconMap[item.icon]
  return (
    <div className="flex items-center gap-3 rounded-2xl bg-white border border-black/[0.04] px-3 py-3 shadow-sm shadow-black/[0.02]">
      <div
        className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${iconBg[item.icon]}`}
      >
        <Icon className="w-4 h-4" />
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-sm font-semibold text-gray-900 truncate">{item.title}</p>
        <p className="text-xs text-gray-400 mt-0.5">{item.date}</p>
      </div>
      <div className="text-right shrink-0">
        {item.amounts.map((a) => (
          <p
            key={a.value}
            className={`text-sm font-bold leading-tight ${toneClass[a.tone]}`}
          >
            {a.value}
          </p>
        ))}
      </div>
    </div>
  )
}

function GamesContent() {
  const navigate = useNavigate()
  const showToast = useToast()
  const [vendorCode, setVendorCode] = useState('')

  function handleAddVendor(e: React.FormEvent) {
    e.preventDefault()
    if (!vendorCode.trim()) return
    showToast(`Vendor code "${vendorCode}" submitted`)
    setVendorCode('')
  }

  return (
    <div className="space-y-4 md:space-y-6">
      <div className="md:grid md:grid-cols-5 md:gap-6 md:items-stretch space-y-4 md:space-y-0">
        <section className="rounded-3xl bg-gradient-to-br from-[#1a2744] to-[#243656] p-5 md:p-7 text-white shadow-lg shadow-navy-900/10 md:col-span-3">
          <div className="flex items-start justify-between mb-1">
            <p className="text-[11px] font-semibold tracking-[0.14em] text-white/70">
              CASH BALANCE
            </p>
            <span className="rounded-full border border-[#c4a35a]/70 bg-[#c4a35a]/10 px-2.5 py-1 text-[10px] font-bold tracking-wide text-[#e8d5a3]">
              POINTS 3,400 pts
            </span>
          </div>
          <p className="text-[40px] md:text-5xl font-bold font-display tracking-tight leading-none mb-5 md:mb-8">
            $125.00
          </p>
          <div className="flex gap-3 max-w-md">
            <button
              type="button"
              onClick={() => showToast('Send flow (demo)')}
              className="flex-1 rounded-xl bg-[#9ccc65] py-2.5 text-sm font-bold text-[#1a2744] active:scale-[0.98]"
            >
              Send
            </button>
            <button
              type="button"
              onClick={() => showToast('Withdraw flow (demo)')}
              className="flex-1 rounded-xl border border-white/25 bg-white/5 py-2.5 text-sm font-semibold text-white active:scale-[0.98]"
            >
              Withdraw
            </button>
          </div>
        </section>

        <section className="rounded-2xl md:rounded-3xl bg-tap-purple-soft border border-[#e4dcf5] p-4 md:p-6 md:col-span-2 md:flex md:flex-col md:justify-center">
          <div className="flex items-center gap-3 mb-3 md:mb-4">
            <div className="w-10 h-10 rounded-xl bg-tap-purple text-white text-2xl font-light flex items-center justify-center leading-none">
              +
            </div>
            <h2 className="text-base md:text-lg font-bold text-gray-900">
              Add Vendor
            </h2>
          </div>
          <form onSubmit={handleAddVendor} className="flex gap-2">
            <input
              type="text"
              placeholder="Enter vendor code..."
              value={vendorCode}
              onChange={(e) => setVendorCode(e.target.value)}
              className="flex-1 min-w-0 rounded-xl bg-white border border-purple-100 px-3 py-2.5 text-sm outline-none placeholder:text-gray-400"
            />
            <button
              type="submit"
              className="rounded-xl bg-tap-purple px-5 py-2.5 text-sm font-bold text-white shrink-0"
            >
              Go
            </button>
          </form>
        </section>
      </div>

      <section className="md:bg-white md:rounded-3xl md:border md:border-black/5 md:p-6 lg:p-8">
        <h2 className="text-base md:text-lg font-bold text-gray-900">
          Your Vendors
        </h2>
        <p className="text-xs md:text-sm text-tap-muted mt-0.5 mb-3 md:mb-5">
          Tap to view games & manage your Game IDs
        </p>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2.5 md:gap-3">
          {vendors.map((vendor) => (
            <button
              key={vendor.id}
              type="button"
              onClick={() => navigate(`/vendors/${vendor.id}`)}
              className="flex items-center gap-2.5 rounded-2xl bg-white/80 md:bg-[#f7f7f8] border border-black/[0.04] px-2.5 py-3 md:px-3.5 md:py-4 text-left hover:bg-[#ececef] transition"
            >
              <div
                className="w-10 h-10 md:w-11 md:h-11 rounded-xl shrink-0 flex items-center justify-center text-white text-xs font-bold"
                style={{ backgroundColor: vendor.color }}
              >
                {vendor.initials}
              </div>
              <div className="min-w-0">
                <p className="text-[13px] md:text-sm font-bold text-gray-900 truncate leading-tight">
                  {vendor.name}
                </p>
                <p className="flex items-center gap-1 text-[10px] md:text-xs text-gray-500 mt-0.5 truncate">
                  <Gamepad2 className="w-3 h-3 shrink-0" />
                  <span className="truncate">{vendor.handle}</span>
                </p>
              </div>
            </button>
          ))}
        </div>
      </section>

      <section className="md:bg-white md:rounded-3xl md:border md:border-black/5 md:p-6 lg:p-8">
        <div className="flex items-center justify-between mb-3 md:mb-5">
          <h2 className="text-base md:text-lg font-bold text-gray-900">
            Recent Activity
          </h2>
          <button
            type="button"
            onClick={() => showToast('Full activity (demo)')}
            className="text-sm font-semibold text-tap-purple"
          >
            See all
          </button>
        </div>
        <div className="space-y-2.5">
          {recentActivity.map((item) => (
            <ActivityRow key={item.id} item={item} />
          ))}
        </div>
      </section>
    </div>
  )
}

export function Games() {
  return (
    <CustomerLayout>
      <GamesContent />
    </CustomerLayout>
  )
}
