import { useState } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
import { Shield } from 'lucide-react'
import { RoleToggle, type Role } from '../components/RoleToggle'
import { AppShell } from '../components/AppShell'
import { isLoggedIn, loginDemo } from '../auth'

export function AdminLogin() {
  const navigate = useNavigate()
  const [role, setRole] = useState<Role>('admin')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)

  if (isLoggedIn()) {
    return <Navigate to="/games" replace />
  }

  function handleRoleChange(next: Role) {
    setRole(next)
    if (next === 'players') navigate('/')
  }

  function handleLogin(e: React.FormEvent) {
    e.preventDefault()
    loginDemo()
    navigate('/games')
  }

  return (
    <AppShell>
      <div className="flex flex-col h-full min-h-0 md:flex-row">
        {/* Header: stacked on mobile (mockup), left panel on desktop */}
        <div className="bg-tap-admin px-6 pt-14 pb-10 shrink-0 md:w-[44%] lg:w-[46%] md:px-10 lg:px-14 md:pt-12 md:pb-12 md:flex md:flex-col md:justify-between">
          <div>
            <div className="flex items-center gap-2 mb-8 md:mb-12">
              <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center">
                <Shield className="w-4 h-4 text-[#e85a6b]" fill="currentColor" />
              </div>
              <span className="text-white text-xs font-bold tracking-[0.12em]">
                ADMIN PORTAL
              </span>
            </div>
            <h1 className="text-white text-[28px] md:text-4xl lg:text-5xl font-bold font-display leading-tight">
              Welcome back
            </h1>
            <p className="text-white/60 text-sm md:text-base mt-1.5 md:mt-3 max-w-sm">
              Sign in to your admin console
            </p>
          </div>
          <p className="hidden md:block text-white/35 text-sm mt-auto">
            TapStack Demo · Admin
          </p>
        </div>

        <div className="flex-1 min-h-0 px-6 pt-6 pb-8 flex flex-col -mt-4 md:mt-0 bg-white rounded-t-3xl md:rounded-none relative md:justify-center md:overflow-y-auto md:px-10 lg:px-16">
          <form
            onSubmit={handleLogin}
            className="space-y-5 w-full max-w-md mx-auto md:mx-0"
          >
            <RoleToggle
              value={role}
              onChange={handleRoleChange}
              variant="admin"
            />

            <div>
              <label className="block text-sm font-semibold text-gray-900 mb-1.5">
                Email
              </label>
              <input
                type="email"
                placeholder="you@arcade.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-2xl border border-tap-border px-4 py-3.5 text-sm outline-none focus:border-tap-admin/40 placeholder:text-gray-400"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-900 mb-1.5">
                Password
              </label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full rounded-2xl border border-tap-border px-4 py-3.5 pr-16 text-sm outline-none focus:border-tap-admin/40 placeholder:text-gray-400"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-sm font-semibold text-tap-accent"
                >
                  {showPassword ? 'Hide' : 'Show'}
                </button>
              </div>
              <div className="flex justify-end mt-2">
                <button
                  type="button"
                  className="text-sm font-medium text-tap-accent"
                >
                  Forgot password?
                </button>
              </div>
            </div>

            <button
              type="submit"
              className="w-full rounded-2xl bg-tap-btn-idle py-3.5 text-[15px] font-semibold text-white transition hover:bg-[#b4bcc8] active:scale-[0.99]"
            >
              Log In
            </button>

            <div className="pt-4 md:pt-2 text-center md:text-left">
              <button
                type="button"
                onClick={() => navigate('/apply')}
                className="text-sm font-semibold text-tap-admin underline underline-offset-2"
              >
                Apply for an Account
              </button>
            </div>
          </form>
        </div>
      </div>
    </AppShell>
  )
}
