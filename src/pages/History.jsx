import { useMemo, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { RotateCcw, ChevronRight, History as HistoryIcon, Star, ReceiptText } from 'lucide-react'
import { Button, Card, Badge, PageHeading, EmptyState, Reveal, statusTone } from '../components/ui'
import { useApp } from '../context/AppContext'
import { TRACKING_STAGES, inr, formatDate, serviceById } from '../data'

const FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'active', label: 'Active' },
  { id: 'delivered', label: 'Delivered' },
]

export default function History() {
  const { orders, setQty, pushToast } = useApp()
  const navigate = useNavigate()
  const [filter, setFilter] = useState('all')

  const filtered = useMemo(
    () =>
      orders.filter((o) =>
        filter === 'all' ? true : filter === 'active' ? o.status !== 'delivered' : o.status === 'delivered'
      ),
    [orders, filter]
  )

  const reorder = (order) => {
    order.items.forEach((i) => setQty(i.serviceId, i.qty))
    pushToast('Previous order loaded into your basket.')
    navigate('/app/items')
  }

  return (
    <div>
      <PageHeading title="Order history" sub="Every order you've placed with Lavendo, newest first." />

      {/* Filters */}
      <div className="mb-6 flex gap-2" role="tablist" aria-label="Filter orders">
        {FILTERS.map((f) => (
          <button
            key={f.id}
            role="tab"
            aria-selected={filter === f.id}
            onClick={() => setFilter(f.id)}
            className={`rounded-full px-4 py-2 text-sm font-semibold transition-colors duration-150 ${
              filter === f.id ? 'bg-ink-900 text-white' : 'bg-white text-ink-500 ring-1 ring-ink-200 hover:text-ink-800'
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          icon={HistoryIcon}
          title={filter === 'active' ? 'No active orders' : 'No orders here yet'}
          body={
            filter === 'active'
              ? 'Nothing in progress right now. Fresh basket, fresh start?'
              : 'Once you place your first order, it will show up here with a one-tap reorder.'
          }
          action={<Button to="/app/services">Start an order</Button>}
        />
      ) : (
        <div className="space-y-4">
          {filtered.map((o, i) => {
            const stageLabel = TRACKING_STAGES.find((s) => s.id === o.status)?.label
            return (
              <Reveal key={o.id} delay={Math.min(i * 0.05, 0.3)} y={10}>
                <Card hover className="p-5 sm:p-6">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <Link
                          to={`/app/track/${o.id}`}
                          className="font-display font-bold text-ink-900 hover:text-primary-700"
                        >
                          {o.id}
                        </Link>
                        <Badge tone={statusTone(o.status)} dot={o.status !== 'delivered'}>
                          {stageLabel}
                        </Badge>
                        {o.rating && (
                          <span className="inline-flex items-center gap-1 text-xs font-bold text-ink-500">
                            {o.rating} <Star className="size-3 fill-accent-400 text-accent-400" />
                          </span>
                        )}
                      </div>
                      <p className="mt-1.5 text-sm text-ink-500">
                        {formatDate(o.placedAt, { year: 'numeric' })} ·{' '}
                        {o.items.map((it) => `${it.qty} × ${serviceById(it.serviceId).name}`).join(' · ')}
                      </p>
                    </div>
                    <p className="font-display text-lg font-extrabold tabular-nums text-ink-900">{inr(o.total)}</p>
                  </div>

                  <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-ink-100 pt-4">
                    <Button variant="secondary" size="sm" onClick={() => reorder(o)}>
                      <RotateCcw className="size-3.5" /> Reorder
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => pushToast(`Invoice for ${o.id} sent to your email.`, 'info')}
                    >
                      <ReceiptText className="size-3.5" /> Invoice
                    </Button>
                    {o.status === 'delivered' && !o.rating && (
                      <Button variant="ghost" size="sm" to={`/app/review/${o.id}`}>
                        <Star className="size-3.5" /> Rate order
                      </Button>
                    )}
                    <Link
                      to={`/app/track/${o.id}`}
                      className="ml-auto inline-flex items-center gap-1 text-sm font-semibold text-primary-700 hover:text-primary-600"
                    >
                      Details <ChevronRight className="size-4" />
                    </Link>
                  </div>
                </Card>
              </Reveal>
            )
          })}
        </div>
      )}
    </div>
  )
}
