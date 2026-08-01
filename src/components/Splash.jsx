import { useEffect, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { useApp } from '../context/AppContext'

/*
 * Branded splash shown once per browser session on launch.
 * After ~1.8s it routes: signed-in user → /app, first-time visitor → /onboarding.
 * Deep links (any path other than "/") are never hijacked.
 */
export default function Splash() {
  const { user } = useApp()
  const navigate = useNavigate()
  const { pathname } = useLocation()
  const [show, setShow] = useState(() => {
    try {
      return pathname === '/' && !sessionStorage.getItem('lavendo:splashed')
    } catch {
      return false
    }
  })

  useEffect(() => {
    if (!show) return
    const t = setTimeout(() => {
      try {
        sessionStorage.setItem('lavendo:splashed', '1')
      } catch { /* ignore */ }
      setShow(false)
      let onboarded = false
      try {
        onboarded = !!localStorage.getItem('lavendo:onboarded')
      } catch { /* ignore */ }
      if (user) navigate('/app', { replace: true })
      else if (!onboarded) navigate('/onboarding', { replace: true })
    }, 1800)
    return () => clearTimeout(t)
  }, [show, user, navigate])

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          exit={{ opacity: 0, transition: { duration: 0.4 } }}
          className="fixed inset-0 z-[70] grid place-items-center bg-ink-900"
          aria-label="Lavendo is loading"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(50%_40%_at_50%_45%,rgb(13_148_136/0.25),transparent)]"
          />
          <div className="relative flex flex-col items-center">
            <motion.span
              initial={{ scale: 0.7, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: 'spring', stiffness: 220, damping: 18 }}
              className="grid size-20 place-items-center rounded-3xl bg-primary-600 shadow-float"
            >
              <svg viewBox="0 0 24 24" className="size-11" fill="none" aria-hidden="true">
                <motion.circle
                  cx="12" cy="13" r="6.5" stroke="#fff" strokeWidth="1.8"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.9, delay: 0.2, ease: 'easeInOut' }}
                />
                <motion.circle
                  cx="12" cy="13" r="2.4" stroke="#99f6e4" strokeWidth="1.5"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.8 }}
                />
                <motion.circle cx="7" cy="4.5" r="1.2" fill="#fbbf24"
                  animate={{ y: [0, -1.5, 0] }} transition={{ repeat: Infinity, duration: 1.6 }} />
                <motion.circle cx="12" cy="3.8" r="0.9" fill="#fff"
                  animate={{ y: [0, -1.5, 0] }} transition={{ repeat: Infinity, duration: 1.6, delay: 0.3 }} />
                <motion.circle cx="16.6" cy="4.8" r="1" fill="#99f6e4"
                  animate={{ y: [0, -1.5, 0] }} transition={{ repeat: Infinity, duration: 1.6, delay: 0.6 }} />
              </svg>
            </motion.span>
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="mt-5 font-display text-2xl font-extrabold tracking-tight text-white"
            >
              Lavendo
            </motion.p>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7 }}
              className="mt-1 text-sm text-ink-400"
            >
              Laundry, handled beautifully.
            </motion.p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
