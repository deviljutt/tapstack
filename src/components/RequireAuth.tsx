import { Navigate, useLocation } from 'react-router-dom'
import { isLoggedIn } from '../auth'
import type { ReactNode } from 'react'

export function RequireAuth({ children }: { children: ReactNode }) {
  const location = useLocation()

  if (!isLoggedIn()) {
    return <Navigate to="/" replace state={{ from: location.pathname }} />
  }

  return children
}
