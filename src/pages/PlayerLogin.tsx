import { useEffect, useRef, useState } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
import { ArrowLeft, ChevronDown, Wallet } from 'lucide-react'
import { Logo, LogoCentered } from '../components/Logo'
import { RoleToggle, type Role } from '../components/RoleToggle'
import { AppShell } from '../components/AppShell'
import {
  DEMO_OTP,
  formatPhoneDisplay,
  isLoggedIn,
  isValidPhone,
  loginDemo,
} from '../auth'

type Step = 'phone' | 'otp'

export function PlayerLogin() {
  const navigate = useNavigate()
  const [role, setRole] = useState<Role>('players')
  const [step, setStep] = useState<Step>('phone')
  const [phone, setPhone] = useState('')
  const [otp, setOtp] = useState(['', '', '', '', '', ''])
  const [error, setError] = useState('')
  const [sending, setSending] = useState(false)
  const otpRefs = useRef<(HTMLInputElement | null)[]>([])

  const phoneValid = isValidPhone(phone)
  const otpValue = otp.join('')
  const otpComplete = otpValue.length === 6

  useEffect(() => {
    if (step === 'otp') {
      otpRefs.current[0]?.focus()
    }
  }, [step])

  if (isLoggedIn()) {
    return <Navigate to="/games" replace />
  }

  function handleRoleChange(next: Role) {
    setRole(next)
    if (next === 'admin') navigate('/admin')
  }

  function handleSendCode(e: React.FormEvent) {
    e.preventDefault()
    setError('')
    if (!phoneValid) {
      setError('Enter a valid 10-digit phone number')
      return
    }
    setSending(true)
    window.setTimeout(() => {
      setSending(false)
      setStep('otp')
      setOtp(['', '', '', '', '', ''])
    }, 500)
  }

  function handleOtpChange(index: number, value: string) {
    const digit = value.replace(/\D/g, '').slice(-1)
    const next = [...otp]
    next[index] = digit
    setOtp(next)
    setError('')
    if (digit && index < 5) {
      otpRefs.current[index + 1]?.focus()
    }
  }

  function handleOtpKeyDown(index: number, e: React.KeyboardEvent) {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      otpRefs.current[index - 1]?.focus()
    }
  }

  function handleOtpPaste(e: React.ClipboardEvent) {
    e.preventDefault()
    const text = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, 6)
    if (!text) return
    const next = ['', '', '', '', '', '']
    text.split('').forEach((d, i) => {
      next[i] = d
    })
    setOtp(next)
    setError('')
    otpRefs.current[Math.min(text.length, 5)]?.focus()
  }

  function handleVerifyOtp(e: React.FormEvent) {
    e.preventDefault()
    setError('')
    if (!otpComplete) {
      setError('Enter the 6-digit code')
      return
    }
    if (otpValue !== DEMO_OTP) {
      setError(`Invalid code. Use ${DEMO_OTP} for this demo.`)
      return
    }
    loginDemo(phone.replace(/\D/g, ''))
    navigate('/games')
  }

  function handleResend() {
    setError('')
    setOtp(['', '', '', '', '', ''])
    setSending(true)
    window.setTimeout(() => {
      setSending(false)
      otpRefs.current[0]?.focus()
    }, 400)
  }

  return (
    <AppShell>
      <div className="flex flex-col h-full min-h-0 md:flex-row">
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

        <div className="flex flex-col h-full min-h-0 flex-1 bg-white px-6 pt-14 pb-8 md:pt-0 md:px-10 lg:px-16 md:justify-center md:overflow-y-auto">
          <div className="w-full max-w-md mx-auto flex flex-col flex-1 md:flex-none md:my-auto">
            <div className="mt-10 mb-10 md:mt-0 md:mb-8">
              <div className="md:hidden">
                <LogoCentered />
              </div>
              <div className="hidden md:block">
                <h2 className="font-display text-3xl font-bold text-gray-900">
                  {step === 'phone' ? 'Log in' : 'Enter code'}
                </h2>
              </div>
              <p className="text-center md:text-left text-tap-muted text-sm mt-3 md:mt-2">
                {step === 'phone'
                  ? 'Log in to your wallet'
                  : `We sent a 6-digit code to +1 ${formatPhoneDisplay(phone)}`}
              </p>
            </div>

            {step === 'phone' ? (
              <form onSubmit={handleSendCode} className="space-y-4">
                <RoleToggle value={role} onChange={handleRoleChange} />

                <div>
                  <label className="block text-sm font-semibold text-gray-900 mb-1.5">
                    Phone number
                  </label>
                  <p className="text-xs text-gray-400 mb-2">
                    Enter your 10-digit US phone number to receive a one-time
                    login code.
                  </p>
                  <div
                    className={`flex items-center gap-2 rounded-2xl border bg-white px-3 py-1 ${
                      error ? 'border-rose-300' : 'border-tap-border'
                    }`}
                  >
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
                      required
                      autoComplete="tel"
                      placeholder="e.g. 5551234567"
                      maxLength={14}
                      value={phone}
                      onChange={(e) => {
                        setPhone(e.target.value)
                        setError('')
                      }}
                      className="flex-1 min-w-0 py-3 px-2 text-sm outline-none bg-transparent placeholder:text-gray-400"
                    />
                  </div>
                  {error ? (
                    <p className="text-xs text-rose-500 mt-2">{error}</p>
                  ) : (
                    <p className="text-xs text-gray-400 mt-2">
                      {phoneValid
                        ? 'Looks good — tap Continue to get your code.'
                        : 'Must be 10 digits (example: 5551234567).'}
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={!phoneValid || sending}
                  className={`w-full rounded-2xl py-3.5 text-[15px] font-semibold transition active:scale-[0.99] ${
                    phoneValid && !sending
                      ? 'bg-tap-navy text-white hover:bg-[#243656]'
                      : 'bg-tap-btn-idle text-[#6b7a8d] cursor-not-allowed'
                  }`}
                >
                  {sending ? 'Sending…' : 'Continue'}
                </button>
              </form>
            ) : (
              <form onSubmit={handleVerifyOtp} className="space-y-5">
                <button
                  type="button"
                  onClick={() => {
                    setStep('phone')
                    setOtp(['', '', '', '', '', ''])
                    setError('')
                  }}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-gray-600"
                >
                  <ArrowLeft className="w-4 h-4" />
                  Change number
                </button>

                <div>
                  <div className="flex justify-between gap-2" onPaste={handleOtpPaste}>
                    {otp.map((digit, i) => (
                      <input
                        key={i}
                        ref={(el) => {
                          otpRefs.current[i] = el
                        }}
                        type="text"
                        inputMode="numeric"
                        autoComplete={i === 0 ? 'one-time-code' : 'off'}
                        maxLength={1}
                        value={digit}
                        onChange={(e) => handleOtpChange(i, e.target.value)}
                        onKeyDown={(e) => handleOtpKeyDown(i, e)}
                        className={`w-11 h-12 md:w-12 md:h-14 rounded-xl border text-center text-lg font-bold outline-none transition ${
                          error
                            ? 'border-rose-300'
                            : 'border-tap-border focus:border-tap-navy/40'
                        }`}
                        aria-label={`Digit ${i + 1}`}
                      />
                    ))}
                  </div>
                  {error ? (
                    <p className="text-xs text-rose-500 mt-2">{error}</p>
                  ) : (
                    <p className="text-xs text-gray-400 mt-2">
                      Enter the 6-digit OTP sent to your phone. Demo code:{' '}
                      <span className="font-semibold text-gray-600">{DEMO_OTP}</span>
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={!otpComplete}
                  className={`w-full rounded-2xl py-3.5 text-[15px] font-semibold transition active:scale-[0.99] ${
                    otpComplete
                      ? 'bg-tap-navy text-white hover:bg-[#243656]'
                      : 'bg-tap-btn-idle text-[#6b7a8d] cursor-not-allowed'
                  }`}
                >
                  Verify & Log In
                </button>

                <p className="text-center text-sm text-tap-muted">
                  Didn&apos;t get a code?{' '}
                  <button
                    type="button"
                    onClick={handleResend}
                    disabled={sending}
                    className="font-bold text-gray-900"
                  >
                    {sending ? 'Sending…' : 'Resend'}
                  </button>
                </p>
              </form>
            )}

            {step === 'phone' && (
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
            )}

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
