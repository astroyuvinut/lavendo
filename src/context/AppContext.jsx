import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { DEFAULT_ADDRESSES, SEED_NOTIFICATIONS, SEED_ORDERS, SERVICES, TRACKING_STAGES } from '../data'

const AppContext = createContext(null)

let toastSeq = 0

const load = (key, fallback) => {
  try {
    const raw = localStorage.getItem('lavendo:' + key)
    return raw !== null ? JSON.parse(raw) : fallback
  } catch {
    return fallback
  }
}

// useState that mirrors itself into localStorage so refreshes keep session state
function usePersisted(key, initial) {
  const [state, setState] = useState(() => load(key, initial))
  useEffect(() => {
    try {
      localStorage.setItem('lavendo:' + key, JSON.stringify(state))
    } catch {
      /* storage unavailable (private mode) — run in-memory */
    }
  }, [key, state])
  return [state, setState]
}

export function AppProvider({ children }) {
  const [user, setUser] = usePersisted('user', null) // { name, phone, email }
  const [cart, setCart] = usePersisted('cart', {}) // { serviceId: qty }
  const [addresses, setAddresses] = usePersisted('addresses', DEFAULT_ADDRESSES)
  const [checkout, setCheckout] = usePersisted('checkout', { addressId: 'addr-1', date: null, slotId: null, note: '', payment: 'upi' })
  const [orders, setOrders] = usePersisted('orders', SEED_ORDERS)
  const [notifications, setNotifications] = usePersisted('notifications', SEED_NOTIFICATIONS)
  const [toasts, setToasts] = useState([])

  const pushToast = useCallback((message, tone = 'success') => {
    const id = ++toastSeq
    setToasts((t) => [...t, { id, message, tone }])
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 3800)
  }, [])

  const dismissToast = useCallback((id) => setToasts((t) => t.filter((x) => x.id !== id)), [])

  const setQty = useCallback((serviceId, qty) => {
    setCart((c) => {
      const next = { ...c }
      if (qty <= 0) delete next[serviceId]
      else next[serviceId] = Math.min(qty, 200)
      return next
    })
  }, [])

  const cartItems = useMemo(
    () =>
      Object.entries(cart)
        .map(([serviceId, qty]) => ({ service: SERVICES.find((s) => s.id === serviceId), qty }))
        .filter((i) => i.service && i.qty > 0),
    [cart]
  )
  const cartCount = useMemo(() => cartItems.reduce((n, i) => n + i.qty, 0), [cartItems])
  const cartTotal = useMemo(() => cartItems.reduce((n, i) => n + i.qty * i.service.price, 0), [cartItems])

  /* Coupon — FRESH15: 15% off the Dry Wash portion when it's ₹300+ */
  const [coupon, setCoupon] = usePersisted('coupon', '')
  const dryWashSub = useMemo(
    () => cartItems.filter((i) => i.service.id === 'dry-wash').reduce((n, i) => n + i.qty * i.service.price, 0),
    [cartItems]
  )
  const discount = coupon === 'FRESH15' && dryWashSub >= 300 ? Math.round(dryWashSub * 0.15) : 0
  const payable = cartTotal - discount

  const applyCoupon = useCallback(
    (code) => {
      const c = code.trim().toUpperCase()
      if (c !== 'FRESH15') return { ok: false, error: 'That code is not valid.' }
      if (dryWashSub < 300) return { ok: false, error: 'FRESH15 needs a Dry Wash order of ₹300 or more.' }
      setCoupon(c)
      return { ok: true }
    },
    [dryWashSub, setCoupon]
  )
  const removeCoupon = useCallback(() => setCoupon(''), [setCoupon])

  const notify = useCallback(
    (title, body, type = 'order') => {
      setNotifications((n) => [
        { id: 'n' + Date.now() + Math.random().toString(36).slice(2, 6), type, title, body, at: new Date().toISOString(), read: false },
        ...n,
      ])
    },
    [setNotifications]
  )

  const placeOrder = useCallback(() => {
    const id = 'LVD-' + Math.floor(2500 + Math.random() * 900)
    const address = addresses.find((a) => a.id === checkout.addressId) ?? addresses[0]
    const order = {
      id,
      placedAt: new Date().toISOString(),
      items: cartItems.map((i) => ({ serviceId: i.service.id, qty: i.qty })),
      total: payable,
      discount,
      coupon: discount > 0 ? coupon : undefined,
      status: 'picked-up',
      address,
      slot: { date: checkout.date, slotId: checkout.slotId },
      payment: checkout.payment,
      note: checkout.note,
      active: true,
    }
    setOrders((o) => [order, ...o.map((x) => ({ ...x, active: false }))])
    setCart({})
    setCoupon('')
    notify(`Pickup confirmed for ${id}`, 'Our partner will arrive in your selected slot. We will text you on the way.')
    return order
  }, [addresses, cartItems, payable, discount, coupon, checkout, setOrders, setCart, setCoupon, notify])

  /* Demo realism: the active order advances one stage every 40s until delivered */
  useEffect(() => {
    const t = setInterval(() => {
      let advanced = null
      setOrders((prev) => {
        const idx = prev.findIndex((o) => o.active && o.status !== 'delivered')
        if (idx < 0) return prev
        const order = prev[idx]
        const stageIdx = TRACKING_STAGES.findIndex((s) => s.id === order.status)
        const nextStage = TRACKING_STAGES[stageIdx + 1]
        if (!nextStage) return prev
        advanced = { id: order.id, stage: nextStage }
        const next = [...prev]
        next[idx] = { ...order, status: nextStage.id, active: nextStage.id !== 'delivered' ? true : order.active }
        return next
      })
      if (advanced) {
        notify(`Order ${advanced.id}: ${advanced.stage.label}`, advanced.stage.detail)
      }
    }, 40000)
    return () => clearInterval(t)
  }, [setOrders, notify])

  const addAddress = useCallback((addr) => {
    const id = 'addr-' + Date.now()
    setAddresses((a) => [...a, { ...addr, id, default: false }])
    return id
  }, [])

  const rateOrder = useCallback((orderId, rating) => {
    setOrders((o) => o.map((x) => (x.id === orderId ? { ...x, rating } : x)))
  }, [])

  const markAllRead = useCallback(() => {
    setNotifications((n) => n.map((x) => ({ ...x, read: true })))
  }, [])
  const markRead = useCallback((id) => {
    setNotifications((n) => n.map((x) => (x.id === id ? { ...x, read: true } : x)))
  }, [])

  const value = {
    user, setUser,
    cart, setQty, cartItems, cartCount, cartTotal, clearCart: () => setCart({}),
    coupon, discount, payable, applyCoupon, removeCoupon,
    addresses, addAddress,
    checkout, setCheckout,
    orders, placeOrder, rateOrder,
    notifications, markAllRead, markRead,
    toasts, pushToast, dismissToast,
  }

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

export const useApp = () => {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useApp must be used within AppProvider')
  return ctx
}
