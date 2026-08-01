import { Navigate, NavLink, Outlet, useNavigate } from 'react-router-dom'
import { useState } from 'react'
import {
  LayoutGrid, WashingMachine, History as HistoryIcon, User, Bell, LifeBuoy, LogOut, ShoppingBasket,
} from 'lucide-react'
import { Logo, Modal, Button } from './ui'
import { useApp } from '../context/AppContext'

const NAV = [
  { to: '/app', label: 'Home', icon: LayoutGrid, end: true },
  { to: '/app/services', label: 'New Order', icon: WashingMachine },
  { to: '/app/history', label: 'Orders', icon: HistoryIcon },
  { to: '/app/notifications', label: 'Alerts', icon: Bell },
  { to: '/app/profile', label: 'Profile', icon: User },
]

function NavItem({ to, label, icon: Icon, end, badge }) {
  return (
    <NavLink
      to={to}
      end={end}
      className={({ isActive }) =>
        `group relative flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-semibold transition-colors duration-150 ${
          isActive ? 'bg-primary-50 text-primary-700' : 'text-ink-500 hover:bg-ink-100 hover:text-ink-800'
        }`
      }
    >
      <Icon className="size-5 shrink-0" />
      <span>{label}</span>
      {badge > 0 && (
        <span className="ml-auto grid min-w-5 place-items-center rounded-full bg-accent-400 px-1.5 text-[11px] font-bold text-ink-900">
          {badge}
        </span>
      )}
    </NavLink>
  )
}

export default function AppShell() {
  const { user, setUser, notifications, cartCount, pushToast } = useApp()
  const [logoutOpen, setLogoutOpen] = useState(false)
  const navigate = useNavigate()
  const unread = notifications.filter((n) => !n.read).length

  // /app requires a signed-in session
  if (!user) return <Navigate to="/auth" replace />

  const logout = () => {
    setLogoutOpen(false)
    setUser(null)
    pushToast('You have been signed out. See you soon!', 'info')
    navigate('/')
  }

  return (
    <div className="min-h-dvh lg:flex">
      {/* Desktop sidebar */}
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-64 flex-col border-r border-ink-200/70 bg-white px-4 py-6 lg:flex">
        <NavLink to="/app" aria-label="Lavendo home">
          <Logo className="px-2" />
        </NavLink>
        <nav className="mt-8 flex flex-1 flex-col gap-1" aria-label="Main">
          {NAV.map((n) => (
            <NavItem key={n.to} {...n} badge={n.label === 'Alerts' ? unread : 0} />
          ))}
          <NavItem to="/app/support" label="Help & Support" icon={LifeBuoy} />
          <div className="flex-1" />
          <button
            onClick={() => setLogoutOpen(true)}
            className="flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-semibold text-ink-500 transition-colors hover:bg-rose-50 hover:text-rose-600"
          >
            <LogOut className="size-5" />
            Log out
          </button>
        </nav>
        <div className="mt-4 rounded-xl bg-ink-50 p-3">
          <p className="truncate text-sm font-bold text-ink-800">{user?.name ?? 'Guest'}</p>
          <p className="truncate text-xs text-ink-400">{user?.phone ?? ''}</p>
        </div>
      </aside>

      {/* Mobile top bar */}
      <header className="sticky top-0 z-40 flex h-14 items-center justify-between border-b border-ink-200/70 bg-white/85 px-4 backdrop-blur-md lg:hidden">
        <NavLink to="/app" aria-label="Lavendo home">
          <Logo />
        </NavLink>
        <div className="flex items-center gap-1">
          <NavLink
            to="/app/items"
            aria-label="Basket"
            className="relative grid size-10 place-items-center rounded-xl text-ink-500 hover:bg-ink-100"
          >
            <ShoppingBasket className="size-5" />
            {cartCount > 0 && (
              <span className="absolute right-1 top-1 grid min-w-4 place-items-center rounded-full bg-accent-400 px-1 text-[10px] font-bold text-ink-900">
                {cartCount}
              </span>
            )}
          </NavLink>
          <NavLink
            to="/app/support"
            aria-label="Help and support"
            className="grid size-10 place-items-center rounded-xl text-ink-500 hover:bg-ink-100"
          >
            <LifeBuoy className="size-5" />
          </NavLink>
        </div>
      </header>

      {/* Main content */}
      <main className="min-w-0 flex-1 pb-24 lg:ml-64 lg:pb-10">
        <div className="mx-auto w-full max-w-5xl px-4 py-6 sm:px-6 lg:px-10 lg:py-10">
          <Outlet />
        </div>
      </main>

      {/* Mobile bottom nav */}
      <nav
        className="fixed inset-x-0 bottom-0 z-40 border-t border-ink-200/70 bg-white/90 backdrop-blur-md lg:hidden"
        aria-label="Main"
      >
        <div className="mx-auto grid max-w-md grid-cols-5">
          {NAV.map(({ to, label, icon: Icon, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={({ isActive }) =>
                `relative flex flex-col items-center gap-1 py-2.5 text-[11px] font-semibold transition-colors ${
                  isActive ? 'text-primary-700' : 'text-ink-400 hover:text-ink-700'
                }`
              }
            >
              <Icon className="size-5" />
              {label}
              {label === 'Alerts' && unread > 0 && (
                <span className="absolute right-1/4 top-1.5 size-2 rounded-full bg-accent-400" />
              )}
            </NavLink>
          ))}
        </div>
      </nav>

      <Modal
        open={logoutOpen}
        onClose={() => setLogoutOpen(false)}
        title="Log out of Lavendo?"
        footer={
          <>
            <Button variant="secondary" size="sm" onClick={() => setLogoutOpen(false)}>
              Stay signed in
            </Button>
            <Button variant="danger" size="sm" onClick={logout}>
              Log out
            </Button>
          </>
        }
      >
        Your basket and preferences are saved to your account. You can sign back in anytime with your mobile number.
      </Modal>
    </div>
  )
}
