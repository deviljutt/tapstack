import type { ReactNode } from 'react'

type AppShellProps = {
  children: ReactNode
  className?: string
  /** When true, page scrolls with the document instead of locking to viewport height */
  scrollable?: boolean
}

export function AppShell({
  children,
  className = '',
  scrollable = false,
}: AppShellProps) {
  return (
    <div
      className={`app-shell ${scrollable ? 'app-shell--scroll' : ''} ${className}`}
    >
      <div className="app-frame">{children}</div>
    </div>
  )
}
