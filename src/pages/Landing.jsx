import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion, useScroll, useTransform, useSpring } from 'framer-motion'
import {
  ArrowRight, ShieldCheck, Clock3, Truck, Star, MapPin, WashingMachine, ChevronRight,
  Droplets, PackageCheck, CalendarClock,
} from 'lucide-react'
import { Button, Card, Badge, Logo, Reveal } from '../components/ui'
import { SERVICES, inr } from '../data'

const TRUST = [
  { icon: Truck, title: 'Free doorstep pickup', body: 'Scheduled slots, morning to evening — we come to you.' },
  { icon: Clock3, title: '24–48 hr turnaround', body: '10 machines × 100 pairs per cycle. Your order never waits.' },
  { icon: ShieldCheck, title: 'Garment protection', body: 'Every item tagged, tracked and covered up to 10× its charge.' },
]

const REVIEWS = [
  {
    name: 'Ananya S.', role: 'Working professional, Kakinada',
    text: 'My shirts come back looking better than the dry cleaner I paid twice as much for. Pickup has never been late.',
  },
  {
    name: 'Rahul V.', role: 'Student, KIET',
    text: 'The live tracking is genuinely useful — I know exactly when my hostel laundry is out for delivery.',
  },
  {
    name: 'Meera K.', role: 'Homemaker',
    text: 'Dry wash for my silk sarees was flawless. Careful handling, honest pricing, zero drama.',
  },
]

const STEPS = [
  { n: '01', icon: CalendarClock, title: 'Book a slot', body: 'Pick your services, quantities and a pickup window that suits you. Price locked upfront.' },
  { n: '02', icon: Truck, title: 'We collect', body: 'A Lavendo partner arrives in your slot, tags and photographs every single item at your door.' },
  { n: '03', icon: Droplets, title: 'Expert care', body: 'Washed, steam-pressed or dry-cleaned at our 10-machine facility — 100 pairs per cycle, zero queues.' },
  { n: '04', icon: PackageCheck, title: 'Delivered back', body: 'Folded, packed and returned to your door within 48 hours. Track every stage live.' },
]

/* Top scroll progress bar */
function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 25, mass: 0.4 })
  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX, transformOrigin: '0% 50%' }}
      className="fixed inset-x-0 top-0 z-50 h-1 bg-gradient-to-r from-primary-600 via-primary-400 to-accent-400"
    />
  )
}

/* Auto-scrolling service ribbon */
function Marquee() {
  const items = ['WASH & FOLD', 'IRONING', 'DRY WASH', 'FREE PICKUP', '48 HR TURNAROUND', 'LIVE TRACKING']
  const row = [...items, ...items]
  return (
    <div className="overflow-hidden border-y border-ink-100 bg-white py-5" aria-hidden="true">
      <motion.div
        className="flex w-max items-center gap-10"
        animate={{ x: ['0%', '-50%'] }}
        transition={{ repeat: Infinity, ease: 'linear', duration: 26 }}
      >
        {row.map((t, i) => (
          <span key={i} className="flex items-center gap-10">
            <span className="font-display text-sm font-extrabold tracking-[0.25em] text-ink-300">{t}</span>
            <span className="size-1.5 rounded-full bg-ink-200" />
          </span>
        ))}
      </motion.div>
    </div>
  )
}

