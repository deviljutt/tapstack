import { useState } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
import { ChevronDown, Wallet } from 'lucide-react'
import { Logo, LogoCentered } from '../components/Logo'
import { RoleToggle, type Role } from '../components/RoleToggle'
import { AppShell } from '../components/AppShell'
import { isLoggedIn, loginDemo } from '../auth'

export function PlayerLogin() {
  const navigate = useNavigate()
  const [role, setRole] = useState<Role>('players')
  const [phone, setPhone] = useState('')

  if (isLoggedIn()) {
    return <Navigate to="/games" replace />
  }

  function handleRoleChange(next: Role) {
    setRole(next)
    if (next === 'admin') navigate('/admin')
  }

  function handleLogin(e: React.FormEvent) {
    e.preventDefault()
    loginDemo()
    navigate('/games')
  }

  return (
    <AppShell>
      <div className="flex flex-col h-full min-h-0 md:flex-row">
        {/* Desktop brand panel */}
        <aside className="hidden md:flex md:w-[44%] lg:w-[46%] flex-col justify-between bg-gradient-to-br from-[#1a2744] via-[#1f3554] to-[#2d7a4f] px-10 lg:px-14 py-12 text-white">
          <Logo variant="light" />
          <div>
            <div className="w-14 h-14 rounded-2xl bg-white/10 flex items-center justify-center mb-6">
              <Wallet className="w-7 h-7 text-[#9ccc65]" />
            </div>
            <h1 className="font-display text-4xl lg:text-5xl font-bold leading-tight mb-3">
              Your wallet,
              <br />
              one tap away
            </h1>
            <p className="text-white/65 text-base max-w-sm leading-relaxed">
              Send, withdraw, and manage vendor Game IDs — the same experience as
              the mobile app, built for the desktop.
            </p>
          </div>
          <p className="text-white/40 text-sm">TapStack Demo · Players</p>
        </aside>

        {/* Mobile = mockup form; Desktop = same form in panel */}
        <div className="flex flex-col h-full min-h-0 flex-1 bg-white px-6 pt-14 pb-8 md:pt-0 md:px-10 lg:px-16 md:justify-center md:overflow-y-auto">
          <div className="w-full max-w-md mx-auto flex flex-col flex-1 md:flex-none md:my-auto">
            <div className="mt-10 mb-10 md:mt-0 md:mb-8">
              <div className="md:hidden">
                <LogoCentered />
              </div>
              <div className="hidden md:block">
                <h2 className="font-display text-3xl font-bold text-gray-900">
                  Log in
                </h2>
              </div>
              <p className="text-center md:text-left text-tap-muted text-sm mt-3 md:mt-2">
                Log in to your wallet
              </p>
            </div>

            <form onSubmit={handleLogin} className="space-y-4">
              <RoleToggle value={role} onChange={handleRoleChange} />

              <div className="flex items-center gap-2 rounded-2xl border border-tap-border bg-white px-3 py-1">
                <button
                  type="button"
                  className="flex items-center gap-1.5 shrink-0 py-2.5 pr-2 border-r border-tap-border"
                >
                  <span className="text-base leading-none" aria-hidden>
                    🇺🇸
                  </span>
                  <span className="text-sm font-medium text-gray-800">+1</span>
                  <ChevronDown className="w-3.5 h-3.5 text-gray-400" />
                </button>
                <input
                  type="tel"
                  inputMode="tel"
                  placeholder="Phone number"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="flex-1 min-w-0 py-3 px-2 text-sm outline-none bg-transparent placeholder:text-gray-400"
                />
              </div>

              <button
                type="submit"
                className="w-full rounded-2xl bg-tap-btn-idle py-3.5 text-[15px] font-semibold text-[#6b7a8d] transition hover:bg-[#b4bcc8] active:scale-[0.99]"
              >
                Log In
              </button>
            </form>

            <p className="text-center md:text-left text-sm text-tap-muted mt-5">
              New to TapStack?{' '}
              <button
                type="button"
                onClick={() => navigate('/apply')}
                className="font-bold text-gray-900"
              >
                Sign up
              </button>
            </p>

            <p className="text-center md:text-left text-[11px] text-gray-400 leading-relaxed mt-auto md:mt-10 pt-8">
              By continuing you agree to TapStack&apos;s{' '}
              <span className="font-semibold text-gray-600">Terms of Service</span>,{' '}
              <span className="font-semibold text-gray-600">Privacy Policy</span> and{' '}
              <span className="font-semibold text-gray-600">Cookie Policy</span>
            </p>
          </div>
        </div>
      </div>
    </AppShell>
  )
}
