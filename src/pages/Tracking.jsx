import { useParams, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Phone, PackageSearch, WashingMachine, ChevronLeft, LifeBuoy } from 'lucide-react'
import { Button, Card, Badge, EmptyState, PageHeading, statusTone } from '../components/ui'
import { useApp } from '../context/AppContext'
import { TRACKING_STAGES, inr, formatDate, serviceById } from '../data'

export default function Tracking() {
  const { orderId } = useParams()
  const { orders, pushToast } = useApp()
  const order = orders.find((o) => o.id === orderId)

  if (!order) {
    return (
      <EmptyState
        icon={PackageSearch}
        title="Order not found"
        body="We couldn't find that order in your account."
        action={<Button to="/app/history">View order history</Button>}
      />
    )
  }

  const currentIdx = TRACKING_STAGES.findIndex((s) => s.id === order.status)
  const progress = currentIdx / (TRACKING_STAGES.length - 1)

  return (
    <div>
      <Link
        to="/app/history"
        className="mb-4 inline-flex items-center gap-1 text-sm font-semibold text-ink-500 hover:text-ink-900"
      >
        <ChevronLeft className="size-4" /> All orders
      </Link>
      <PageHeading
        title={`Order ${order.id}`}
        sub={`Placed ${formatDate(order.placedAt, { weekday: 'short' })} · ${order.items
          .map((i) => `${i.qty} × ${serviceById(i.serviceId).name}`)
          .join(' · ')}`}
        right={
          <Badge tone={statusTone(order.status)} dot={order.status !== 'delivered'} className="!text-sm">
            {TRACKING_STAGES[currentIdx]?.label}
          </Badge>
        }
      />

      <div className="grid gap-6 lg:grid-cols-5">
        {/* Stepper */}
        <Card className="p-6 sm:p-8 lg:col-span-3">
          <ol className="relative" aria-label="Order progress">
            {/* Track line */}
            <span aria-hidden="true" className="absolute bottom-5 left-[19px] top-5 w-0.5 rounded bg-ink-100" />
            <motion.span
              aria-hidden="true"
              initial={{ scaleY: 0 }}
              animate={{ scaleY: progress }}
              transition={{ duration: 1, ease: [0.21, 0.65, 0.36, 1] }}
              style={{ transformOrigin: 'top' }}
              className="absolute bottom-5 left-[19px] top-5 w-0.5 rounded bg-primary-500"
            />
            {TRACKING_STAGES.map((s, i) => {
              const done = i < currentIdx
              const active = i === currentIdx
              return (
                <li key={s.id} className="relative flex gap-4 pb-8 last:pb-0">
                  <motion.span
                    initial={{ scale: 0.6, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ delay: 0.15 + i * 0.1 }}
                    className={`relative z-10 grid size-10 shrink-0 place-items-center rounded-full transition-colors ${
                      active
                        ? 'bg-primary-600 text-white shadow-glow'
                        : done
                          ? 'bg-primary-100 text-primary-700'
                          : 'bg-ink-100 text-ink-400'
                    }`}
                  >
                    <s.icon className="size-4.5" />
                    {active && order.status !== 'delivered' && (
                      <span
                        aria-hidden="true"
                        className="absolute inset-0 animate-ping rounded-full bg-primary-400/40"
                      />
                    )}
                  </motion.span>
                  <div className="pt-1">
                    <p className={`font-bold ${active ? 'text-primary-700' : done ? 'text-ink-800' : 'text-ink-400'}`}>
                      {s.label}
                      {active && <span className="ml-2 text-xs font-semibold text-primary-500">Now</span>}
                    </p>
                    <p className={`mt-0.5 text-sm leading-relaxed ${done || active ? 'text-ink-500' : 'text-ink-300'}`}>
                      {s.detail}
                    </p>
                  </div>
                </li>
              )
            })}
          </ol>
        </Card>

        <div className="space-y-5 lg:col-span-2">
          {/* Facility card */}
          <Card className="p-6">
            <div className="flex items-center gap-3">
              <span className="grid size-11 place-items-center rounded-xl bg-sky-50 text-sky-600">
                <WashingMachine className="size-5" />
              </span>
              <div>
                <h2 className="font-bold text-ink-900">Lavendo Facility #1</h2>
                <p className="text-sm text-ink-400">Industrial Estate, Kakinada</p>
              </div>
            </div>
            <p className="mt-4 rounded-xl bg-ink-50 p-3 text-xs leading-relaxed text-ink-500">
              Your order is batched across our <span className="font-bold text-ink-700">10 washing machines</span>,
              each handling <span className="font-bold text-ink-700">100 pairs per cycle</span> — so it never waits in a queue.
            </p>
          </Card>

          {/* Delivery partner */}
          <Card className="p-6">
            <h2 className="text-sm font-bold uppercase tracking-wide text-ink-400">Delivery partner</h2>
            <div className="mt-3 flex items-center gap-3">
              <span className="grid size-11 place-items-center rounded-full bg-primary-100 font-display font-bold text-primary-700">
                R
              </span>
              <div className="flex-1">
                <p className="font-bold text-ink-900">Ravi Kumar</p>
                <p className="text-sm text-ink-400">Pickup & delivery</p>
              </div>
              <Button
                variant="secondary"
                size="sm"
                aria-label="Call delivery partner"
                onClick={() => pushToast('Calling is available in the mobile app.', 'info')}
              >
                <Phone className="size-4" /> Call
              </Button>
            </div>
          </Card>

          {/* Order meta */}
          <Card className="p-6">
            <dl className="space-y-3 text-sm">
              <div className="flex justify-between">
                <dt className="text-ink-500">Amount paid</dt>
                <dd className="font-bold tabular-nums text-ink-900">{inr(order.total)}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-ink-500">Deliver to</dt>
                <dd className="max-w-[60%] text-right font-semibold text-ink-800">{order.address.label}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-ink-500">Payment</dt>
                <dd className="font-semibold uppercase text-ink-800">{order.payment}</dd>
              </div>
            </dl>
            <Button to="/app/support" variant="ghost" size="sm" className="mt-4 w-full">
              <LifeBuoy className="size-4" /> Need help with this order?
            </Button>
          </Card>
        </div>
      </div>
    </div>
  )
}
