import { BellOff, Package, Tag, CheckCheck } from 'lucide-react'
import { Button, Card, PageHeading, EmptyState, Reveal } from '../components/ui'
import { useApp } from '../context/AppContext'
import { formatTime } from '../data'

function groupLabel(iso) {
  const d = new Date(iso)
  const today = new Date()
  const diffDays = Math.floor((new Date(today.toDateString()) - new Date(d.toDateString())) / 86400000)
  if (diffDays === 0) return 'Today'
  if (diffDays === 1) return 'Yesterday'
  if (diffDays < 7) return 'This week'
  return 'Earlier'
}

export default function Notifications() {
  const { notifications, markAllRead, markRead } = useApp()
  const unread = notifications.filter((n) => !n.read).length

  const groups = notifications.reduce((acc, n) => {
    const g = groupLabel(n.at)
    ;(acc[g] ??= []).push(n)
    return acc
  }, {})

  return (
    <div className="mx-auto max-w-2xl">
      <PageHeading
        title="Notifications"
        sub={unread > 0 ? `${unread} unread update${unread > 1 ? 's' : ''}` : 'You are all caught up.'}
        right={
          unread > 0 && (
            <Button variant="secondary" size="sm" onClick={markAllRead}>
              <CheckCheck className="size-4" /> Mark all read
            </Button>
          )
        }
      />

      {notifications.length === 0 ? (
        <EmptyState
          icon={BellOff}
          title="No notifications"
          body="Order updates, offers and announcements will appear here."
        />
      ) : (
        <div className="space-y-8">
          {Object.entries(groups).map(([label, items], gi) => (
            <section key={label} aria-label={label}>
              <h2 className="mb-3 text-xs font-bold uppercase tracking-wider text-ink-400">{label}</h2>
              <div className="space-y-3">
                {items.map((n, i) => (
                  <Reveal key={n.id} delay={Math.min((gi * 2 + i) * 0.04, 0.3)} y={8}>
                    <button className="w-full text-left" onClick={() => markRead(n.id)} aria-label={`${n.title}. ${n.read ? 'Read' : 'Unread'}`}>
                      <Card
                        hover
                        className={`flex gap-4 p-4 sm:p-5 ${n.read ? '' : 'ring-1 ring-primary-200 bg-primary-50/40'}`}
                      >
                        <span
                          className={`grid size-10 shrink-0 place-items-center rounded-xl ${
                            n.type === 'order' ? 'bg-sky-50 text-sky-600' : 'bg-accent-50 text-accent-600'
                          }`}
                        >
                          {n.type === 'order' ? <Package className="size-5" /> : <Tag className="size-5" />}
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="flex items-start justify-between gap-3">
                            <span className={`text-sm font-bold ${n.read ? 'text-ink-700' : 'text-ink-900'}`}>
                              {n.title}
                            </span>
                            <span className="flex shrink-0 items-center gap-2">
                              <span className="text-xs text-ink-400">{formatTime(n.at)}</span>
                              {!n.read && <span className="size-2 rounded-full bg-primary-500" aria-hidden="true" />}
                            </span>
                          </span>
                          <span className="mt-1 block text-sm leading-relaxed text-ink-500">{n.body}</span>
                        </span>
                      </Card>
                    </button>
                  </Reveal>
                ))}
              </div>
            </section>
          ))}
        </div>
      )}
    </div>
  )
}
