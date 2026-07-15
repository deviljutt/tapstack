import { NavLink, useLocation } from 'react-router-dom'
import {
  Gamepad2,
  Zap,
  Ticket,
  Gift,
  Landmark,
  type LucideIcon,
} from 'lucide-react'

export const customerTabs: {
  id: string
  label: string
  to: string
  icon: LucideIcon
  accent?: string
}[] = [
  { id: 'games', label: 'Games', to: '/games', icon: Gamepad2 },
  { id: 'earn', label: 'Earn', to: '/earn', icon: Zap },
  {
    id: 'giveaway',
    label: 'Giveaway',
    to: '/giveaway',
    icon: Ticket,
    accent: 'text-[#e11d48]',
  },
  { id: 'promos', label: 'Promos', to: '/promos', icon: Gift },
  { id: 'account', label: 'Account', to: '/account', icon: Landmark },
]

function tabIsActive(tabTo: string, pathname: string) {
  if (tabTo === '/games') {
    return pathname === '/games' || pathname.startsWith('/vendors/')
  }
  if (tabTo === '/earn') {
    return pathname === '/earn' || pathname.startsWith('/earn/')
  }
  return pathname === tabTo || pathname.startsWith(`${tabTo}/`)
}

export function BottomNav() {
  const { pathname } = useLocation()

  return (
    <nav className="shrink-0 border-t border-gray-100 bg-white px-2 pt-2 pb-[max(1.25rem,env(safe-area-inset-bottom))] md:hidden">
      <div className="flex items-end justify-between">
        {customerTabs.map((tab) => {
          const Icon = tab.icon
          const isActive = tabIsActive(tab.to, pathname)
          return (
            <NavLink
              key={tab.id}
              to={tab.to}
              className={`flex-1 flex flex-col items-center gap-0.5 py-1 ${
                isActive
                  ? tab.accent || 'text-tap-green-bright'
                  : 'text-gray-400'
              }`}
            >
              <Icon
                className="w-[22px] h-[22px]"
                strokeWidth={isActive ? 2.25 : 1.75}
              />
              <span className="text-[10px] font-medium">{tab.label}</span>
              {isActive && (
                <span
                  className={`w-1 h-1 rounded-full ${
                    tab.accent ? 'bg-[#e11d48]' : 'bg-tap-green-bright'
                  }`}
                />
              )}
            </NavLink>
          )
        })}
      </div>
    </nav>
  )
}

export function DesktopNav() {
  const { pathname } = useLocation()

  return (
    <nav className="hidden md:flex items-center gap-1">
      {customerTabs.map((tab) => {
        const Icon = tab.icon
        const isActive = tabIsActive(tab.to, pathname)
        return (
          <NavLink
            key={tab.id}
            to={tab.to}
            className={`inline-flex items-center gap-2 rounded-xl px-3.5 py-2 text-sm font-semibold transition ${
              isActive
                ? 'bg-[#eef7e0] text-tap-green'
                : 'text-gray-500 hover:bg-gray-100 hover:text-gray-800'
            }`}
          >
            <Icon className="w-4 h-4" strokeWidth={isActive ? 2.25 : 1.75} />
            {tab.label}
          </NavLink>
        )
      })}
    </nav>
  )
}
