import { forwardRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Link } from 'react-router-dom'
import { X, Minus, Plus, CheckCircle2, AlertTriangle, Info, Star, Inbox } from 'lucide-react'
import { useApp } from '../context/AppContext'

/* ---------------------------------- Logo ---------------------------------- */

export function Logo({ className = '', dark = false }) {
  return (
    <span className={`inline-flex items-center gap-2 ${className}`}>
      <span className="grid size-8 place-items-center rounded-xl bg-primary-600 shadow-sm">
        <svg viewBox="0 0 24 24" className="size-5" fill="none" aria-hidden="true">
          <circle cx="12" cy="13" r="6.5" stroke="#fff" strokeWidth="1.8" />
          <circle cx="12" cy="13" r="2.4" stroke="#99f6e4" strokeWidth="1.5" />
          <circle cx="7" cy="4.5" r="1.2" fill="#fbbf24" />
          <circle cx="12" cy="3.8" r="0.9" fill="#fff" opacity="0.9" />
          <circle cx="16.6" cy="4.8" r="1" fill="#99f6e4" />
        </svg>
      </span>
      <span className={`font-display text-lg font-bold tracking-tight ${dark ? 'text-white' : 'text-ink-900'}`}>
        Lavendo
      </span>
    </span>
  )
}

/* --------------------------------- Button --------------------------------- */

const btnBase =
  'inline-flex items-center justify-center gap-2 font-semibold whitespace-nowrap transition-all duration-200 ease-out ' +
  'disabled:opacity-45 disabled:pointer-events-none active:scale-[0.98] select-none'

const btnVariants = {
  primary: 'bg-primary-600 text-white hover:bg-primary-700 shadow-sm hover:shadow-glow',
  accent: 'bg-accent-500 text-ink-900 hover:bg-accent-400 shadow-sm',
  secondary: 'bg-white text-ink-800 ring-1 ring-ink-200 hover:ring-ink-300 hover:bg-ink-50 shadow-sm',
  ghost: 'text-ink-600 hover:bg-ink-100 hover:text-ink-900',
  danger: 'bg-rose-600 text-white hover:bg-rose-700 shadow-sm',
}

const btnSizes = {
  sm: 'h-9 px-3.5 text-sm rounded-lg',
  md: 'h-11 px-5 text-sm rounded-xl',
  lg: 'h-12 px-7 text-base rounded-xl',
}

export const Button = forwardRef(function Button(
  { as, to, variant = 'primary', size = 'md', className = '', children, ...props },
  ref
) {
  const cls = `${btnBase} ${btnVariants[variant]} ${btnSizes[size]} ${className}`
  if (to) {
    return (
      <Link ref={ref} to={to} className={cls} {...props}>
        {children}
      </Link>
    )
  }
  const Comp = as || 'button'
  return (
    <Comp ref={ref} className={cls} {...props}>
      {children}
    </Comp>
  )
})

/* ---------------------------------- Card ----------------------------------- */

export function Card({ className = '', hover = false, children, ...props }) {
  return (
    <div
      className={`rounded-2xl bg-white shadow-card ring-1 ring-ink-900/5 ${
        hover ? 'transition-all duration-200 ease-out hover:-translate-y-0.5 hover:shadow-card-hover' : ''
      } ${className}`}
      {...props}
    >
      {children}
    </div>
  )
}

/* ---------------------------------- Badge ---------------------------------- */

const badgeTones = {
  neutral: 'bg-ink-100 text-ink-600',
  success: 'bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200/60',
  pending: 'bg-amber-50 text-amber-700 ring-1 ring-amber-200/60',
  progress: 'bg-sky-50 text-sky-700 ring-1 ring-sky-200/60',
  danger: 'bg-rose-50 text-rose-700 ring-1 ring-rose-200/60',
  primary: 'bg-primary-50 text-primary-700 ring-1 ring-primary-200/60',
}

