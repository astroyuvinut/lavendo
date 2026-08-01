import { useNavigate } from 'react-router-dom'
import { ArrowRight, Check } from 'lucide-react'
import CheckoutSteps from '../components/CheckoutSteps'
import { Button, Card, PageHeading, Reveal } from '../components/ui'
import { useApp } from '../context/AppContext'
import { SERVICES, inr } from '../data'

export default function Services() {
  const { cart, setQty, cartCount } = useApp()
  const navigate = useNavigate()

  const toggle = (id) => setQty(id, cart[id] ? 0 : 1)
  const selectedCount = Object.keys(cart).length

  return (
    <div>
      <CheckoutSteps />
      <PageHeading
        title="Choose your services"
        sub="Pick one or combine several — everything goes out in a single pickup."
      />

      <div className="grid gap-5 md:grid-cols-3" role="group" aria-label="Available services">
        {SERVICES.map((s, i) => {
          const selected = !!cart[s.id]
          return (
            <Reveal key={s.id} delay={i * 0.06} y={14}>
              <button
                onClick={() => toggle(s.id)}
                aria-pressed={selected}
                className={`group relative w-full rounded-2xl bg-white p-6 text-left shadow-card transition-all duration-200 ease-out hover:-translate-y-0.5 hover:shadow-card-hover ${
                  selected ? 'ring-2 ring-primary-500' : 'ring-1 ring-ink-900/5'
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`absolute right-4 top-4 grid size-6 place-items-center rounded-full transition-all duration-200 ${
                    selected ? 'bg-primary-600 text-white' : 'bg-ink-100 text-transparent group-hover:bg-ink-200'
                  }`}
                >
                  <Check className="size-3.5" />
                </span>
                <span className={`grid size-12 place-items-center rounded-2xl ${s.tint}`}>
                  <s.icon className="size-6" />
                </span>
                <h2 className="mt-4 text-lg font-bold text-ink-900">{s.name}</h2>
                <p className="mt-1 text-sm leading-relaxed text-ink-500">{s.tagline}</p>
                <div className="mt-5 flex items-baseline justify-between">
                  <div>
                    <span className="font-display text-2xl font-extrabold text-ink-900">{inr(s.price)}</span>
                    <span className="text-sm text-ink-400"> / {s.unit}</span>
                  </div>
                  <span className="text-xs font-semibold text-primary-600">{s.eta}</span>
                </div>
              </button>
            </Reveal>
          )
        })}
      </div>

      <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
        <p className="text-sm text-ink-500" aria-live="polite">
          {selectedCount === 0
            ? 'Select at least one service to continue.'
            : `${selectedCount} service${selectedCount > 1 ? 's' : ''} selected${cartCount > 0 ? ` · ${cartCount} pair${cartCount > 1 ? 's' : ''}` : ''}`}
        </p>
        <Button size="lg" disabled={selectedCount === 0} onClick={() => navigate('/app/items')}>
          Add quantities <ArrowRight className="size-4" />
        </Button>
      </div>
    </div>
  )
}
