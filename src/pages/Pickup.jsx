import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowLeft, ArrowRight, MapPin, Plus, Home, Check } from 'lucide-react'
import CheckoutSteps from '../components/CheckoutSteps'
import { Button, Card, Badge, Modal, PageHeading, Field, inputCls, Reveal } from '../components/ui'
import { useApp } from '../context/AppContext'
import { TIME_SLOTS } from '../data'

const dayName = (d) => d.toLocaleDateString('en-IN', { weekday: 'short' })
const monthName = (d) => d.toLocaleDateString('en-IN', { month: 'short' })
// Local-date ISO (toISOString would shift to UTC and land on the previous day in IST)
const iso = (d) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`

export default function Pickup() {
  const { addresses, addAddress, checkout, setCheckout, pushToast } = useApp()
  const navigate = useNavigate()
  const [addOpen, setAddOpen] = useState(false)
  const [newAddr, setNewAddr] = useState({ label: '', line: '', city: '' })
  const [addrError, setAddrError] = useState('')

  const days = useMemo(() => {
    const out = []
    for (let i = 0; i < 7; i++) {
      const d = new Date()
      d.setDate(d.getDate() + i)
      out.push(d)
    }
    return out
  }, [])

  const canContinue = checkout.addressId && checkout.date && checkout.slotId

  const saveAddress = () => {
    if (!newAddr.label.trim() || !newAddr.line.trim() || !newAddr.city.trim()) {
      setAddrError('Please fill in all three fields.')
      return
    }
    const id = addAddress(newAddr)
    setCheckout({ ...checkout, addressId: id })
    setAddOpen(false)
    setNewAddr({ label: '', line: '', city: '' })
    setAddrError('')
    pushToast('Address saved and selected.')
  }

  // Morning slot unavailable for today after 8 AM — a realistic touch
  const slotDisabled = (slotId) =>
    checkout.date === iso(new Date()) && slotId === 'morning' && new Date().getHours() >= 8

  return (
    <div>
      <CheckoutSteps />
      <PageHeading title="Pickup details" sub="Where and when should we collect your clothes?" />

      <div className="space-y-8">
        {/* Address */}
        <Reveal y={10}>
          <section aria-labelledby="addr-heading">
            <h2 id="addr-heading" className="mb-3 text-base font-bold">Pickup address</h2>
            <div className="grid gap-3 sm:grid-cols-2">
              {addresses.map((a) => {
                const selected = checkout.addressId === a.id
                return (
                  <button
                    key={a.id}
                    onClick={() => setCheckout({ ...checkout, addressId: a.id })}
                    aria-pressed={selected}
                    className={`relative rounded-2xl bg-white p-5 text-left shadow-card transition-all duration-200 hover:shadow-card-hover ${
                      selected ? 'ring-2 ring-primary-500' : 'ring-1 ring-ink-900/5'
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`absolute right-4 top-4 grid size-5 place-items-center rounded-full transition-colors ${
                        selected ? 'bg-primary-600 text-white' : 'bg-ink-100 text-transparent'
                      }`}
                    >
                      <Check className="size-3" />
                    </span>
                    <span className="flex items-center gap-2">
                      <Home className="size-4 text-primary-600" />
                      <span className="font-bold text-ink-900">{a.label}</span>
                      {a.default && <Badge tone="primary" className="!px-2 !py-0.5">Default</Badge>}
                    </span>
                    <p className="mt-2 text-sm leading-relaxed text-ink-500">
                      {a.line}
                      <br />
                      {a.city}
                    </p>
                  </button>
                )
              })}
              <button
                onClick={() => setAddOpen(true)}
                className="flex min-h-28 flex-col items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-ink-200 text-sm font-semibold text-ink-400 transition-colors duration-200 hover:border-primary-300 hover:text-primary-600"
              >
                <Plus className="size-5" />
                Add new address
              </button>
            </div>
          </section>
        </Reveal>

        {/* Date */}
        <Reveal y={10} delay={0.05}>
          <section aria-labelledby="date-heading">
            <h2 id="date-heading" className="mb-3 text-base font-bold">Pickup date</h2>
            <div className="flex gap-2.5 overflow-x-auto pb-2" role="group" aria-label="Choose a pickup date">
              {days.map((d, i) => {
                const val = iso(d)
                const selected = checkout.date === val
                return (
                  <button
                    key={val}
                    onClick={() => setCheckout({ ...checkout, date: val })}
                    aria-pressed={selected}
                    className={`flex min-w-16 flex-col items-center rounded-2xl px-3 py-3 transition-all duration-200 ${
                      selected
                        ? 'bg-primary-600 text-white shadow-glow'
                        : 'bg-white text-ink-600 shadow-card ring-1 ring-ink-900/5 hover:ring-primary-200'
                    }`}
                  >
                    <span className={`text-[11px] font-semibold uppercase ${selected ? 'text-primary-100' : 'text-ink-400'}`}>
                      {i === 0 ? 'Today' : dayName(d)}
                    </span>
                    <span className="font-display text-xl font-bold">{d.getDate()}</span>
                    <span className={`text-[11px] ${selected ? 'text-primary-100' : 'text-ink-400'}`}>{monthName(d)}</span>
                  </button>
                )
              })}
            </div>
          </section>
        </Reveal>

        {/* Slot */}
        <Reveal y={10} delay={0.1}>
          <section aria-labelledby="slot-heading">
            <h2 id="slot-heading" className="mb-3 text-base font-bold">Time slot</h2>
            <div className="grid gap-3 sm:grid-cols-3" role="group" aria-label="Choose a time slot">
              {TIME_SLOTS.map((s) => {
                const selected = checkout.slotId === s.id
                const disabled = slotDisabled(s.id)
                return (
                  <button
                    key={s.id}
                    disabled={disabled}
                    onClick={() => setCheckout({ ...checkout, slotId: s.id })}
                    aria-pressed={selected}
                    className={`rounded-2xl p-4 text-left transition-all duration-200 ${
                      disabled
                        ? 'cursor-not-allowed bg-ink-50 text-ink-300 ring-1 ring-ink-100'
                        : selected
                          ? 'bg-primary-600 text-white shadow-glow'
                          : 'bg-white shadow-card ring-1 ring-ink-900/5 hover:ring-primary-200'
                    }`}
                  >
                    <p className={`font-bold ${disabled ? '' : selected ? 'text-white' : 'text-ink-900'}`}>{s.label}</p>
                    <p className={`mt-0.5 text-sm ${selected ? 'text-primary-100' : disabled ? 'text-ink-300' : 'text-ink-400'}`}>
                      {s.window}
                    </p>
                    {disabled && <p className="mt-1 text-xs font-semibold">No longer available today</p>}
                  </button>
                )
              })}
            </div>
          </section>
        </Reveal>

        {/* Note */}
        <Reveal y={10} delay={0.15}>
          <Field label="Note for the pickup partner" hint="Optional — gate codes, landmarks, 'call on arrival', etc.">
            <textarea
              className={`${inputCls} h-24 resize-none py-3`}
              placeholder="e.g. Blue gate next to the pharmacy, second floor."
              value={checkout.note}
              onChange={(e) => setCheckout({ ...checkout, note: e.target.value })}
            />
          </Field>
        </Reveal>

        <div className="flex flex-wrap items-center justify-between gap-4">
          <Button variant="secondary" onClick={() => navigate('/app/estimate')}>
            <ArrowLeft className="size-4" /> Back
          </Button>
          <div className="flex items-center gap-4">
            {!canContinue && (
              <p className="text-sm text-ink-400">
                <MapPin className="mr-1 inline size-4" />
                Select an address, date and slot
              </p>
            )}
            <Button size="lg" disabled={!canContinue} onClick={() => navigate('/app/summary')}>
              Review order <ArrowRight className="size-4" />
            </Button>
          </div>
        </div>
      </div>

      <Modal
        open={addOpen}
        onClose={() => setAddOpen(false)}
        title="Add a new address"
        footer={
          <>
            <Button variant="secondary" size="sm" onClick={() => setAddOpen(false)}>Cancel</Button>
            <Button size="sm" onClick={saveAddress}>Save address</Button>
          </>
        }
      >
        <div className="space-y-4">
          <Field label="Label">
            <input
              className={inputCls}
              placeholder="e.g. Home, Office, Hostel"
              value={newAddr.label}
              onChange={(e) => setNewAddr({ ...newAddr, label: e.target.value })}
            />
          </Field>
          <Field label="Address line">
            <input
              className={inputCls}
              placeholder="House / flat, street, area"
              value={newAddr.line}
              onChange={(e) => setNewAddr({ ...newAddr, line: e.target.value })}
            />
          </Field>
          <Field label="City & PIN">
            <input
              className={inputCls}
              placeholder="e.g. Kakinada, Andhra Pradesh 533003"
              value={newAddr.city}
              onChange={(e) => setNewAddr({ ...newAddr, city: e.target.value })}
            />
          </Field>
          {addrError && (
            <p role="alert" className="rounded-lg bg-rose-50 px-3.5 py-2.5 text-sm font-medium text-rose-700">
              {addrError}
            </p>
          )}
        </div>
      </Modal>
    </div>
  )
}
