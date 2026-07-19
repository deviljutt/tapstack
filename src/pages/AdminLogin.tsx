import { useState } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
import { Shield } from 'lucide-react'
import { Logo, LogoCentered } from '../components/Logo'
import { RoleToggle, type Role } from '../components/RoleToggle'
import { AppShell } from '../components/AppShell'
import { isLoggedIn, loginDemo } from '../auth'

export function AdminLogin() {
  const navigate = useNavigate()
  const [role, setRole] = useState<Role>('admin')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')

  if (isLoggedIn()) {
    return <Navigate to="/games" replace />
  }

  const canSubmit = email.trim().length > 0 && password.length > 0

  function handleRoleChange(next: Role) {
    setRole(next)
    if (next === 'players') navigate('/')
  }

  function handleLogin(e: React.FormEvent) {
    e.preventDefault()
    setError('')
    if (!canSubmit) {
      setError('Enter your email and password')
      return
    }
    loginDemo()
    navigate('/games')
  }

  return (
    <AppShell>
      <div className="flex flex-col h-full min-h-0 md:flex-row">
        <aside className="hidden md:flex md:w-[44%] lg:w-[46%] flex-col justify-between bg-gradient-to-br from-[#1a3358] via-[#1e3a5f] to-[#152038] px-10 lg:px-14 py-12 text-white">
          <Logo variant="light" />
          <div>
            <div className="w-14 h-14 rounded-2xl bg-white/10 flex items-center justify-center mb-6">
              <Shield className="w-7 h-7 text-[#e85a6b]" fill="currentColor" />
            </div>
            <h1 className="font-display text-4xl lg:text-5xl font-bold leading-tight mb-3">
              Welcome back
            </h1>
            <p className="text-white/65 text-base max-w-sm leading-relaxed">
              Sign in to your admin console to manage vendors, players, and
              account applications.
            </p>
          </div>
          <p className="text-white/40 text-sm">TapStack Demo · Admin</p>
        </aside>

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
                Sign in to your admin console
              </p>
            </div>

            <form onSubmit={handleLogin} className="space-y-4">
              <RoleToggle
                value={role}
                onChange={handleRoleChange}
                variant="admin"
              />

              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-1.5">
                  Email
                </label>
                <p className="text-xs text-gray-400 mb-2">
                  Use your admin email address to sign in.
                </p>
                <input
                  type="email"
                  required
                  autoComplete="email"
                  placeholder="you@arcade.com"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value)
                    setError('')
                  }}
                  className={`w-full rounded-2xl border px-4 py-3.5 text-sm outline-none bg-white placeholder:text-gray-400 ${
                    error ? 'border-rose-300' : 'border-tap-border focus:border-tap-admin/40'
                  }`}
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-1.5">
                  Password
                </label>
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    autoComplete="current-password"
                    value={password}
                    onChange={(e) => {
                      setPassword(e.target.value)
                      setError('')
                    }}
                    placeholder="••••••••"
                    className={`w-full rounded-2xl border px-4 py-3.5 pr-16 text-sm outline-none bg-white placeholder:text-gray-400 ${
                      error ? 'border-rose-300' : 'border-tap-border focus:border-tap-admin/40'
                    }`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((v) => !v)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-sm font-semibold text-tap-accent"
                  >
                    {showPassword ? 'Hide' : 'Show'}
                  </button>
                </div>
                <div className="flex items-center justify-between mt-2">
                  {error ? (
                    <p className="text-xs text-rose-500">{error}</p>
                  ) : (
                    <p className="text-xs text-gray-400">
                      Enter your password to continue.
                    </p>
                  )}
                  <button
                    type="button"
                    className="text-sm font-medium text-tap-accent shrink-0 ml-auto"
                  >
                    Forgot password?
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={!canSubmit}
                className={`w-full rounded-2xl py-3.5 text-[15px] font-semibold transition active:scale-[0.99] ${
                  canSubmit
                    ? 'bg-tap-navy text-white hover:bg-[#243656]'
                    : 'bg-tap-btn-idle text-[#6b7a8d] cursor-not-allowed'
                }`}
              >
                Log In
              </button>
            </form>

            <p className="text-center md:text-left text-sm text-tap-muted mt-5">
              Need access?{' '}
              <button
                type="button"
                onClick={() => navigate('/apply')}
                className="font-bold text-gray-900"
              >
                Apply for an Account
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
