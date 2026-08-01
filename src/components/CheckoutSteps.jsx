import { useLocation } from 'react-router-dom'
import { Check } from 'lucide-react'

const STEPS = [
  { path: '/app/services', label: 'Service' },
  { path: '/app/items', label: 'Items' },
  { path: '/app/estimate', label: 'Estimate' },
  { path: '/app/pickup', label: 'Pickup' },
  { path: '/app/summary', label: 'Review' },
  { path: '/app/payment', label: 'Pay' },
]

export default function CheckoutSteps() {
  const { pathname } = useLocation()
  const current = STEPS.findIndex((s) => pathname.startsWith(s.path))
  if (current < 0) return null
  return (
    <nav aria-label="Checkout progress" className="mb-8 overflow-x-auto pb-1">
      <ol className="flex min-w-max items-center gap-2">
        {STEPS.map((s, i) => {
          const done = i < current
          const active = i === current
          return (
            <li key={s.path} className="flex items-center gap-2">
              <span
                className={`flex items-center gap-2 rounded-full py-1.5 pl-1.5 pr-3 text-xs font-semibold transition-colors duration-200 ${
                  active
                    ? 'bg-primary-600 text-white shadow-sm'
                    : done
                      ? 'bg-primary-50 text-primary-700'
                      : 'bg-ink-100 text-ink-400'
                }`}
                aria-current={active ? 'step' : undefined}
              >
                <span
                  className={`grid size-5 place-items-center rounded-full text-[11px] font-bold ${
                    active ? 'bg-white/20' : done ? 'bg-primary-600 text-white' : 'bg-white text-ink-400'
                  }`}
                >
                  {done ? <Check className="size-3" /> : i + 1}
                </span>
                {s.label}
              </span>
              {i < STEPS.length - 1 && <span className={`h-px w-4 ${i < current ? 'bg-primary-300' : 'bg-ink-200'}`} />}
            </li>
          )
        })}
      </ol>
    </nav>
  )
}