export function Badge({ tone = 'neutral', dot = false, className = '', children }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ${badgeTones[tone]} ${className}`}
    >
      {dot && <span className="size-1.5 animate-pulse-dot rounded-full bg-current" />}
      {children}
    </span>
  )
}

export const statusTone = (status) =>
  status === 'delivered' ? 'success' : status === 'picked-up' ? 'pending' : 'progress'

/* ---------------------------------- Modal ---------------------------------- */

export function Modal({ open, onClose, title, children, footer }) {
  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && onClose?.()
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [open, onClose])

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-50 grid place-items-center p-4" role="dialog" aria-modal="true" aria-label={title}>
          <motion.button
            aria-label="Close dialog"
            className="absolute inset-0 bg-ink-900/40 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />
          <motion.div
            className="relative w-full max-w-md rounded-2xl bg-white p-6 shadow-float"
            initial={{ opacity: 0, y: 16, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
          >
            <div className="mb-4 flex items-start justify-between gap-4">
              <h3 className="text-lg font-bold">{title}</h3>
              <button
                onClick={onClose}
                aria-label="Close"
                className="grid size-8 place-items-center rounded-lg text-ink-400 transition-colors hover:bg-ink-100 hover:text-ink-700"
              >
                <X className="size-4" />
              </button>
            </div>
            <div className="text-sm text-ink-600">{children}</div>
            {footer && <div className="mt-6 flex justify-end gap-3">{footer}</div>}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}

/* ------------------------------ Stepper input ------------------------------ */

export function StepperInput({ value, onChange, min = 0, max = 200, label }) {
  const dec = () => onChange(Math.max(min, value - 1))
  const inc = () => onChange(Math.min(max, value + 1))
  return (
    <div className="inline-flex items-center rounded-xl bg-ink-100/80 p-1" role="group" aria-label={label}>
      <button
        onClick={dec}
        disabled={value <= min}
        aria-label={`Decrease ${label}`}
        className="grid size-9 place-items-center rounded-lg text-ink-600 transition-all duration-150 hover:bg-white hover:text-ink-900 hover:shadow-sm disabled:opacity-35"
      >
        <Minus className="size-4" />
      </button>
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={value}
          initial={{ y: -8, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 8, opacity: 0 }}
          transition={{ duration: 0.15 }}
          className="w-10 text-center text-sm font-bold tabular-nums text-ink-900"
          aria-live="polite"
        >
          {value}
        </motion.span>
      </AnimatePresence>
      <button
        onClick={inc}
        disabled={value >= max}
        aria-label={`Increase ${label}`}
        className="grid size-9 place-items-center rounded-lg bg-white text-primary-700 shadow-sm transition-all duration-150 hover:text-primary-600 disabled:opacity-35"
      >
        <Plus className="size-4" />
      </button>
    </div>
  )
}

/* ---------------------------------- Toast ---------------------------------- */

const toastIcons = {
  success: <CheckCircle2 className="size-5 text-emerald-500" />,
  error: <AlertTriangle className="size-5 text-rose-500" />,
  info: <Info className="size-5 text-sky-500" />,
}

export function ToastHost() {
  const { toasts, dismissToast } = useApp()
  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-20 z-[60] flex flex-col items-center gap-2 px-4 sm:bottom-6 sm:items-end sm:pr-6">
      <AnimatePresence>
        {toasts.map((t) => (
          <motion.div
            key={t.id}
            layout
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.97 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className="pointer-events-auto flex w-full max-w-sm items-center gap-3 rounded-xl bg-white/90 p-3.5 pr-2 shadow-float ring-1 ring-ink-900/10 backdrop-blur-md"
            role="status"
          >
            {toastIcons[t.tone] ?? toastIcons.info}
            <p className="flex-1 text-sm font-medium text-ink-800">{t.message}</p>
            <button
              onClick={() => dismissToast(t.id)}
              aria-label="Dismiss notification"
              className="grid size-7 place-items-center rounded-md text-ink-400 hover:bg-ink-100 hover:text-ink-700"
            >
              <X className="size-3.5" />
            </button>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  )
}

/* --------------------------------- Skeleton -------------------------------- */

export function Skeleton({ className = '' }) {
  return <div className={`skeleton ${className}`} aria-hidden="true" />
}

export function SkeletonCard() {
  return (
    <Card className="p-5">
      <div className="flex items-center gap-4">
        <Skeleton className="size-12 rounded-xl" />
        <div className="flex-1 space-y-2.5">
          <Skeleton className="h-3.5 w-2/5" />
          <Skeleton className="h-3 w-3/5" />
        </div>
      </div>
    </Card>
  )
}

/* -------------------------------- EmptyState ------------------------------- */

export function EmptyState({ icon: Icon = Inbox, title, body, action }) {
  return (
    <div className="flex flex-col items-center rounded-2xl border border-dashed border-ink-200 bg-white/60 px-6 py-14 text-center">
      <div className="mb-4 grid size-14 place-items-center rounded-2xl bg-primary-50 text-primary-600">
        <Icon className="size-7" />
      </div>
      <h3 className="text-base font-bold">{title}</h3>
      {body && <p className="mt-1.5 max-w-sm text-sm text-ink-500">{body}</p>}
      {action && <div className="mt-6">{action}</div>}
    </div>
  )
}

/* -------------------------------- StarRating ------------------------------- */

export function StarRating({ value, onChange, size = 'size-8', readOnly = false }) {
  return (
    <div className="flex gap-1" role={readOnly ? 'img' : 'radiogroup'} aria-label={`${value} of 5 stars`}>
      {[1, 2, 3, 4, 5].map((n) => (
        <button
          key={n}
          type="button"
          disabled={readOnly}
          onClick={() => onChange?.(n)}
          aria-label={`${n} star${n > 1 ? 's' : ''}`}
          className={`transition-transform duration-150 ${readOnly ? '' : 'hover:scale-115 active:scale-95'}`}
        >
          <Star
            className={`${size} transition-colors duration-150 ${
              n <= value ? 'fill-accent-400 text-accent-400' : 'fill-ink-100 text-ink-200'
            }`}
          />
        </button>
      ))}
    </div>
  )
}

/* ------------------------------- Form controls ------------------------------ */

export function Field({ label, hint, children }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-semibold text-ink-800">{label}</span>
      {children}
      {hint && <span className="mt-1 block text-xs text-ink-400">{hint}</span>}
    </label>
  )
}

export const inputCls =
  'h-11 w-full rounded-xl bg-white px-3.5 text-sm text-ink-900 ring-1 ring-ink-200 placeholder:text-ink-400 ' +
  'transition-shadow duration-150 focus:ring-2 focus:ring-primary-500 outline-none'

/* --------------------------------- Reveal ---------------------------------- */

export function Reveal({ children, delay = 0, y = 20, className = '', ...props }) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.5, delay, ease: [0.21, 0.65, 0.36, 1] }}
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  )
}

/* ------------------------------ Page heading -------------------------------- */

export function PageHeading({ title, sub, right }) {
  return (
    <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
      <div>
        <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">{title}</h1>
        {sub && <p className="mt-1 text-sm text-ink-500">{sub}</p>}
      </div>
      {right}
    </div>
  )
}
