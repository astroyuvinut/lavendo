import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowLeft, ArrowRight, Pencil, MapPin, CalendarClock, ShoppingBasket, StickyNote, TicketPercent, X } from 'lucide-react'
import CheckoutSteps from '../components/CheckoutSteps'
import { Button, Card, PageHeading, EmptyState, Reveal, inputCls } from '../components/ui'
import { useApp } from '../context/AppContext'
import { TIME_SLOTS, inr, formatDate } from '../data'

function EditLink({ to, navigate, label }) {
  return (
    <button
      onClick={() => navigate(to)}
      className="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-xs font-bold text-primary-700 transition-colors hover:bg-primary-50"
      aria-label={`Edit ${label}`}
    >
      <Pencil className="size-3" /> Edit
    </button>
  )
}

export default function Summary() {
  const { cartItems, cartCount, cartTotal, checkout, addresses, coupon, discount, payable, applyCoupon, removeCoupon, pushToast } = useApp()
  const navigate = useNavigate()
  const address = addresses.find((a) => a.id === checkout.addressId)
  const slot = TIME_SLOTS.find((s) => s.id === checkout.slotId)
  const [code, setCode] = useState('')
  const [codeError, setCodeError] = useState('')

  const onApply = () => {
    const res = applyCoupon(code)
    if (res.ok) {
      setCode('')
      setCodeError('')
      pushToast('Coupon applied — nice save!')
    } else {
      setCodeError(res.error)
    }
  }

  if (cartItems.length === 0) {
    return (
      <div>
        <CheckoutSteps />
        <EmptyState
          icon={ShoppingBasket}
          title="Your order is empty"
          body="Looks like the basket was cleared. Start again and it'll only take a minute."
          action={<Button to="/app/services">Start an order</Button>}
        />
      </div>
    )
  }

  return (
    <div>
      <CheckoutSteps />
      <PageHeading title="Review your order" sub="One last look before payment — everything editable in a tap." />

      <div className="grid gap-6 lg:grid-cols-5">
        <div className="space-y-5 lg:col-span-3">
          {/* Items */}
          <Reveal y={10}>
            <Card className="p-6">
              <div className="mb-4 flex items-center justify-between">
                <h2 className="flex items-center gap-2 text-base font-bold">
                  <ShoppingBasket className="size-4 text-primary-600" /> Items
                </h2>
                <EditLink to="/app/items" navigate={navigate} label="items" />
              </div>
              <ul className="divide-y divide-ink-100">
                {cartItems.map(({ service, qty }) => (
                  <li key={service.id} className="flex items-center justify-between py-3 text-sm first:pt-0 last:pb-0">
                    <span className="font-medium text-ink-800">
                      {service.name} <span className="text-ink-400">× {qty}</span>
                    </span>
                    <span className="font-bold tabular-nums text-ink-900">{inr(qty * service.price)}</span>
                  </li>
                ))}
              </ul>
            </Card>
          </Reveal>

          {/* Address */}
          <Reveal y={10} delay={0.05}>
            <Card className="p-6">
              <div className="mb-3 flex items-center justify-between">
                <h2 className="flex items-center gap-2 text-base font-bold">
                  <MapPin className="size-4 text-primary-600" /> Pickup address
                </h2>
                <EditLink to="/app/pickup" navigate={navigate} label="address" />
              </div>
              <p className="text-sm font-bold text-ink-900">{address?.label}</p>
              <p className="mt-1 text-sm leading-relaxed text-ink-500">
                {address?.line}, {address?.city}
              </p>
            </Card>
          </Reveal>

          {/* Slot */}
          <Reveal y={10} delay={0.1}>
            <Card className="p-6">
              <div className="mb-3 flex items-center justify-between">
                <h2 className="flex items-center gap-2 text-base font-bold">
                  <CalendarClock className="size-4 text-primary-600" /> Pickup slot
                </h2>
                <EditLink to="/app/pickup" navigate={navigate} label="pickup slot" />
              </div>
              <p className="text-sm text-ink-600">
                <span className="font-bold text-ink-900">
                  {checkout.date ? formatDate(checkout.date, { weekday: 'long' }) : '—'}
                </span>{' '}
                · {slot ? `${slot.label}, ${slot.window}` : '—'}
              </p>
              {checkout.note && (
                <p className="mt-3 flex items-start gap-2 rounded-xl bg-ink-50 p-3 text-xs leading-relaxed text-ink-500">
                  <StickyNote className="mt-0.5 size-3.5 shrink-0" />
                  {checkout.note}
                </p>
              )}
            </Card>
          </Reveal>
        </div>

        {/* Total */}
        <Reveal className="lg:col-span-2" delay={0.12} y={10}>
          <Card className="p-6 lg:sticky lg:top-10">
            <h2 className="text-base font-bold">Payment summary</h2>

            {/* Coupon */}
            {discount > 0 ? (
              <div className="mt-4 flex items-center justify-between rounded-xl bg-emerald-50 px-3.5 py-2.5">
                <span className="flex items-center gap-2 text-sm font-bold text-emerald-700">
                  <TicketPercent className="size-4" /> {coupon} applied
                </span>
                <button
                  onClick={removeCoupon}
                  aria-label="Remove coupon"
                  className="grid size-7 place-items-center rounded-md text-emerald-600 hover:bg-emerald-100"
                >
                  <X className="size-3.5" />
                </button>
              </div>
            ) : (
              <div className="mt-4">
                <div className="flex gap-2">
                  <input
                    className={`${inputCls} h-10 uppercase placeholder:normal-case`}
                    placeholder="Coupon code (try FRESH15)"
                    value={code}
                    onChange={(e) => { setCode(e.target.value); setCodeError('') }}
                    onKeyDown={(e) => e.key === 'Enter' && onApply()}
                    aria-label="Coupon code"
                  />
                  <Button variant="secondary" size="sm" className="h-10" onClick={onApply} disabled={!code.trim()}>
                    Apply
                  </Button>
                </div>
                {codeError && (
                  <p role="alert" className="mt-2 text-xs font-medium text-rose-600">{codeError}</p>
                )}
              </div>
            )}

            <dl className="mt-4 space-y-3 text-sm">
              <div className="flex justify-between">
                <dt className="text-ink-500">{cartCount} pairs</dt>
                <dd className="font-semibold tabular-nums text-ink-800">{inr(cartTotal)}</dd>
              </div>
              {discount > 0 && (
                <div className="flex justify-between">
                  <dt className="text-emerald-600">Coupon discount</dt>
                  <dd className="font-semibold tabular-nums text-emerald-600">−{inr(discount)}</dd>
                </div>
              )}
              <div className="flex justify-between">
                <dt className="text-ink-500">Pickup & delivery</dt>
                <dd className="font-semibold text-emerald-600">Free</dd>
              </div>
            </dl>
            <div className="mt-5 flex items-baseline justify-between border-t border-dashed border-ink-200 pt-5">
              <span className="font-bold text-ink-900">To pay</span>
              <span className="font-display text-3xl font-extrabold text-primary-700 tabular-nums">{inr(payable)}</span>
            </div>
            <div className="mt-6 space-y-3">
              <Button size="lg" className="w-full" onClick={() => navigate('/app/payment')}>
                Proceed to payment <ArrowRight className="size-4" />
              </Button>
              <Button variant="secondary" className="w-full" onClick={() => navigate('/app/pickup')}>
                <ArrowLeft className="size-4" /> Back
              </Button>
            </div>
          </Card>
        </Reveal>
      </div>
    </div>
  )
}
