import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowRight, Droplets, Truck, ReceiptText } from 'lucide-react'
import { Button, Logo } from '../components/ui'

const SLIDES = [
  {
    icon: Droplets,
    tint: 'bg-sky-50 text-sky-600',
    title: 'Three services, expertly done',
    body: 'Wash & Fold, Ironing, and Dry Wash — handled at a professional facility with 10 high-capacity machines, not a back room.',
  },
  {
    icon: Truck,
    tint: 'bg-primary-50 text-primary-600',
    title: 'Doorstep pickup & delivery',
    body: 'Pick a slot, hand over your basket, and track every stage live — from pickup to washing to out-for-delivery.',
  },
  {
    icon: ReceiptText,
    tint: 'bg-amber-50 text-amber-600',
    title: 'Honest per-pair pricing',
    body: 'Wash & Fold ₹30, Ironing ₹30, Dry Wash ₹100 per pair. The estimate you see is exactly what you pay.',
  },
]

const finishOnboarding = () => {
  try {
    localStorage.setItem('lavendo:onboarded', '1')
  } catch { /* ignore */ }
}

export default function Onboarding() {
  const navigate = useNavigate()
  const [index, setIndex] = useState(0)
  const [dir, setDir] = useState(1)
  const last = index === SLIDES.length - 1

  const go = (next) => {
    setDir(next > index ? 1 : -1)
    setIndex(Math.max(0, Math.min(SLIDES.length - 1, next)))
  }

  const done = () => {
    finishOnboarding()
    navigate('/auth')
  }
  const skip = () => {
    finishOnboarding()
    navigate('/')
  }

  const slide = SLIDES[index]

  return (
    <div className="flex min-h-dvh flex-col bg-white px-6 py-8">
      <div className="mx-auto flex w-full max-w-md flex-1 flex-col">
        <div className="flex items-center justify-between">
          <Logo />
          <button onClick={skip} className="text-sm font-semibold text-ink-400 transition-colors hover:text-ink-700">
            Skip
          </button>
        </div>

        <div className="relative flex flex-1 items-center overflow-hidden">
          <AnimatePresence mode="wait" custom={dir}>
            <motion.div
              key={index}
              custom={dir}
              initial={{ opacity: 0, x: dir * 60 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: dir * -60 }}
              transition={{ duration: 0.25, ease: 'easeOut' }}
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.6}
              onDragEnd={(_, info) => {
                if (info.offset.x < -70 && !last) go(index + 1)
                else if (info.offset.x > 70 && index > 0) go(index - 1)
              }}
              className="w-full cursor-grab active:cursor-grabbing"
            >
              <span className={`grid size-20 place-items-center rounded-3xl ${slide.tint}`}>
                <slide.icon className="size-10" />
              </span>
              <h1 className="mt-8 text-3xl font-extrabold leading-tight tracking-tight">{slide.title}</h1>
              <p className="mt-4 text-base leading-relaxed text-ink-500">{slide.body}</p>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="flex items-center justify-between pb-2">
          <div className="flex gap-2" role="tablist" aria-label="Onboarding progress">
            {SLIDES.map((_, i) => (
              <button
                key={i}
                role="tab"
                aria-selected={i === index}
                aria-label={`Slide ${i + 1}`}
                onClick={() => go(i)}
                className={`h-2 rounded-full transition-all duration-300 ${
                  i === index ? 'w-8 bg-primary-600' : 'w-2 bg-ink-200 hover:bg-ink-300'
                }`}
              />
            ))}
          </div>
          {last ? (
            <Button variant="accent" size="lg" onClick={done}>
              Get started <ArrowRight className="size-4" />
            </Button>
          ) : (
            <Button size="lg" onClick={() => go(index + 1)}>
              Next <ArrowRight className="size-4" />
            </Button>
          )}
        </div>
      </div>
    </div>
  )
}
