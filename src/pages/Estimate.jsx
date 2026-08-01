import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, animate } from 'framer-motion'
import { ArrowLeft, ArrowRight, ReceiptText, BadgeCheck } from 'lucide-react'
import CheckoutSteps from '../components/CheckoutSteps'
import { Button, Card, PageHeading, EmptyState, Reveal } from '../components/ui'
import { useApp } from '../context/AppContext'
import { inr } from '../data'

function AnimatedTotal({ value }) {
  const [display, setDisplay] = useState(0)
  useEffect(() => {
    const controls = animate(0, value, {
      duration: 0.8,
      ease: [0.21, 0.65, 0.36, 1],
      onUpdate: (v) => setDisplay(Math.round(v)),
    })
    return () => controls.stop()
  }, [value])
  return <span className="tabular-nums">{inr(display)}</span>
}

export default function Estimate() {
  const { cartItems, cartCount, cartTotal } = useApp()
  const navigate = useNavigate()

  if (cartItems.length === 0) {
    return (
      <div>
        <CheckoutSteps />
        <EmptyState
          icon={ReceiptText}
          title="Nothing to estimate yet"
          body="Add a few pairs first and we'll price them instantly — no surprises later."
          action={<Button to="/app/services">Start an order</Button>}
        />
      </div>
    )
  }

  return (
    <div>
      <CheckoutSteps />
      <PageHeading title="Price estimate" sub="This is exactly what you'll pay — no hidden charges added later." />

      <div className="grid gap-6 lg:grid-cols-5">
        <Reveal className="lg:col-span-3" y={12}>
          <Card className="divide-y divide-ink-100 p-6">
            {cartItems.map(({ service, qty }) => (
              <div key={service.id} className="flex items-center gap-4 py-4 first:pt-0 last:pb-0">
                <span className={`grid size-10 shrink-0 place-items-center rounded-xl ${service.tint}`}>
                  <service.icon className="size-5" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="font-semibold text-ink-900">{service.name}</p>
                  <p className="text-sm text-ink-400">
                    {qty} pair{qty > 1 ? 's' : ''} × {inr(service.price)}
                  </p>
                </div>
                <p className="font-display font-bold tabular-nums text-ink-900">{inr(qty * service.price)}</p>
              </div>
            ))}
          </Card>
        </Reveal>

        <Reveal className="lg:col-span-2" delay={0.08} y={12}>
          <Card className="p-6">
            <h2 className="text-base font-bold">Summary</h2>
            <dl className="mt-4 space-y-3 text-sm">
              <div className="flex justify-between">
                <dt className="text-ink-500">Items ({cartCount} pairs)</dt>
                <dd className="font-semibold tabular-nums text-ink-800">{inr(cartTotal)}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-ink-500">Pickup & delivery</dt>
                <dd className="font-semibold text-emerald-600">Free</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-ink-500">Taxes</dt>
                <dd className="font-semibold text-ink-800">Included</dd>
              </div>
            </dl>
            <div className="mt-5 flex items-baseline justify-between border-t border-dashed border-ink-200 pt-5">
              <span className="font-bold text-ink-900">Estimated total</span>
              <motion.span
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.2, duration: 0.3 }}
                className="font-display text-3xl font-extrabold text-primary-700"
              >
                <AnimatedTotal value={cartTotal} />
              </motion.span>
            </div>
            <p className="mt-4 flex items-start gap-2 rounded-xl bg-emerald-50 p-3 text-xs leading-relaxed text-emerald-800">
              <BadgeCheck className="mt-0.5 size-4 shrink-0" />
              Price locked. The amount above is final — weighed and verified at pickup.
            </p>
            <div className="mt-6 grid grid-cols-2 gap-3">
              <Button variant="secondary" onClick={() => navigate('/app/items')}>
                <ArrowLeft className="size-4" /> Edit items
              </Button>
              <Button onClick={() => navigate('/app/pickup')}>
                Continue <ArrowRight className="size-4" />
              </Button>
            </div>
          </Card>
        </Reveal>
      </div>
    </div>
  )
}
