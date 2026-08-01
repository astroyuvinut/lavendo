import { useEffect, useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowLeft, ShieldCheck, Loader2 } from 'lucide-react'
import { Button, Logo, Field, inputCls } from '../components/ui'
import { useApp } from '../context/AppContext'

export default function Auth() {
  const { setUser, pushToast } = useApp()
  const navigate = useNavigate()
  const [mode, setMode] = useState('signup') // signup | login | otp
  const [form, setForm] = useState({ name: '', phone: '', email: '' })
  const [error, setError] = useState('')
  const [sending, setSending] = useState(false)

  const sendOtp = (e) => {
    e.preventDefault()
    setError('')
    if (!/^\d{10}$/.test(form.phone)) {
      setError('Please enter a valid 10-digit mobile number.')
      return
    }
    if (mode === 'signup' && form.name.trim().length < 2) {
      setError('Please tell us your name.')
      return
    }
    setSending(true)
    setTimeout(() => {
      setSending(false)
      setMode('otp')
    }, 900)
  }

  const onVerified = () => {
    setUser({ name: form.name.trim() || 'Lavendo Customer', phone: '+91 ' + form.phone, email: form.email })
    pushToast(`Welcome${form.name ? ', ' + form.name.split(' ')[0] : ''}! You're all set.`)
    navigate('/app')
  }

  return (
    <div className="grid min-h-dvh lg:grid-cols-2">
      {/* Brand panel */}
      <div className="relative hidden overflow-hidden bg-ink-900 p-12 text-white lg:flex lg:flex-col">
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(70%_60%_at_20%_20%,rgb(13_148_136/0.35),transparent)]"
        />
        <Link to="/" className="relative" aria-label="Back to landing page"><Logo dark /></Link>
        <div className="relative mt-auto max-w-md">
          <h1 className="text-4xl font-extrabold leading-tight tracking-tight text-white">
            Fresh clothes,
            <br />
            zero effort.
          </h1>
          <p className="mt-4 leading-relaxed text-ink-300">
            Join 2,400+ customers who stopped worrying about laundry day. Doorstep pickup,
            professional care, live tracking.
          </p>
          <div className="mt-8 flex items-center gap-3 rounded-2xl bg-white/5 p-4 ring-1 ring-white/10 backdrop-blur">
            <ShieldCheck className="size-8 shrink-0 text-primary-400" />
            <p className="text-sm text-ink-200">
              Your number is only used for order updates and secure sign-in. No spam, ever.
            </p>
          </div>
        </div>
      </div>

      {/* Form panel */}
      <div className="flex flex-col px-6 py-8 sm:px-12">
        <div className="flex items-center justify-between lg:justify-end">
          <Link to="/" className="lg:hidden" aria-label="Back to landing page"><Logo /></Link>
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink-500 transition-colors hover:text-ink-900"
          >
            <ArrowLeft className="size-4" /> Back to site
          </Link>
        </div>

        <div className="mx-auto flex w-full max-w-sm flex-1 flex-col justify-center py-10">
          <AnimatePresence mode="wait">
            {mode !== 'otp' ? (
              <motion.div
                key="creds"
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -16 }}
                transition={{ duration: 0.2 }}
              >
                <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
                  {mode === 'signup' ? 'Create your account' : 'Welcome back'}
                </h2>
                <p className="mt-2 text-sm text-ink-500">
                  {mode === 'signup'
                    ? "We'll verify your mobile number with a one-time password."
                    : 'Sign in with your registered mobile number.'}
                </p>

                <form onSubmit={sendOtp} className="mt-8 space-y-5" noValidate>
                  {mode === 'signup' && (
                    <Field label="Full name">
                      <input
                        className={inputCls}
                        placeholder="e.g. Yuvaraju Bondada"
                        value={form.name}
                        autoComplete="name"
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                      />
                    </Field>
                  )}
                  <Field label="Mobile number">
                    <div className="flex">
                      <span className="inline-flex h-11 items-center rounded-l-xl bg-ink-100 px-3.5 text-sm font-semibold text-ink-600 ring-1 ring-ink-200">
                        +91
                      </span>
                      <input
                        className={`${inputCls} rounded-l-none`}
                        placeholder="10-digit number"
                        inputMode="numeric"
                        autoComplete="tel-national"
                        maxLength={10}
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value.replace(/\D/g, '') })}
                      />
                    </div>
                  </Field>
                  {mode === 'signup' && (
                    <Field label="Email" hint="Optional — for invoices and receipts.">
                      <input
                        className={inputCls}
                        type="email"
                        placeholder="you@example.com"
                        autoComplete="email"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                      />
                    </Field>
                  )}

                  {error && (
                    <p role="alert" className="rounded-lg bg-rose-50 px-3.5 py-2.5 text-sm font-medium text-rose-700">
                      {error}
                    </p>
                  )}

                  <Button type="submit" size="lg" className="w-full" disabled={sending}>
                    {sending && <Loader2 className="size-4 animate-spin" />}
                    {sending ? 'Sending OTP…' : 'Continue'}
                  </Button>
                </form>

                <div className="my-6 flex items-center gap-4 text-xs font-semibold uppercase tracking-wider text-ink-300">
                  <span className="h-px flex-1 bg-ink-200" /> or <span className="h-px flex-1 bg-ink-200" />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <Button variant="secondary" onClick={() => pushToast('Google sign-in is a demo stub.', 'info')}>
                    <GoogleMark /> Google
                  </Button>
                  <Button variant="secondary" onClick={() => pushToast('Apple sign-in is a demo stub.', 'info')}>
                     Apple
                  </Button>
                </div>

                <p className="mt-8 text-center text-sm text-ink-500">
                  {mode === 'signup' ? 'Already have an account?' : 'New to Lavendo?'}{' '}
                  <button
                    onClick={() => { setMode(mode === 'signup' ? 'login' : 'signup'); setError('') }}
                    className="font-bold text-primary-700 hover:text-primary-600"
                  >
                    {mode === 'signup' ? 'Sign in' : 'Create an account'}
                  </button>
                </p>
              </motion.div>
            ) : (
              <OtpStep key="otp" phone={form.phone} onBack={() => setMode('signup')} onVerified={onVerified} />
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  )
}

