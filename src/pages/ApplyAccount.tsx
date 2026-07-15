import { useState, type ReactNode } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  User,
  Building2,
  Phone,
  Mail,
  Globe,
  Link2,
  ChevronDown,
  Upload,
  FileText,
  Check,
} from 'lucide-react'
import { Logo } from '../components/Logo'
import { AppShell } from '../components/AppShell'

const volumeRanges = [
  'Under $5,000',
  '$5,000 – $25,000',
  '$25,000 – $100,000',
  '$100,000+',
]

function FieldLabel({
  children,
  hint,
}: {
  children: ReactNode
  hint?: string
}) {
  return (
    <div className="flex items-center justify-between mb-1.5">
      <label className="text-[11px] font-semibold tracking-[0.08em] text-gray-400 uppercase">
        {children}
      </label>
      {hint && (
        <span className="text-[10px] text-gray-400 italic">{hint}</span>
      )}
    </div>
  )
}

function IconInput({
  icon,
  placeholder,
  type = 'text',
  value,
  onChange,
}: {
  icon: ReactNode
  placeholder: string
  type?: string
  value: string
  onChange: (v: string) => void
}) {
  return (
    <div className="flex items-center gap-3 rounded-2xl border border-tap-border bg-white px-3.5 py-3">
      <span className="text-gray-400 shrink-0">{icon}</span>
      <input
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="flex-1 min-w-0 text-sm outline-none bg-transparent placeholder:text-gray-400"
      />
    </div>
  )
}

function Section({
  title,
  hint,
  children,
  className = '',
}: {
  title: string
  hint?: string
  children: ReactNode
  className?: string
}) {
  return (
    <section
      className={`rounded-2xl border border-tap-border bg-white/80 md:bg-white p-4 md:p-5 space-y-3 ${className}`}
    >
      <div className="flex items-center justify-between">
        <h2 className="text-[11px] font-semibold tracking-[0.1em] text-gray-400 uppercase">
          {title}
        </h2>
        {hint && (
          <span className="text-[10px] text-gray-400 italic">{hint}</span>
        )}
      </div>
      {children}
    </section>
  )
}

function UploadBox({
  title,
  subtitle,
  fileName,
  onPick,
}: {
  title: string
  subtitle: string
  fileName: string | null
  onPick: (name: string | null) => void
}) {
  return (
    <label className="flex flex-col items-center justify-center gap-1.5 rounded-2xl border border-dashed border-gray-300 bg-white/60 md:bg-[#fafafa] px-2 py-5 text-center cursor-pointer hover:border-tap-green/50 transition min-h-[118px] md:min-h-[140px]">
      <input
        type="file"
        className="hidden"
        accept="image/*,.pdf"
        onChange={(e) => {
          const file = e.target.files?.[0]
          onPick(file ? file.name : null)
        }}
      />
      {fileName ? (
        <>
          <div className="w-8 h-8 rounded-full bg-tap-green/10 flex items-center justify-center">
            <Check className="w-4 h-4 text-tap-green" />
          </div>
          <p className="text-xs font-bold text-gray-800 leading-tight px-1 break-all">
            {fileName}
          </p>
        </>
      ) : (
        <>
          <Upload className="w-5 h-5 text-gray-400" />
          <p className="text-xs font-bold text-gray-800">{title}</p>
          <p className="text-[10px] text-gray-400 leading-snug">{subtitle}</p>
        </>
      )}
    </label>
  )
}