/* Hero with scroll parallax */
function Hero() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const yText = useTransform(scrollYProgress, [0, 1], [0, 90])
  const yCard = useTransform(scrollYProgress, [0, 1], [0, -110])
  const rotCard = useTransform(scrollYProgress, [0, 1], [0, -5])
  const yBlob = useTransform(scrollYProgress, [0, 1], [0, 220])
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0])

  return (
    <section ref={ref} className="relative overflow-hidden">
      <motion.div
        aria-hidden="true"
        style={{ y: yBlob }}
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_50%_at_70%_10%,var(--color-primary-50),transparent)]"
      />
      <motion.div
        aria-hidden="true"
        style={{ y: yBlob }}
        className="pointer-events-none absolute -left-24 top-1/2 size-72 rounded-full bg-accent-100/50 blur-3xl"
      />
      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-4 pb-24 pt-16 sm:px-6 lg:grid-cols-2 lg:pb-32 lg:pt-24">
        <motion.div style={{ y: yText, opacity: fade }}>
          <Reveal>
            <Badge tone="primary" className="mb-5">
              <MapPin className="size-3.5" /> Now serving Kakinada
            </Badge>
          </Reveal>
          <Reveal delay={0.05}>
            <h1 className="text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl">
              Laundry day,
              <span className="block bg-gradient-to-r from-primary-600 to-primary-400 bg-clip-text text-transparent">
                handled beautifully.
              </span>
            </h1>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-5 max-w-lg text-lg leading-relaxed text-ink-500">
              Schedule a pickup, and we wash, iron or dry-clean your clothes at our professional
              facility — then deliver them back crisp, folded and on time.
            </p>
          </Reveal>
          <Reveal delay={0.15} className="mt-8 flex flex-wrap items-center gap-4">
            <Button to="/auth" variant="accent" size="lg">
              Schedule a pickup <ArrowRight className="size-4" />
            </Button>
            <a
              href="#pricing"
              className="inline-flex h-12 items-center gap-1 text-sm font-semibold text-ink-700 transition-colors hover:text-primary-700"
            >
              See pricing <ChevronRight className="size-4" />
            </a>
          </Reveal>
          <Reveal delay={0.2} className="mt-10 flex items-center gap-3">
            <div className="flex -space-x-2" aria-hidden="true">
              {['bg-primary-200', 'bg-accent-200', 'bg-sky-200', 'bg-violet-200'].map((c, i) => (
                <span key={i} className={`size-8 rounded-full ${c} ring-2 ring-white`} />
              ))}
            </div>
            <p className="text-sm text-ink-500">
              <span className="font-bold text-ink-800">2,400+ customers</span> · rated{' '}
              <span className="inline-flex items-center gap-0.5 font-bold text-ink-800">
                4.9 <Star className="size-3.5 fill-accent-400 text-accent-400" />
              </span>
            </p>
          </Reveal>
        </motion.div>

        {/* Hero visual — live order mock, floating on scroll */}
        <motion.div style={{ y: yCard, rotate: rotCard }} className="relative">
          <div
            aria-hidden="true"
            className="absolute -inset-6 rounded-[2rem] bg-gradient-to-br from-primary-100/60 via-transparent to-accent-100/50 blur-2xl"
          />
          <Reveal delay={0.15} y={28}>
            <Card className="relative p-6 sm:p-8">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="grid size-11 place-items-center rounded-xl bg-primary-50 text-primary-600">
                    <WashingMachine className="size-6" />
                  </span>
                  <div>
                    <p className="text-sm font-bold text-ink-900">Order LVD-2417</p>
                    <p className="text-xs text-ink-400">16 pairs · Wash & Fold + Iron</p>
                  </div>
                </div>
                <Badge tone="progress" dot>Washing</Badge>
              </div>
              <div className="mt-6 space-y-3">
                {['Picked Up', 'Washing', 'Ironing', 'Ready', 'Delivered'].map((s, i) => (
                  <div key={s} className="flex items-center gap-3">
                    <motion.span
                      initial={{ scale: 0.6, opacity: 0 }}
                      whileInView={{ scale: 1, opacity: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.3 + i * 0.12 }}
                      className={`grid size-6 place-items-center rounded-full text-[10px] font-bold ${
                        i < 2 ? 'bg-primary-600 text-white' : i === 2 ? 'bg-primary-100 text-primary-700 ring-2 ring-primary-300' : 'bg-ink-100 text-ink-400'
                      }`}
                    >
                      {i + 1}
                    </motion.span>
                    <span className={`text-sm font-medium ${i < 2 ? 'text-ink-800' : 'text-ink-400'}`}>{s}</span>
                    {i === 1 && <span className="ml-auto text-xs font-semibold text-primary-600">In progress</span>}
                  </div>
                ))}
              </div>
              <div className="mt-6 flex items-center justify-between rounded-xl bg-ink-50 px-4 py-3">
                <span className="text-sm text-ink-500">Estimated delivery</span>
                <span className="text-sm font-bold text-ink-900">Tomorrow, 6 PM</span>
              </div>
            </Card>
          </Reveal>
        </motion.div>
      </div>
    </section>
  )
}

