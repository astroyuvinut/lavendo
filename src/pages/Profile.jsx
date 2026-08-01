import { useState } from 'react'
import { Home, Plus, CreditCard, Smartphone, Trash2, Globe } from 'lucide-react'
import { Button, Card, Badge, PageHeading, Field, inputCls, Modal, Reveal } from '../components/ui'
import { useApp } from '../context/AppContext'

function Toggle({ checked, onChange, label }) {
  return (
    <button
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={() => onChange(!checked)}
      className={`relative h-6 w-11 shrink-0 rounded-full transition-colors duration-200 ${
        checked ? 'bg-primary-600' : 'bg-ink-200'
      }`}
    >
      <span
        className={`absolute top-0.5 size-5 rounded-full bg-white shadow-sm transition-all duration-200 ${
          checked ? 'left-[22px]' : 'left-0.5'
        }`}
      />
    </button>
  )
}

export default function Profile() {
  const { user, setUser, addresses, addAddress, pushToast } = useApp()
  const [form, setForm] = useState({
    name: user?.name ?? '',
    phone: user?.phone ?? '',
    email: user?.email ?? '',
  })
  const [prefs, setPrefs] = useState({ whatsapp: true, offers: false })
  const [lang, setLang] = useState('en')
  const [addOpen, setAddOpen] = useState(false)
  const [newAddr, setNewAddr] = useState({ label: '', line: '', city: '' })

  const save = (e) => {
    e.preventDefault()
    setUser({ ...user, ...form })
    pushToast('Profile updated.')
  }

  const saveAddress = () => {
    if (!newAddr.label.trim() || !newAddr.line.trim() || !newAddr.city.trim()) return
    addAddress(newAddr)
    setAddOpen(false)
    setNewAddr({ label: '', line: '', city: '' })
    pushToast('Address saved.')
  }

  return (
    <div className="mx-auto max-w-3xl">
      <PageHeading title="Profile & settings" sub="Manage your details, addresses, payments and preferences." />

      <div className="space-y-6">
        {/* Personal info */}
        <Reveal y={10}>
          <Card className="p-6 sm:p-8">
            <div className="flex items-center gap-4">
              <span className="grid size-14 place-items-center rounded-2xl bg-primary-600 font-display text-xl font-bold text-white">
                {(user?.name ?? 'G').charAt(0).toUpperCase()}
              </span>
              <div>
                <h2 className="text-lg font-bold">{user?.name ?? 'Guest'}</h2>
                <p className="text-sm text-ink-400">Member since July 2026</p>
              </div>
            </div>
            <form onSubmit={save} className="mt-6 grid gap-5 sm:grid-cols-2">
              <Field label="Full name">
                <input className={inputCls} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
              </Field>
              <Field label="Mobile number">
                <input className={inputCls} value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
              </Field>
              <div className="sm:col-span-2">
                <Field label="Email">
                  <input
                    className={inputCls}
                    type="email"
                    value={form.email}
                    placeholder="you@example.com"
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                  />
                </Field>
              </div>
              <div className="sm:col-span-2">
                <Button type="submit">Save changes</Button>
              </div>
            </form>
          </Card>
        </Reveal>

        {/* Saved addresses */}
        <Reveal y={10} delay={0.05}>
          <Card className="p-6 sm:p-8">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-base font-bold">Saved addresses</h2>
              <Button variant="secondary" size="sm" onClick={() => setAddOpen(true)}>
                <Plus className="size-4" /> Add
              </Button>
            </div>
            <div className="space-y-3">
              {addresses.map((a) => (
                <div key={a.id} className="flex items-start gap-3 rounded-xl bg-ink-50 p-4">
                  <Home className="mt-0.5 size-4 shrink-0 text-primary-600" />
                  <div className="min-w-0 flex-1">
                    <p className="flex items-center gap-2 text-sm font-bold text-ink-900">
                      {a.label}
                      {a.default && <Badge tone="primary" className="!px-2 !py-0.5">Default</Badge>}
                    </p>
                    <p className="mt-0.5 truncate text-sm text-ink-500">{a.line}, {a.city}</p>
                  </div>
                  <button
                    aria-label={`Remove ${a.label} address`}
                    onClick={() => pushToast('Address removal is disabled in this demo.', 'info')}
                    className="grid size-8 place-items-center rounded-lg text-ink-400 transition-colors hover:bg-rose-50 hover:text-rose-600"
                  >
                    <Trash2 className="size-4" />
                  </button>
                </div>
              ))}
            </div>
          </Card>
        </Reveal>

        {/* Payment methods */}
        <Reveal y={10} delay={0.1}>
          <Card className="p-6 sm:p-8">
            <h2 className="mb-4 text-base font-bold">Payment methods</h2>
            <div className="space-y-3">
              <div className="flex items-center gap-3 rounded-xl bg-ink-50 p-4">
                <span className="grid size-10 place-items-center rounded-xl bg-white text-ink-600 shadow-sm">
                  <Smartphone className="size-5" />
                </span>
                <div className="flex-1">
                  <p className="text-sm font-bold text-ink-900">UPI · yuvaraj@oksbi</p>
                  <p className="text-xs text-ink-400">Preferred method</p>
                </div>
                <Badge tone="success">Verified</Badge>
              </div>
              <div className="flex items-center gap-3 rounded-xl bg-ink-50 p-4">
                <span className="grid size-10 place-items-center rounded-xl bg-white text-ink-600 shadow-sm">
                  <CreditCard className="size-5" />
                </span>
                <div className="flex-1">
                  <p className="text-sm font-bold text-ink-900">Visa •••• 4821</p>
                  <p className="text-xs text-ink-400">Expires 09/28</p>
                </div>
                <button
                  aria-label="Remove card"
                  onClick={() => pushToast('Card removal is disabled in this demo.', 'info')}
                  className="grid size-8 place-items-center rounded-lg text-ink-400 transition-colors hover:bg-rose-50 hover:text-rose-600"
                >
                  <Trash2 className="size-4" />
                </button>
              </div>
            </div>
          </Card>
        </Reveal>

        {/* Preferences */}
        <Reveal y={10} delay={0.15}>
          <Card className="p-6 sm:p-8">
            <h2 className="mb-4 text-base font-bold">Preferences</h2>
            <div className="space-y-5">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-sm font-semibold text-ink-800">WhatsApp order updates</p>
                  <p className="text-xs text-ink-400">Pickup, wash and delivery alerts on WhatsApp.</p>
                </div>
                <Toggle checked={prefs.whatsapp} onChange={(v) => setPrefs({ ...prefs, whatsapp: v })} label="WhatsApp order updates" />
              </div>
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-sm font-semibold text-ink-800">Offers & promotions</p>
                  <p className="text-xs text-ink-400">Occasional discounts and seasonal deals.</p>
                </div>
                <Toggle checked={prefs.offers} onChange={(v) => setPrefs({ ...prefs, offers: v })} label="Offers and promotions" />
              </div>
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="flex items-center gap-1.5 text-sm font-semibold text-ink-800">
                    <Globe className="size-4 text-ink-400" /> Language
                  </p>
                  <p className="text-xs text-ink-400">App display language.</p>
                </div>
                <select
                  value={lang}
                  onChange={(e) => setLang(e.target.value)}
                  aria-label="Language"
                  className="h-10 rounded-xl bg-white px-3 text-sm font-semibold text-ink-800 ring-1 ring-ink-200 outline-none focus:ring-2 focus:ring-primary-500"
                >
                  <option value="en">English</option>
                  <option value="te">తెలుగు</option>
                  <option value="hi">हिन्दी</option>
                </select>
              </div>
            </div>
          </Card>
        </Reveal>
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
            <input className={inputCls} placeholder="e.g. Office" value={newAddr.label} onChange={(e) => setNewAddr({ ...newAddr, label: e.target.value })} />
          </Field>
          <Field label="Address line">
            <input className={inputCls} placeholder="House / flat, street, area" value={newAddr.line} onChange={(e) => setNewAddr({ ...newAddr, line: e.target.value })} />
          </Field>
          <Field label="City & PIN">
            <input className={inputCls} placeholder="City, State PIN" value={newAddr.city} onChange={(e) => setNewAddr({ ...newAddr, city: e.target.value })} />
          </Field>
        </div>
      </Modal>
    </div>
  )
}
