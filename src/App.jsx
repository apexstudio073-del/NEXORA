import { useState } from 'react'
import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import Shell from './components/Shell'
import Dashboard from './pages/Dashboard'
import Orders from './pages/Orders'
import Reports from './pages/Reports'
import CalendarPage from './pages/CalendarPage'
import Profile from './pages/Profile'
import Settings from './pages/Settings'
import Auth from './pages/Auth'
import Store from './pages/Store'
import Components from './pages/Components'
import NotFound from './pages/NotFound'
import Inventory from './pages/Inventory'

function DemoProtectedRoute({ children }) {
  const [session] = useState(() => {
    try {
      const value = JSON.parse(localStorage.getItem('nexora-session'))
      return value?.signedIn ? value : null
    } catch {
      return null
    }
  })
  return session ? children : <Navigate to="/auth/signin" replace />
}

export default function App() {
  const location = useLocation()
  return (
    <Routes location={location}>
      <Route element={<DemoProtectedRoute><Shell /></DemoProtectedRoute>}>
        <Route index element={<Dashboard />} />
        <Route path="/operations" element={<Navigate to="/" replace />} />
        <Route path="/orders" element={<Orders />} />
        <Route path="/inventory" element={<Inventory />} />
        <Route path="/reports" element={<Reports />} />
        <Route path="/calendar" element={<CalendarPage />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/settings" element={<Settings />} />
        <Route path="/store" element={<Store />} />
        <Route path="/components" element={<Components />} />
      </Route>
      <Route path="/auth/:mode" element={<Auth />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  )
}
