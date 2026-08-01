import { useNavigate } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowLeft, ArrowRight, ShoppingBasket } from 'lucide-react'
import CheckoutSteps from '../components/CheckoutSteps'
import { Button, Card, PageHeading, StepperInput, EmptyState, Reveal } from '../components/ui'
import { useApp } from '../context/AppContext'
import { SERVICES, inr } from '../data'

export default function AddItems() {
  const { cart, setQty, cartCount, cartTotal } = useApp()
  const navigate = useNavigate()
  const activeServices = SERVICES.filter((s) => cart[s.id] !== undefined)

  if (activeServices.length === 0) {
    return (
      <div>
        <CheckoutSteps />
        <EmptyState
          icon={ShoppingBasket}
          title="No services selected yet"
          body="Head back one step and pick at least one service — then set how many pairs you'd like us to collect."
          action={<Button to="/app/services">Choose services</Button>}
        />
      </div>
    )
  }

  return (
    <div>
      <CheckoutSteps />
      <PageHeading
        title="How many pairs?"
        sub="Count in pairs — a shirt + trousers, a kurti set, or any two-piece counts as one pair."
      />

      <div className="space-y-4">
        {activeServices.map((s, i) => (
          <Reveal key={s.id} delay={i * 0.05} y={10}>
            <Card className="flex flex-wrap items-center gap-4 p-5">
              <span className={`grid size-12 shrink-0 place-items-center rounded-2xl ${s.tint}`}>
                <s.icon className="size-6" />
              </span>
              <div className="min-w-0 flex-1">
                <h2 className="font-bold text-ink-900">{s.name}</h2>
                <p className="text-sm text-ink-400">{inr(s.price)} / {s.unit}</p>
              </div>
              <div className="flex items-center gap-4">
                <StepperInput
                  label={`${s.name} pairs`}
                  value={cart[s.id] ?? 0}
                  onChange={(v) => setQty(s.id, v)}
                />
                <span className="w-20 text-right font-display text-base font-bold tabular-nums text-ink-900">
                  {inr((cart[s.id] ?? 0) * s.price)}
                </span>
              </div>
            </Card>
          </Reveal>
        ))}
      </div>

      {/* Sticky running total */}
      <div className="sticky bottom-20 z-30 mt-8 lg:bottom-6">
        <Card className="flex flex-wrap items-center justify-between gap-4 bg-white/90 p-4 backdrop-blur-md sm:p-5">
          <div className="flex items-center gap-3">
            <span className="grid size-10 place-items-center rounded-xl bg-primary-50 text-primary-600">
              <ShoppingBasket className="size-5" />
            </span>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-ink-400">Running total</p>
              <p className="text-sm font-medium text-ink-600" aria-live="polite">
                <AnimatedNumber value={cartCount} /> pair{cartCount === 1 ? '' : 's'} ·{' '}
                <span className="font-bold text-ink-900">{inr(cartTotal)}</span>
              </p>
            </div>
          </div>
          <div className="flex gap-3">
            <Button variant="secondary" onClick={() => navigate('/app/services')}>
              <ArrowLeft className="size-4" /> Back
            </Button>
            <Button disabled={cartCount === 0} onClick={() => navigate('/app/estimate')}>
              View estimate <ArrowRight className="size-4" />
            </Button>
          </div>
        </Card>
      </div>
    </div>
  )
}

function AnimatedNumber({ value }) {
  return (
    <AnimatePresence mode="popLayout" initial={false}>
      <motion.span
        key={value}
        initial={{ y: -10, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 10, opacity: 0 }}
        transition={{ duration: 0.15 }}
        className="inline-block font-bold tabular-nums text-ink-900"
      >
        {value}
      </motion.span>
    </AnimatePresence>
  )
}
