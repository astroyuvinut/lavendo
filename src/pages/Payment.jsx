import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  ArrowLeft, Loader2, Lock, ShieldCheck, CreditCard, Smartphone, Landmark, Wallet, Banknote, ShoppingBasket,
} from 'lucide-react'
import CheckoutSteps from '../components/CheckoutSteps'
import { Button, Card, PageHeading, EmptyState, Reveal } from '../components/ui'
import { useApp } from '../context/AppContext'
import { PAYMENT_METHODS, inr } from '../data'

const METHOD_ICONS = {
  upi: Smartphone,
  card: CreditCard,
  netbanking: Landmark,
  wallet: Wallet,
  cod: Banknote,
}

export default function Payment() {
  const { cartItems, cartCount, cartTotal, discount, payable, checkout, setCheckout, placeOrder, pushToast } = useApp()
  const navigate = useNavigate()
  const [paying, setPaying] = useState(false)

  if (cartItems.length === 0) {
    return (
      <div>
        <CheckoutSteps />
        <EmptyState
          icon={ShoppingBasket}
          title="Nothing to pay for"
          body="Your basket is empty. Build an order first, then come back to pay."
          action={<Button to="/app/services">Start an order</Button>}
        />
      </div>
    )
  }

  const pay = () => {
    setPaying(true)
    setTimeout(() => {
      const order = placeOrder()
      pushToast(checkout.payment === 'cod' ? 'Order placed — pay on delivery.' : 'Payment successful!')
      navigate(`/app/confirmed/${order.id}`)
    }, 1600)
  }

  return (
    <div>
      <CheckoutSteps />
      <PageHeading title="Payment" sub="Choose how you'd like to pay. All online payments are encrypted." />

      <div className="grid gap-6 lg:grid-cols-5">
        <Reveal className="lg:col-span-3" y={10}>
          <div className="space-y-3" role="radiogroup" aria-label="Payment method">
            {PAYMENT_METHODS.map((m) => {
              const Icon = METHOD_ICONS[m.id]
              const selected = checkout.payment === m.id
              return (
                <button
                  key={m.id}
                  role="radio"
                  aria-checked={selected}
                  onClick={() => setCheckout({ ...checkout, payment: m.id })}
                  className={`flex w-full items-center gap-4 rounded-2xl bg-white p-4 text-left shadow-card transition-all duration-200 hover:shadow-card-hover ${
                    selected ? 'ring-2 ring-primary-500' : 'ring-1 ring-ink-900/5'
                  }`}
                >
                  <span
                    className={`grid size-11 place-items-center rounded-xl transition-colors ${
                      selected ? 'bg-primary-600 text-white' : 'bg-ink-100 text-ink-500'
                    }`}
                  >
                    <Icon className="size-5" />
                  </span>
                  <span className="flex-1">
                    <span className="block font-bold text-ink-900">{m.label}</span>
                    <span className="block text-sm text-ink-400">{m.hint}</span>
                  </span>
                  <span
                    aria-hidden="true"
                    className={`grid size-5 place-items-center rounded-full border-2 transition-colors ${
                      selected ? 'border-primary-600' : 'border-ink-300'
                    }`}
                  >
                    {selected && <span className="size-2.5 rounded-full bg-primary-600" />}
                  </span>
                </button>
              )
            })}
          </div>
        </Reveal>

        <Reveal className="lg:col-span-2" delay={0.08} y={10}>
          <Card className="p-6 lg:sticky lg:top-10">
            <h2 className="text-base font-bold">Final amount</h2>
            {discount > 0 && (
              <p className="mt-3 flex items-center justify-between text-sm">
                <span className="text-ink-400 line-through tabular-nums">{inr(cartTotal)}</span>
                <span className="font-semibold text-emerald-600">You save {inr(discount)}</span>
              </p>
            )}
            <div className="mt-4 flex items-baseline justify-between">
              <span className="text-sm text-ink-500">{cartCount} pairs · all inclusive</span>
              <span className="font-display text-3xl font-extrabold text-ink-900 tabular-nums">{inr(payable)}</span>
            </div>

            <Button size="lg" className="mt-6 w-full" onClick={pay} disabled={paying}>
              {paying ? (
                <><Loader2 className="size-4 animate-spin" /> Processing…</>
              ) : checkout.payment === 'cod' ? (
                <>Place order · {inr(payable)}</>
              ) : (
                <><Lock className="size-4" /> Pay {inr(payable)}</>
              )}
            </Button>
            <Button variant="secondary" className="mt-3 w-full" onClick={() => navigate('/app/summary')} disabled={paying}>
              <ArrowLeft className="size-4" /> Back to review
            </Button>

            <div className="mt-6 space-y-2.5 border-t border-ink-100 pt-5 text-xs text-ink-400">
              <p className="flex items-center gap-2">
                <ShieldCheck className="size-4 text-emerald-500" /> 256-bit SSL · PCI-DSS compliant gateway
              </p>
              <p className="flex items-center gap-2">
                <Lock className="size-4 text-emerald-500" /> Card details are never stored on our servers
              </p>
            </div>
          </Card>
        </Reveal>
      </div>
    </div>
  )
}
