import { useParams, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Check, PackageSearch, Home, CalendarClock, MapPin } from 'lucide-react'
import { Button, Card, EmptyState } from '../components/ui'
import { useApp } from '../context/AppContext'
import { TIME_SLOTS, inr, formatDate, serviceById } from '../data'

export default function Confirmation() {
  const { orderId } = useParams()
  const { orders } = useApp()
  const order = orders.find((o) => o.id === orderId)

  if (!order) {
    return (
      <EmptyState
        icon={PackageSearch}
        title="Order not found"
        body="We couldn't find that order. It may belong to another account."
        action={<Button to="/app">Go home</Button>}
      />
    )
  }

  const slot = TIME_SLOTS.find((s) => s.id === order.slot.slotId)
  const delivery = new Date(order.slot.date || order.placedAt)
  delivery.setDate(delivery.getDate() + 2)

  return (
    <div className="mx-auto max-w-lg text-center">
      {/* Success illustration */}
      <motion.div
        initial={{ scale: 0.5, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 260, damping: 18 }}
        className="relative mx-auto mt-4 grid size-24 place-items-center"
      >
        <motion.span
          aria-hidden="true"
          initial={{ scale: 0 }}
          animate={{ scale: [0, 1.4, 1] }}
          transition={{ delay: 0.15, duration: 0.6 }}
          className="absolute inset-0 rounded-full bg-emerald-100"
        />
        <motion.span
          aria-hidden="true"
          animate={{ scale: [1, 1.15, 1], opacity: [0.4, 0.15, 0.4] }}
          transition={{ repeat: Infinity, duration: 2.4, ease: 'easeInOut' }}
          className="absolute -inset-3 rounded-full bg-emerald-50"
        />
        <span className="relative grid size-16 place-items-center rounded-full bg-emerald-500 text-white shadow-float">
          <motion.span
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            <Check className="size-8" strokeWidth={3} />
          </motion.span>
        </span>
      </motion.div>

      <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }}>
        <h1 className="mt-6 text-2xl font-bold tracking-tight sm:text-3xl">Order confirmed!</h1>
        <p className="mt-2 text-ink-500">
          Your pickup is booked. We'll text you when our partner is on the way.
        </p>

        <Card className="mt-8 p-6 text-left">
          <div className="flex items-center justify-between border-b border-dashed border-ink-200 pb-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-ink-400">Order ID</p>
              <p className="font-display text-lg font-extrabold text-ink-900">{order.id}</p>
            </div>
            <div className="text-right">
              <p className="text-xs font-semibold uppercase tracking-wide text-ink-400">Amount</p>
              <p className="font-display text-lg font-extrabold text-primary-700">{inr(order.total)}</p>
              {order.discount > 0 && (
                <p className="text-xs font-semibold text-emerald-600">{order.coupon} · saved {inr(order.discount)}</p>
              )}
            </div>
          </div>
          <ul className="mt-4 space-y-3 text-sm">
            <li className="flex items-center gap-3 text-ink-600">
              <CalendarClock className="size-4 shrink-0 text-primary-600" />
              Pickup {order.slot.date ? formatDate(order.slot.date, { weekday: 'long' }) : 'soon'}
              {slot ? `, ${slot.window}` : ''}
            </li>
            <li className="flex items-center gap-3 text-ink-600">
              <MapPin className="size-4 shrink-0 text-primary-600" />
              {order.address.label} — {order.address.line}
            </li>
            <li className="flex items-center gap-3 text-ink-600">
              <PackageSearch className="size-4 shrink-0 text-primary-600" />
              {order.items.map((i) => `${i.qty} × ${serviceById(i.serviceId).name}`).join(' · ')}
            </li>
          </ul>
          <p className="mt-4 rounded-xl bg-primary-50 p-3 text-xs font-medium leading-relaxed text-primary-800">
            Estimated delivery by <span className="font-bold">{formatDate(delivery.toISOString(), { weekday: 'long' })}</span> — track every stage live.
          </p>
        </Card>

        <div className="mt-8 grid grid-cols-2 gap-3">
          <Button to="/app" variant="secondary" size="lg">
            <Home className="size-4" /> Home
          </Button>
          <Button to={`/app/track/${order.id}`} size="lg">
            Track order
          </Button>
        </div>
        <p className="mt-6 text-sm text-ink-400">
          A receipt has been sent to your email.{' '}
          <Link to="/app/support" className="font-semibold text-primary-700 hover:text-primary-600">Need help?</Link>
        </p>
      </motion.div>
    </div>
  )
}
