import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from 'react'
import { useNavigate } from 'react-router-dom'
import { Crown, LogOut, UserRound } from 'lucide-react'
import { Logo } from './Logo'
import { BottomNav, DesktopNav } from './BottomNav'
import { AppShell } from './AppShell'
import { logoutDemo } from '../auth'

const ToastContext = createContext<(message: string) => void>(() => {})

export function useToast() {
  return useContext(ToastContext)
}

type CustomerLayoutProps = {
  children: ReactNode
  /** Soft decorative page background */
  decorated?: boolean
}

export function CustomerLayout({
  children,
  decorated = true,
}: CustomerLayoutProps) {
  const navigate = useNavigate()
  const [toast, setToast] = useState<string | null>(null)
  const [menuOpen, setMenuOpen] = useState(false)
  const menuRef = useRef<HTMLDivElement>(null)

  function showToast(message: string) {
    setToast(message)
    window.setTimeout(() => setToast(null), 1800)
  }

  function handleLogout() {
    logoutDemo()
    setMenuOpen(false)
    navigate('/', { replace: true })
  }

  useEffect(() => {
    if (!menuOpen) return

    function onPointerDown(e: MouseEvent) {
      if (!menuRef.current?.contains(e.target as Node)) {
        setMenuOpen(false)
      }
    }

    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') setMenuOpen(false)
    }

    document.addEventListener('mousedown', onPointerDown)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('mousedown', onPointerDown)
      document.removeEventListener('keydown', onKey)
    }
  }, [menuOpen])

  return (
    <ToastContext.Provider value={showToast}>
      <AppShell>
        <div
          className={`flex flex-col h-full min-h-0 ${
            decorated ? 'customer-bg' : 'bg-[#fafafa]'
          } md:bg-transparent`}
        >
          <header className="shrink-0 md:bg-white/80 md:backdrop-blur-md md:border-b md:border-black/5">
            <div className="flex items-center justify-between px-4 pt-12 pb-3 md:pt-0 md:pb-0 md:h-16 md:px-8 lg:px-10 max-w-6xl mx-auto w-full">
              <div className="flex items-center gap-6 lg:gap-10 min-w-0">
                <Logo size="sm" />
                <DesktopNav />
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <div className="flex items-center gap-1.5 rounded-full bg-white/90 border border-amber-200/80 pl-2 pr-2.5 py-1 shadow-sm">
                  <Crown
                    className="w-3.5 h-3.5 text-amber-500"
                    fill="currentColor"
                  />
                  <span className="text-xs font-bold text-gray-800">Lv 7</span>
                  <div className="w-8 h-1 rounded-full bg-gray-100 overflow-hidden ml-0.5">
                    <div className="h-full w-3/5 rounded-full bg-amber-400" />
                  </div>
                </div>

                <div className="relative" ref={menuRef}>
                  <button
                    type="button"
                    onClick={() => setMenuOpen((v) => !v)}
                    className="w-9 h-9 rounded-full bg-[#c4a35a] text-white text-xs font-bold flex items-center justify-center shadow-sm ring-offset-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#c4a35a]/50"
                    aria-haspopup="menu"
                    aria-expanded={menuOpen}
                    aria-label="Account menu"
                  >
                    JS
                  </button>

                  {menuOpen && (
                    <div
                      role="menu"
                      className="absolute right-0 top-full mt-2 w-44 rounded-2xl bg-white border border-black/5 shadow-lg shadow-black/10 py-1.5 z-40"
                    >
                      <button
                        type="button"
                        role="menuitem"
                        onClick={() => {
                          setMenuOpen(false)
                          navigate('/account')
                        }}
                        className="w-full flex items-center gap-2.5 px-3.5 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50"
                      >
                        <UserRound className="w-4 h-4 text-gray-400" />
                        Account
                      </button>
                      <button
                        type="button"
                        role="menuitem"
                        onClick={handleLogout}
                        className="w-full flex items-center gap-2.5 px-3.5 py-2.5 text-sm font-medium text-rose-600 hover:bg-rose-50"
                      >
                        <LogOut className="w-4 h-4" />
                        Log out
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </header>

          <div className="flex-1 min-h-0 overflow-y-auto">
            <div className="px-4 pb-6 pt-1 md:px-8 lg:px-10 md:py-8 max-w-6xl mx-auto w-full">
              {children}
            </div>
          </div>

          <BottomNav />

          {toast && (
            <div className="absolute bottom-24 md:bottom-8 left-1/2 -translate-x-1/2 z-20 whitespace-nowrap rounded-full bg-gray-900 px-4 py-2 text-xs font-medium text-white shadow-lg">
              {toast}
            </div>
          )}
        </div>
      </AppShell>
    </ToastContext.Provider>
  )
}
