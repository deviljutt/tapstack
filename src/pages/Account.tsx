import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Banknote, LogOut, Pencil } from 'lucide-react'
import { CustomerLayout, useToast } from '../components/CustomerLayout'
import { logoutDemo } from '../auth'

const presets = [10, 25, 50]

function AccountContent() {
  const navigate = useNavigate()
  const showToast = useToast()
  const [recipient, setRecipient] = useState('')
  const [amount, setAmount] = useState('')
  const [preset, setPreset] = useState<number | null>(null)

  function handleLogout() {
    logoutDemo()
    navigate('/', { replace: true })
  }

  function handleSend(e: React.FormEvent) {
    e.preventDefault()
    const value = amount || (preset ? String(preset) : '')
    if (!recipient.trim() || !value) {
      showToast('Enter recipient and amount')
      return
    }
    showToast(`Sent $${value} to ${recipient}`)
    setRecipient('')
    setAmount('')
    setPreset(null)
  }

  return (
    <div className="space-y-4 md:space-y-6 max-w-2xl mx-auto md:max-w-none">
      <div className="md:grid md:grid-cols-2 md:gap-6 space-y-4 md:space-y-0">
        <section className="rounded-3xl bg-gradient-to-br from-[#f3effa] to-[#ebe4f7] border border-[#e4dcf5] p-4 md:p-5">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-tap-purple text-white font-bold flex items-center justify-center shrink-0">
              MA
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-[10px] font-bold tracking-[0.12em] text-gray-400 uppercase">
                Your Username
              </p>
              <div className="flex items-center gap-2 mt-0.5">
                <p className="text-base font-bold text-gray-900">@marcus_r</p>
                <button
                  type="button"
                  onClick={() => showToast('Edit username (demo)')}
                  className="inline-flex items-center gap-1 rounded-lg bg-white/80 px-2 py-1 text-[11px] font-semibold text-gray-500"
                >
                  <Pencil className="w-3 h-3" />
                  Edit
                </button>
              </div>
              <p className="text-xs text-gray-500 mt-1">
                Share to receive wallet transfers.
              </p>
            </div>
          </div>
        </section>

        <section className="rounded-3xl bg-gradient-to-br from-[#1a2744] to-[#243656] p-5 text-white">
          <div className="flex items-start justify-between mb-1">
            <p className="text-[11px] font-semibold tracking-[0.14em] text-white/70">
              CASH BALANCE
            </p>
            <Banknote className="w-5 h-5 text-[#9ccc65]" />
          </div>
          <p className="text-4xl font-bold font-display tracking-tight mb-5">
            $125.00
          </p>
          <button
            type="button"
            onClick={() => showToast('Withdraw (demo)')}
            className="w-full rounded-xl border border-white/25 bg-white/5 py-2.5 text-sm font-semibold"
          >
            Withdraw
          </button>
        </section>
      </div>

      <section className="rounded-3xl bg-[#eef8e8] border border-[#d8ecc8] p-4 md:p-6">
        <div className="flex items-start gap-3 mb-4">
          <div className="w-11 h-11 rounded-2xl bg-[#9ccc65]/30 flex items-center justify-center text-xl shrink-0">
            💸
          </div>
          <div>
            <h2 className="text-base md:text-lg font-bold text-gray-900">
              Send to Wallet
            </h2>
            <p className="text-xs md:text-sm text-gray-500 mt-0.5">
              Pay a vendor code or player username.
            </p>
          </div>
        </div>

        <div className="rounded-2xl bg-[#dff0d4] border border-[#c8e3b4] px-4 py-3 text-sm text-gray-700 leading-relaxed mb-4">
          For games that require manual credit loading, send funds to the
          vendor handle (e.g.{' '}
          <span className="font-bold text-tap-green">@LUCKYSTRIKE</span>) and
          include your Game ID in a note.
        </div>

        <form onSubmit={handleSend} className="space-y-3">
          <div>
            <label className="block text-xs font-semibold text-gray-500 mb-1.5">
              Recipient Username
            </label>
            <input
              type="text"
              placeholder="@vendor code or @player"
              value={recipient}
              onChange={(e) => setRecipient(e.target.value)}
              className="w-full rounded-2xl border border-[#c8e3b4] bg-white px-4 py-3 text-sm outline-none focus:border-tap-green placeholder:text-gray-400"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-500 mb-1.5">
              Amount
            </label>
            <div className="flex gap-2 mb-2">
              {presets.map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => {
                    setPreset(p)
                    setAmount('')
                  }}
                  className={`flex-1 rounded-full py-2 text-sm font-bold border transition ${
                    preset === p
                      ? 'bg-tap-green text-white border-tap-green'
                      : 'bg-white text-gray-700 border-[#c8e3b4]'
                  }`}
                >
                  ${p}
                </button>
              ))}
            </div>
            <div className="flex gap-2">
              <input
                type="number"
                min="0"
                step="0.01"
                placeholder="Enter amount..."
                value={amount}
                onChange={(e) => {
                  setAmount(e.target.value)
                  setPreset(null)
                }}
                className="flex-1 min-w-0 rounded-2xl border border-[#c8e3b4] bg-white px-4 py-3 text-sm outline-none focus:border-tap-green placeholder:text-gray-400"
              />
              <button
                type="submit"
                className="rounded-2xl bg-[#9ccc65] px-5 py-3 text-sm font-bold text-[#1a2744] shrink-0"
              >
                Send →
              </button>
            </div>
          </div>
        </form>
      </section>

      <button
        type="button"
        onClick={handleLogout}
        className="w-full md:max-w-sm rounded-2xl border border-rose-200 bg-white px-4 py-3.5 text-sm font-bold text-rose-600 inline-flex items-center justify-center gap-2 hover:bg-rose-50 transition"
      >
        <LogOut className="w-4 h-4" />
        Log out
      </button>
    </div>
  )
}

export function Account() {
  return (
    <CustomerLayout>
      <AccountContent />
    </CustomerLayout>
  )
}