/* Kinetic type — two giant lines sliding opposite directions on scroll */
function KineticStrip() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const x1 = useTransform(scrollYProgress, [0, 1], ['6%', '-14%'])
  const x2 = useTransform(scrollYProgress, [0, 1], ['-14%', '6%'])
  const line = 'select-none whitespace-nowrap font-display font-extrabold leading-none tracking-tight'
  return (
    <section ref={ref} aria-hidden="true" className="overflow-hidden bg-ink-50/60 py-16 sm:py-24">
      <motion.p style={{ x: x1 }} className={`${line} text-[15vw] text-ink-900 sm:text-[9vw]`}>
        FRESH. CRISP. FOLDED. DELIVERED.
      </motion.p>
      <motion.p
        style={{ x: x2, WebkitTextStroke: '2px var(--color-ink-300)' }}
        className={`${line} mt-4 text-[15vw] text-transparent sm:text-[9vw]`}
      >
        WASH — IRON — DRY WASH — REPEAT —
      </motion.p>
    </section>
  )
}

/* Pinned horizontal-scroll "how it works" */
function HowItWorks() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref })
  const x = useTransform(scrollYProgress, [0.05, 0.95], ['2%', '-64%'])
  const progress = useTransform(scrollYProgress, [0.05, 0.95], ['0%', '100%'])

  return (
    <section id="how" ref={ref} className="relative h-[320vh] bg-ink-900">
      <div className="sticky top-0 flex h-screen flex-col justify-center overflow-hidden">
        <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
          <p className="text-xs font-bold uppercase tracking-[0.3em] text-primary-400">How it works</p>
          <div className="mt-2 flex flex-wrap items-end justify-between gap-4">
            <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
              Basket to wardrobe,
              <span className="text-primary-400"> in four moves.</span>
            </h2>
            <p className="mb-1 hidden text-sm text-ink-400 sm:block">Keep scrolling ↓</p>
          </div>
        </div>

        <motion.div style={{ x }} className="mt-10 flex w-max gap-6 pl-4 sm:mt-14 sm:pl-[max(1.5rem,calc((100vw-72rem)/2+1.5rem))]">
          {STEPS.map((s) => (
            <article
              key={s.n}
              className="group relative w-[78vw] shrink-0 overflow-hidden rounded-3xl bg-white/5 p-8 ring-1 ring-white/10 backdrop-blur-sm transition-colors duration-300 hover:bg-white/10 sm:w-[26rem] sm:p-10"
            >
              <span className="pointer-events-none absolute -right-4 -top-10 font-display text-[9rem] font-extrabold leading-none text-white/5 transition-colors duration-300 group-hover:text-primary-400/10">
                {s.n}
              </span>
              <span className="grid size-12 place-items-center rounded-2xl bg-primary-500/15 text-primary-400">
                <s.icon className="size-6" />
              </span>
              <h3 className="mt-8 text-2xl font-bold text-white">{s.title}</h3>
              <p className="mt-3 max-w-xs text-sm leading-relaxed text-ink-300">{s.body}</p>
            </article>
          ))}
          {/* End card */}
          <article className="flex w-[78vw] shrink-0 flex-col items-start justify-center rounded-3xl bg-gradient-to-br from-primary-600 to-primary-500 p-8 sm:w-[26rem] sm:p-10">
            <h3 className="text-3xl font-extrabold leading-tight text-white">
              That's it.
              <br />
              No laundry day.
            </h3>
            <Button to="/auth" variant="accent" size="lg" className="mt-8">
              Get started <ArrowRight className="size-4" />
            </Button>
          </article>
        </motion.div>

        {/* progress rail */}
        <div className="mx-auto mt-10 w-full max-w-6xl px-4 sm:mt-14 sm:px-6" aria-hidden="true">
          <div className="h-0.5 w-full rounded bg-white/10">
            <motion.div style={{ width: progress }} className="h-full rounded bg-primary-400" />
          </div>
        </div>
      </div>
    </section>
  )
}

