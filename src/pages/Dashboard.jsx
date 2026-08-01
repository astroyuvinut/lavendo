import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Plus, Bell, History as HistoryIcon, Tag, WashingMachine, ChevronRight } from 'lucide-react'
import { Button, Card, Badge, SkeletonCard, Skeleton, Reveal, statusTone } from '../components/ui'
import { useApp } from '../context/AppContext'
import { SERVICES, TRACKING_STAGES, inr, formatDate, serviceById } from '../data'

export default function Dashboard() {
  const { user, orders, notifications } = useApp()
  const [loading, setLoading] = useState(true)
  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 700)
    return () => clearTimeout(t)
  }, [])

  const active = orders.find((o) => o.active)
  const unread = notifications.filter((n) => !n.read).length
  const firstName = (user?.name ?? 'there').split(' ')[0]
  const hour = new Date().getHours()
  const greeting = hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening'

  return (
    <div className="space-y-8">
      <Reveal y={12}>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-sm font-semibold text-primary-600">{greeting},</p>
            <h1 className="mt-0.5 text-2xl font-bold tracking-tight sm:text-3xl">{firstName} 👋</h1>
          </div>
          <Button to="/app/services" variant="accent">
            <Plus className="size-4" /> New order
          </Button>
        </div>
      </Reveal>

      {/* Offer banner */}
      <Reveal y={14}>
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-primary-700 to-primary-500 p-6 text-white shadow-card sm:p-8">
          <div
            aria-hidden="true"
            className="absolute -right-8 -top-10 size-44 rounded-full bg-white/10 blur-xl"
          />
          <Badge className="bg-white/15 text-white ring-1 ring-white/25">
            <Tag className="size-3.5" /> Weekend offer
          </Badge>
          <h2 className="mt-3 max-w-md font-display text-xl font-bold text-white sm:text-2xl">
            15% off Dry Wash orders above ₹300
          </h2>
          <p className="mt-1 text-sm text-primary-100">Use code <span className="font-bold">FRESH15</span> at checkout · ends Sunday</p>
        </div>
      </Reveal>

      {/* Active order */}
      <section aria-labelledby="active-heading">
        <div className="mb-3 flex items-center justify-between">
          <h2 id="active-heading" className="text-lg font-bold">Active order</h2>
          {active && (
            <Link
              to={`/app/track/${active.id}`}
              className="inline-flex items-center gap-1 text-sm font-semibold text-primary-700 hover:text-primary-600"
            >
              Track live <ChevronRight className="size-4" />
            </Link>
          )}
        </div>

        {loading ? (
          <SkeletonCard />
        ) : active ? (
          <Reveal y={10}>
            <Card hover className="p-5 sm:p-6">
              <Link to={`/app/track/${active.id}`} className="block">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="font-display text-base font-bold text-ink-900">{active.id}</p>
                    <p className="mt-0.5 text-sm text-ink-500">
                      {active.items.map((i) => `${i.qty} × ${serviceById(i.serviceId).name}`).join(' · ')}
                    </p>
                  </div>
                  <Badge tone={statusTone(active.status)} dot>
                    {TRACKING_STAGES.find((s) => s.id === active.status)?.label}
                  </Badge>
                </div>
                {/* Mini progress */}
                <div className="mt-5 flex items-center gap-1.5" aria-hidden="true">
                  {TRACKING_STAGES.map((s, i) => {
                    const idx = TRACKING_STAGES.findIndex((x) => x.id === active.status)
                    return (
                      <span
                        key={s.id}
                        className={`h-1.5 flex-1 rounded-full transition-colors ${
                          i <= idx ? 'bg-primary-500' : 'bg-ink-100'
                        }`}
                      />
                    )
                  })}
                </div>
                <div className="mt-4 flex items-center justify-between text-sm">
                  <span className="text-ink-400">Placed {formatDate(active.placedAt)}</span>
                  <span className="font-bold text-ink-900">{inr(active.total)}</span>
                </div>
              </Link>
            </Card>
          </Reveal>
        ) : (
          <Card className="flex flex-col items-center gap-4 p-8 text-center sm:flex-row sm:text-left">
            <div className="grid size-12 shrink-0 place-items-center rounded-2xl bg-primary-50 text-primary-600">
              <WashingMachine className="size-6" />
            </div>
            <div className="flex-1">
              <h3 className="font-bold text-ink-900">No active orders</h3>
              <p className="mt-0.5 text-sm text-ink-500">Your basket is empty — schedule a pickup and we'll take it from here.</p>
            </div>
            <Button to="/app/services" size="sm">Start an order <ArrowRight className="size-4" /></Button>
          </Card>
        )}
      </section>

      {/* Service shortcuts */}
      <section aria-labelledby="services-heading">
        <h2 id="services-heading" className="mb-3 text-lg font-bold">Book a service</h2>
        <div className="grid gap-4 sm:grid-cols-3">
          {loading
            ? Array.from({ length: 3 }).map((_, i) => (
                <Card key={i} className="p-5">
                  <Skeleton className="size-11 rounded-xl" />
                  <Skeleton className="mt-4 h-3.5 w-3/5" />
                  <Skeleton className="mt-2 h-3 w-2/5" />
                </Card>
              ))
            : SERVICES.map((s, i) => (
                <Reveal key={s.id} delay={i * 0.06} y={12}>
                  <Link to="/app/services" className="block">
                    <Card hover className="group p-5">
                      <div className="flex items-start justify-between">
                        <span className={`grid size-11 place-items-center rounded-xl ${s.tint}`}>
                          <s.icon className="size-5" />
                        </span>
                        <ArrowRight className="size-4 text-ink-300 transition-all duration-200 group-hover:translate-x-0.5 group-hover:text-primary-600" />
                      </div>
                      <h3 className="mt-4 font-bold text-ink-900">{s.name}</h3>
                      <p className="mt-0.5 text-sm text-ink-400">
                        {inr(s.price)} / {s.unit} · {s.eta}
                      </p>
                    </Card>
                  </Link>
                </Reveal>
              ))}
        </div>
      </section>

      {/* Quick links */}
      <section className="grid gap-4 sm:grid-cols-2">
        <Link to="/app/history">
          <Card hover className="flex items-center gap-4 p-5">
            <span className="grid size-11 place-items-center rounded-xl bg-ink-100 text-ink-600">
              <HistoryIcon className="size-5" />
            </span>
            <div className="flex-1">
              <h3 className="font-bold text-ink-900">Order history</h3>
              <p className="text-sm text-ink-400">{orders.length} orders · one-tap reorder</p>
            </div>
            <ChevronRight className="size-4 text-ink-300" />
          </Card>
        </Link>
        <Link to="/app/notifications">
          <Card hover className="flex items-center gap-4 p-5">
            <span className="relative grid size-11 place-items-center rounded-xl bg-ink-100 text-ink-600">
              <Bell className="size-5" />
              {unread > 0 && (
                <span className="absolute -right-1 -top-1 grid min-w-5 place-items-center rounded-full bg-accent-400 px-1 text-[11px] font-bold text-ink-900">
                  {unread}
                </span>
              )}
            </span>
            <div className="flex-1">
              <h3 className="font-bold text-ink-900">Notifications</h3>
              <p className="text-sm text-ink-400">{unread > 0 ? `${unread} unread update${unread > 1 ? 's' : ''}` : 'All caught up'}</p>
            </div>
            <ChevronRight className="size-4 text-ink-300" />
          </Card>
        </Link>
      </section>
    </div>
  )
}
