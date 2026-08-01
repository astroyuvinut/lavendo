import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronDown, MessageCircle, Phone, Mail, TicketPlus } from 'lucide-react'
import { Button, Card, PageHeading, Field, inputCls, Modal, Reveal } from '../components/ui'
import { useApp } from '../context/AppContext'
import { FAQS } from '../data'

const CONTACTS = [
  { icon: MessageCircle, title: 'Chat with us', body: 'Avg. response under 2 min', cta: 'Start chat' },
  { icon: Phone, title: 'Call support', body: '+91 88888 22110 · 8 AM – 9 PM', cta: 'Call now' },
  { icon: Mail, title: 'Email', body: 'care@lavendo.in · replies in 4 hrs', cta: 'Write to us' },
]

export default function Support() {
  const { pushToast, orders } = useApp()
  const [open, setOpen] = useState(0)
  const [ticketOpen, setTicketOpen] = useState(false)
  const [ticket, setTicket] = useState({ orderId: '', subject: '', detail: '' })
  const [ticketError, setTicketError] = useState('')

  const submitTicket = () => {
    if (!ticket.subject.trim() || !ticket.detail.trim()) {
      setTicketError('Please add a subject and describe the issue.')
      return
    }
    setTicketOpen(false)
    setTicket({ orderId: '', subject: '', detail: '' })
    setTicketError('')
    pushToast('Ticket raised — we will get back within 4 hours.')
  }

  return (
    <div className="mx-auto max-w-3xl">
      <PageHeading
        title="Help & support"
        sub="Answers to common questions, or reach a human in under two minutes."
        right={
          <Button variant="accent" size="sm" onClick={() => setTicketOpen(true)}>
            <TicketPlus className="size-4" /> Raise a ticket
          </Button>
        }
      />

      {/* Contact options */}
      <div className="grid gap-4 sm:grid-cols-3">
        {CONTACTS.map((c, i) => (
          <Reveal key={c.title} delay={i * 0.06} y={10}>
            <Card hover className="flex h-full flex-col p-5">
              <span className="grid size-10 place-items-center rounded-xl bg-primary-50 text-primary-600">
                <c.icon className="size-5" />
              </span>
              <h2 className="mt-3 text-sm font-bold text-ink-900">{c.title}</h2>
              <p className="mt-0.5 flex-1 text-xs text-ink-400">{c.body}</p>
              <button
                onClick={() => pushToast(`${c.title} is a demo stub.`, 'info')}
                className="mt-3 text-left text-sm font-bold text-primary-700 hover:text-primary-600"
              >
                {c.cta} →
              </button>
            </Card>
          </Reveal>
        ))}
      </div>

      {/* FAQ */}
      <section className="mt-10" aria-label="Frequently asked questions">
        <h2 className="mb-4 text-lg font-bold">Frequently asked questions</h2>
        <Card className="divide-y divide-ink-100">
          {FAQS.map((f, i) => {
            const expanded = open === i
            return (
              <div key={f.q}>
                <button
                  onClick={() => setOpen(expanded ? -1 : i)}
                  aria-expanded={expanded}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                >
                  <span className={`text-sm font-bold transition-colors ${expanded ? 'text-primary-700' : 'text-ink-800'}`}>
                    {f.q}
                  </span>
                  <ChevronDown
                    className={`size-4 shrink-0 text-ink-400 transition-transform duration-200 ${expanded ? 'rotate-180 text-primary-600' : ''}`}
                  />
                </button>
                <AnimatePresence initial={false}>
                  {expanded && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.22, ease: 'easeOut' }}
                      className="overflow-hidden"
                    >
                      <p className="px-6 pb-5 text-sm leading-relaxed text-ink-500">{f.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )
          })}
        </Card>
      </section>

      <Modal
        open={ticketOpen}
        onClose={() => setTicketOpen(false)}
        title="Raise a support ticket"
        footer={
          <>
            <Button variant="secondary" size="sm" onClick={() => setTicketOpen(false)}>Cancel</Button>
            <Button size="sm" onClick={submitTicket}>Submit ticket</Button>
          </>
        }
      >
        <div className="space-y-4">
          <Field label="Related order" hint="Optional">
            <select
              className={inputCls}
              value={ticket.orderId}
              onChange={(e) => setTicket({ ...ticket, orderId: e.target.value })}
            >
              <option value="">Not order related</option>
              {orders.map((o) => (
                <option key={o.id} value={o.id}>{o.id}</option>
              ))}
            </select>
          </Field>
          <Field label="Subject">
            <input
              className={inputCls}
              placeholder="e.g. Missing garment in delivery"
              value={ticket.subject}
              onChange={(e) => setTicket({ ...ticket, subject: e.target.value })}
            />
          </Field>
          <Field label="Describe the issue">
            <textarea
              className={`${inputCls} h-24 resize-none py-3`}
              placeholder="Tell us what happened…"
              value={ticket.detail}
              onChange={(e) => setTicket({ ...ticket, detail: e.target.value })}
            />
          </Field>
          {ticketError && (
            <p role="alert" className="rounded-lg bg-rose-50 px-3.5 py-2.5 text-sm font-medium text-rose-700">
              {ticketError}
            </p>
          )}
        </div>
      </Modal>
    </div>
  )
}
