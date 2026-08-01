import { Routes, Route, Navigate, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import AppShell from './components/AppShell'
import Splash from './components/Splash'
import { ToastHost } from './components/ui'
import Landing from './pages/Landing'
import Onboarding from './pages/Onboarding'
import Auth from './pages/Auth'
import Dashboard from './pages/Dashboard'
import Services from './pages/Services'
import AddItems from './pages/AddItems'
import Estimate from './pages/Estimate'
import Pickup from './pages/Pickup'
import Summary from './pages/Summary'
import Payment from './pages/Payment'
import Confirmation from './pages/Confirmation'
import Tracking from './pages/Tracking'
import History from './pages/History'
import Profile from './pages/Profile'
import Notifications from './pages/Notifications'
import Support from './pages/Support'
import Review from './pages/Review'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo({ top: 0 })
  }, [pathname])
  return null
}

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Splash />
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/onboarding" element={<Onboarding />} />
        <Route path="/auth" element={<Auth />} />
        <Route path="/app" element={<AppShell />}>
          <Route index element={<Dashboard />} />
          <Route path="services" element={<Services />} />
          <Route path="items" element={<AddItems />} />
          <Route path="estimate" element={<Estimate />} />
          <Route path="pickup" element={<Pickup />} />
          <Route path="summary" element={<Summary />} />
          <Route path="payment" element={<Payment />} />
          <Route path="confirmed/:orderId" element={<Confirmation />} />
          <Route path="track/:orderId" element={<Tracking />} />
          <Route path="history" element={<History />} />
          <Route path="profile" element={<Profile />} />
          <Route path="notifications" element={<Notifications />} />
          <Route path="support" element={<Support />} />
          <Route path="review/:orderId" element={<Review />} />
        </Route>
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <ToastHost />
    </>
  )
}
