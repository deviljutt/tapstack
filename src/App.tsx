import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { PlayerLogin } from './pages/PlayerLogin'
import { AdminLogin } from './pages/AdminLogin'
import { ApplyAccount } from './pages/ApplyAccount'
import { Games } from './pages/Games'
import { Earn } from './pages/Earn'
import { DepositMissions } from './pages/DepositMissions'
import { Giveaway } from './pages/Giveaway'
import { Promos } from './pages/Promos'
import { Account } from './pages/Account'
import { VendorDetail } from './pages/VendorDetail'
import { RequireAuth } from './components/RequireAuth'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<PlayerLogin />} />
        <Route path="/admin" element={<AdminLogin />} />
        <Route path="/apply" element={<ApplyAccount />} />

        <Route
          path="/games"
          element={
            <RequireAuth>
              <Games />
            </RequireAuth>
          }
        />
        <Route
          path="/vendors/:id"
          element={
            <RequireAuth>
              <VendorDetail />
            </RequireAuth>
          }
        />
        <Route
          path="/earn"
          element={
            <RequireAuth>
              <Earn />
            </RequireAuth>
          }
        />
        <Route
          path="/earn/missions"
          element={
            <RequireAuth>
              <DepositMissions />
            </RequireAuth>
          }
        />
        <Route
          path="/giveaway"
          element={
            <RequireAuth>
              <Giveaway />
            </RequireAuth>
          }
        />
        <Route
          path="/promos"
          element={
            <RequireAuth>
              <Promos />
            </RequireAuth>
          }
        />
        <Route
          path="/account"
          element={
            <RequireAuth>
              <Account />
            </RequireAuth>
          }
        />

        <Route path="/dashboard" element={<Navigate to="/games" replace />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}