/* Stats with count-up feel via reveal */
function Stats() {
  const STATS = [
    { value: '12,000+', label: 'orders delivered' },
    { value: '4.9', label: 'average rating' },
    { value: '48 hrs', label: 'max turnaround' },
    { value: '100%', label: 'tagged & tracked' },
  ]
  return (
    <section className="border-b border-ink-100 bg-white">
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-6 px-4 py-12 sm:px-6 md:grid-cols-4">
        {STATS.map((s, i) => (
          <Reveal key={s.label} delay={i * 0.05} className="text-center">
            <p className="font-display text-3xl font-extrabold text-ink-900 sm:text-4xl">{s.value}</p>
            <p className="mt-1 text-sm text-ink-500">{s.label}</p>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

export default function Landing() {
  return (
    <div className="bg-white">
      <ScrollProgress />

      {/* Nav */}
      <header className="sticky top-0 z-40 border-b border-ink-100 bg-white/80 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
          <Link to="/" aria-label="Lavendo home"><Logo /></Link>
          <nav className="hidden items-center gap-8 text-sm font-semibold text-ink-500 md:flex" aria-label="Landing">
            <a href="#services" className="transition-colors hover:text-ink-900">Services</a>
            <a href="#pricing" className="transition-colors hover:text-ink-900">Pricing</a>
            <a href="#how" className="transition-colors hover:text-ink-900">How it works</a>
          </nav>
          <div className="flex items-center gap-3">
            <Button to="/auth" variant="ghost" size="sm" className="hidden sm:inline-flex">Sign in</Button>
            <Button to="/auth" variant="accent" size="sm">Get started</Button>
          </div>
        </div>
      </header>

      <Hero />
      <Marquee />

      {/* Services + pricing */}
      <section id="services" className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28">
        <Reveal className="mx-auto mb-12 max-w-2xl text-center">
          <p className="text-xs font-bold uppercase tracking-[0.3em] text-primary-600">Services</p>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">Three services. One pickup.</h2>
          <p className="mt-3 text-ink-500">
            Transparent per-pair pricing — the amount you see on the estimate is the amount you pay.
          </p>
        </Reveal>
        <div id="pricing" className="grid gap-6 md:grid-cols-3">
          {SERVICES.map((s, i) => (
            <Reveal key={s.id} delay={i * 0.08}>
              <Card hover className="flex h-full flex-col p-7">
                <span className={`grid size-12 place-items-center rounded-2xl ${s.tint}`}>
                  <s.icon className="size-6" />
                </span>
                <h3 className="mt-5 text-xl font-bold">{s.name}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-500">{s.description}</p>
                <div className="mt-6 flex items-baseline gap-1">
                  <span className="font-display text-3xl font-extrabold text-ink-900">{inr(s.price)}</span>
                  <span className="text-sm text-ink-400">/ {s.unit}</span>
                </div>
                <p className="mt-1 text-xs font-semibold text-primary-600">Turnaround {s.eta}</p>
              </Card>
            </Reveal>
          ))}
        </div>
      </section>

      <KineticStrip />
      <HowItWorks />
      <Stats />

      {/* Trust + reviews */}
      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <div className="grid gap-6 md:grid-cols-3">
          {TRUST.map((t, i) => (
            <Reveal key={t.title} delay={i * 0.08}>
              <div className="flex gap-4">
                <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-primary-50 text-primary-600">
                  <t.icon className="size-5" />
                </span>
                <div>
                  <h3 className="font-bold text-ink-900">{t.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-ink-500">{t.body}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {REVIEWS.map((r, i) => (
            <Reveal key={r.name} delay={i * 0.08}>
              <Card className="flex h-full flex-col p-6">
                <div className="flex gap-0.5" aria-label="5 star rating">
                  {Array.from({ length: 5 }).map((_, j) => (
                    <Star key={j} className="size-4 fill-accent-400 text-accent-400" />
                  ))}
                </div>
                <p className="mt-4 flex-1 text-sm leading-relaxed text-ink-600">“{r.text}”</p>
                <div className="mt-5">
                  <p className="text-sm font-bold text-ink-900">{r.name}</p>
                  <p className="text-xs text-ink-400">{r.role}</p>
                </div>
              </Card>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Final CTA */}
      <section className="px-4 pb-20 sm:px-6">
        <Reveal className="mx-auto max-w-6xl overflow-hidden rounded-3xl bg-gradient-to-br from-primary-700 to-primary-500 px-6 py-16 text-center shadow-float sm:px-12">
          <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            Your last laundry day was yesterday.
          </h2>
          <p className="mx-auto mt-3 max-w-md text-primary-100">
            First pickup is free. Estimate upfront. Clothes back within 48 hours.
          </p>
          <Button to="/auth" variant="accent" size="lg" className="mt-8">
            Get started <ArrowRight className="size-4" />
          </Button>
        </Reveal>
      </section>

      {/* Footer */}
      <footer className="border-t border-ink-100 py-10">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 text-sm text-ink-400 sm:flex-row sm:px-6">
          <Logo />
          <p>© 2026 Lavendo Laundry Services · Kakinada, Andhra Pradesh</p>
          <div className="flex gap-6 font-semibold">
            <a href="#services" className="hover:text-ink-700">Services</a>
            <a href="#pricing" className="hover:text-ink-700">Pricing</a>
            <Link to="/auth" className="hover:text-ink-700">Sign in</Link>
          </div>
        </div>
      </footer>
    </div>
  )
}