function OtpStep({ phone, onBack, onVerified }) {
  const [digits, setDigits] = useState(['', '', '', ''])
  const [timer, setTimer] = useState(24)
  const [verifying, setVerifying] = useState(false)
  const [error, setError] = useState('')
  const refs = [useRef(), useRef(), useRef(), useRef()]

  useEffect(() => {
    refs[0].current?.focus()
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (timer <= 0) return
    const t = setTimeout(() => setTimer((x) => x - 1), 1000)
    return () => clearTimeout(t)
  }, [timer])

  const verify = (next = digits) => {
    if (!next.every(Boolean)) {
      setError('Please enter the 4-digit code.')
      return
    }
    setVerifying(true)
    setTimeout(onVerified, 1000)
  }

  const setDigit = (i, v) => {
    const val = v.replace(/\D/g, '').slice(-1)
    const next = [...digits]
    next[i] = val
    setDigits(next)
    setError('')
    if (val && i < 3) refs[i + 1].current?.focus()
    if (val && i === 3 && next.every(Boolean)) verify(next)
  }

  const onKeyDown = (i, e) => {
    if (e.key === 'Backspace' && !digits[i] && i > 0) refs[i - 1].current?.focus()
  }

  return (
    <motion.div
      initial={{ opacity: 0, x: 16 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 16 }}
      transition={{ duration: 0.2 }}
    >
      <button
        onClick={onBack}
        className="mb-6 inline-flex items-center gap-1.5 text-sm font-semibold text-ink-500 hover:text-ink-900"
      >
        <ArrowLeft className="size-4" /> Change number
      </button>
      <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">Verify your number</h2>
      <p className="mt-2 text-sm text-ink-500">
        We sent a 4-digit code to <span className="font-bold text-ink-800">+91 {phone}</span>.
        <span className="block text-xs text-ink-400">(Demo: any 4 digits work.)</span>
      </p>

      <div className="mt-8 flex gap-3" role="group" aria-label="One-time password">
        {digits.map((d, i) => (
          <input
            key={i}
            ref={refs[i]}
            value={d}
            onChange={(e) => setDigit(i, e.target.value)}
            onKeyDown={(e) => onKeyDown(i, e)}
            inputMode="numeric"
            maxLength={2}
            aria-label={`Digit ${i + 1}`}
            className="size-14 rounded-xl bg-white text-center font-display text-xl font-bold text-ink-900 ring-1 ring-ink-200 transition-shadow focus:ring-2 focus:ring-primary-500 outline-none"
          />
        ))}
      </div>

      {error && (
        <p role="alert" className="mt-4 rounded-lg bg-rose-50 px-3.5 py-2.5 text-sm font-medium text-rose-700">
          {error}
        </p>
      )}

      <Button size="lg" className="mt-8 w-full" onClick={() => verify()} disabled={verifying}>
        {verifying && <Loader2 className="size-4 animate-spin" />}
        {verifying ? 'Verifying…' : 'Verify & continue'}
      </Button>

      <p className="mt-6 text-center text-sm text-ink-500">
        {timer > 0 ? (
          <>Resend code in <span className="font-bold tabular-nums text-ink-800">0:{String(timer).padStart(2, '0')}</span></>
        ) : (
          <button onClick={() => setTimer(24)} className="font-bold text-primary-700 hover:text-primary-600">
            Resend code
          </button>
        )}
      </p>
    </motion.div>
  )
}

function GoogleMark() {
  return (
    <svg viewBox="0 0 24 24" className="size-4" aria-hidden="true">
      <path fill="#4285F4" d="M23.5 12.3c0-.9-.1-1.5-.3-2.2H12v4h6.5c-.1 1.1-.8 2.7-2.4 3.8l3.7 2.8c2.2-2 3.7-5 3.7-8.4z" />
      <path fill="#34A853" d="M12 24c3.2 0 5.9-1 7.9-2.9l-3.7-2.8c-1 .7-2.4 1.2-4.2 1.2-3.2 0-5.9-2.1-6.9-5l-3.8 2.9C3.3 21.3 7.3 24 12 24z" />
      <path fill="#FBBC05" d="M5.1 14.5c-.3-.7-.4-1.5-.4-2.5s.2-1.8.4-2.5L1.3 6.6C.5 8.3 0 10.1 0 12s.5 3.7 1.3 5.4l3.8-2.9z" />
      <path fill="#EA4335" d="M12 4.7c1.8 0 3 .8 3.7 1.4L19 3C17 1.1 14.6 0 12 0 7.3 0 3.3 2.7 1.3 6.6l3.8 2.9c1-2.9 3.7-4.8 6.9-4.8z" />
    </svg>
  )
}