export function ApplyAccount() {
  const navigate = useNavigate()
  const [submitted, setSubmitted] = useState(false)
  const [form, setForm] = useState({
    fullName: '',
    gameroom: '',
    phone: '',
    email: '',
    facebookPage: '',
    facebookGroup: '',
    automatedSite: '',
    mainWebsite: '',
    volume: '',
  })
  const [llcFile, setLlcFile] = useState<string | null>(null)
  const [screenshotsFile, setScreenshotsFile] = useState<string | null>(null)

  function update(key: keyof typeof form, value: string) {
    setForm((prev) => ({ ...prev, [key]: value }))
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <AppShell>
        <div className="apply-bg flex flex-col h-full min-h-0 px-6 pt-14 pb-8 md:pt-0 md:pb-0 md:items-center md:justify-center md:px-8">
          <div className="w-full max-w-lg md:bg-white md:rounded-3xl md:border md:border-black/5 md:shadow-xl md:shadow-black/5 md:px-10 md:py-12 flex flex-col flex-1 md:flex-none">
            <div className="flex items-center justify-between mb-10 md:mb-8">
              <Logo size="sm" />
              <div className="w-9 h-9 rounded-full bg-[#d8e8d4] md:hidden" />
            </div>
            <div className="flex-1 flex flex-col items-center justify-center text-center px-4 md:px-0 md:flex-none">
              <div className="w-16 h-16 rounded-full bg-tap-green/10 flex items-center justify-center mb-5">
                <Check className="w-8 h-8 text-tap-green" />
              </div>
              <h1 className="text-2xl font-bold font-display text-gray-900 mb-2">
                Application received
              </h1>
              <p className="text-sm text-gray-500 leading-relaxed mb-8 max-w-sm">
                Thanks{form.fullName ? `, ${form.fullName.split(' ')[0]}` : ''}.
                Our team will review your application and be in touch shortly.
              </p>
              <button
                type="button"
                onClick={() => navigate('/')}
                className="w-full rounded-2xl bg-tap-navy py-3.5 text-sm font-bold text-white"
              >
                Back to Log In
              </button>
            </div>
            <div className="md:hidden">
              <ApplyTab />
            </div>
          </div>
        </div>
      </AppShell>
    )
  }

  return (
    <AppShell>
      <div className="apply-bg flex flex-col h-full min-h-0 md:overflow-y-auto">
        <header className="shrink-0 flex items-center justify-between px-5 pt-12 pb-2 md:pt-0 md:h-16 md:px-8 lg:px-10 md:bg-white/80 md:backdrop-blur-md md:border-b md:border-black/5 max-w-none">
          <div className="flex items-center justify-between w-full max-w-4xl mx-auto">
            <Logo size="sm" />
            <div className="w-9 h-9 rounded-full bg-[#d8e8d4] md:hidden" />
            <button
              type="button"
              onClick={() => navigate('/')}
              className="hidden md:inline-flex text-sm font-semibold text-gray-500 hover:text-gray-900"
            >
              Back to login
            </button>
          </div>
        </header>

        <div className="flex-1 min-h-0 overflow-y-auto md:overflow-visible px-5 pb-4 md:px-8 lg:px-10 md:py-8">
          <div className="w-full max-w-4xl mx-auto md:bg-white md:rounded-3xl md:border md:border-black/5 md:shadow-xl md:shadow-black/5 md:p-8 lg:p-10">
            <h1 className="text-[22px] md:text-3xl font-bold text-gray-900 mt-2 md:mt-0">
              Apply for an Account
            </h1>
            <p className="text-sm md:text-base text-gray-500 mt-1 mb-4">
              Fill out the form below and our team will be in touch.
            </p>
            <div className="h-px bg-tap-border mb-5 md:mb-8" />

            <form onSubmit={handleSubmit} className="space-y-4 md:space-y-5">
              <Section title="Contact Info">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div>
                    <FieldLabel>Full Name</FieldLabel>
                    <IconInput
                      icon={<User className="w-4 h-4" />}
                      placeholder="Your full name"
                      value={form.fullName}
                      onChange={(v) => update('fullName', v)}
                    />
                  </div>
                  <div>
                    <FieldLabel>Gameroom Name</FieldLabel>
                    <IconInput
                      icon={<Building2 className="w-4 h-4" />}
                      placeholder="e.g. Lucky Strike Arcade"
                      value={form.gameroom}
                      onChange={(v) => update('gameroom', v)}
                    />
                  </div>
                  <div>
                    <FieldLabel>Phone Number</FieldLabel>
                    <IconInput
                      icon={<Phone className="w-4 h-4" />}
                      placeholder="+1 (555) 000-0000"
                      type="tel"
                      value={form.phone}
                      onChange={(v) => update('phone', v)}
                    />
                  </div>
                  <div>
                    <FieldLabel>Email Address</FieldLabel>
                    <IconInput
                      icon={<Mail className="w-4 h-4" />}
                      placeholder="you@example.com"
                      type="email"
                      value={form.email}
                      onChange={(v) => update('email', v)}
                    />
                  </div>
                </div>
              </Section>

              <Section title="Online Presence" hint="at least one required">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div>
                    <FieldLabel>Facebook Page (optional)</FieldLabel>
                    <IconInput
                      icon={<FbIcon />}
                      placeholder="facebook.com/yourpage"
                      value={form.facebookPage}
                      onChange={(v) => update('facebookPage', v)}
                    />
                  </div>
                  <div>
                    <FieldLabel>Facebook Group (optional)</FieldLabel>
                    <IconInput
                      icon={<FbIcon />}
                      placeholder="facebook.com/groups/..."
                      value={form.facebookGroup}
                      onChange={(v) => update('facebookGroup', v)}
                    />
                  </div>
                </div>
              </Section>

              <section className="rounded-2xl border border-tap-border bg-white/80 md:bg-white p-4 md:p-5 space-y-3">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div>
                    <FieldLabel>Automated Site (optional)</FieldLabel>
                    <IconInput
                      icon={<Globe className="w-4 h-4" />}
                      placeholder="https://your-autosite.com"
                      value={form.automatedSite}
                      onChange={(v) => update('automatedSite', v)}
                    />
                  </div>
                  <div>
                    <FieldLabel>Main Website (optional)</FieldLabel>
                    <IconInput
                      icon={<Link2 className="w-4 h-4" />}
                      placeholder="https://yoursite.com"
                      value={form.mainWebsite}
                      onChange={(v) => update('mainWebsite', v)}
                    />
                  </div>
                </div>
              </section>

              <section className="rounded-2xl border border-tap-border bg-white/80 md:bg-white p-4 md:p-5">
                <FieldLabel>Estimated Monthly Volume</FieldLabel>
                <div className="relative max-w-md">
                  <select
                    value={form.volume}
                    onChange={(e) => update('volume', e.target.value)}
                    className="w-full appearance-none rounded-2xl border border-tap-border bg-white px-4 py-3.5 text-sm outline-none text-gray-800"
                  >
                    <option value="" disabled>
                      Select a range...
                    </option>
                    {volumeRanges.map((range) => (
                      <option key={range} value={range}>
                        {range}
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                </div>
              </section>

              <section className="rounded-2xl border border-tap-border bg-white/80 md:bg-white p-4 md:p-5">
                <FieldLabel>Documents (optional)</FieldLabel>
                <div className="grid grid-cols-2 md:grid-cols-2 gap-2.5 md:gap-4 max-w-xl">
                  <UploadBox
                    title="LLC or LOI"
                    subtitle="PDF or image, up to 10 MB"
                    fileName={llcFile}
                    onPick={setLlcFile}
                  />
                  <UploadBox
                    title="Backend Screenshots"
                    subtitle="PNG/JPG, up to 10 MB"
                    fileName={screenshotsFile}
                    onPick={setScreenshotsFile}
                  />
                </div>
              </section>

              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 pt-1">
                <p className="text-center md:text-left text-xs text-gray-400">
                  Referral code: PAC-001
                </p>
                <button
                  type="submit"
                  className="w-full md:w-auto md:min-w-[220px] rounded-2xl bg-tap-navy py-3.5 px-8 text-sm font-bold text-white active:scale-[0.99] transition"
                >
                  Submit Application
                </button>
              </div>
            </form>
          </div>
        </div>

        <div className="md:hidden">
          <ApplyTab />
        </div>
      </div>
    </AppShell>
  )
}

function FbIcon() {
  return (
    <span className="w-4 h-4 rounded-sm bg-[#1877F2] text-white text-[10px] font-bold flex items-center justify-center leading-none">
      f
    </span>
  )
}

function ApplyTab() {
  return (
    <div className="shrink-0 flex flex-col items-center pt-2 pb-5 border-t border-gray-100/80 bg-white/50">
      <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#f6d365] to-[#7cb342] flex items-center justify-center mb-0.5">
        <FileText className="w-4 h-4 text-white" />
      </div>
      <span className="text-[11px] font-medium text-gray-500">Apply</span>
      <span className="w-1 h-1 rounded-full bg-tap-navy mt-1" />
    </div>
  )
}
