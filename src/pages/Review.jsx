import { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { PackageSearch, Send } from 'lucide-react'
import { Button, Card, StarRating, EmptyState, inputCls } from '../components/ui'
import { useApp } from '../context/AppContext'
import { formatDate, serviceById } from '../data'

const RATING_LABELS = ['', 'Poor', 'Could be better', 'Good', 'Great', 'Excellent!']
const CHIPS = ['On-time pickup', 'Fresh & clean', 'Neatly folded', 'Great packaging', 'Polite partner']

export default function Review() {
  const { orderId } = useParams()
  const { orders, rateOrder, pushToast } = useApp()
  const navigate = useNavigate()
  const order = orders.find((o) => o.id === orderId)
  const [rating, setRating] = useState(0)
  const [chips, setChips] = useState([])
  const [comment, setComment] = useState('')

  if (!order) {
    return (
      <EmptyState
        icon={PackageSearch}
        title="Order not found"
        body="We couldn't find that order to review."
        action={<Button to="/app/history">Back to orders</Button>}
      />
    )
  }

  const toggleChip = (c) =>
    setChips((prev) => (prev.includes(c) ? prev.filter((x) => x !== c) : [...prev, c]))

  const submit = () => {
    rateOrder(order.id, rating)
    pushToast('Thanks for the feedback — it keeps our standards high!')
    navigate('/app/history')
  }

  return (
    <div className="mx-auto max-w-lg">
      <Card className="p-8 text-center">
        <p className="text-xs font-bold uppercase tracking-wider text-ink-400">
          Order {order.id} · Delivered {formatDate(order.placedAt)}
        </p>
        <h1 className="mt-2 text-2xl font-bold tracking-tight">How did we do?</h1>
        <p className="mt-1.5 text-sm text-ink-500">
          {order.items.map((i) => `${i.qty} × ${serviceById(i.serviceId).name}`).join(' · ')}
        </p>

        <div className="mt-8 flex justify-center">
          <StarRating value={rating} onChange={setRating} size="size-10" />
        </div>
        <motion.p
          key={rating}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-3 h-5 text-sm font-bold text-primary-700"
          aria-live="polite"
        >
          {RATING_LABELS[rating]}
        </motion.p>

        {rating > 0 && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mt-6 text-left">
            <p className="mb-2.5 text-sm font-semibold text-ink-800">What went well?</p>
            <div className="flex flex-wrap gap-2">
              {CHIPS.map((c) => (
                <button
                  key={c}
                  onClick={() => toggleChip(c)}
                  aria-pressed={chips.includes(c)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all duration-150 ${
                    chips.includes(c)
                      ? 'bg-primary-600 text-white shadow-sm'
                      : 'bg-ink-100 text-ink-600 hover:bg-ink-200'
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
            <textarea
              className={`${inputCls} mt-4 h-24 resize-none py-3`}
              placeholder="Anything else you'd like us to know? (optional)"
              value={comment}
              onChange={(e) => setComment(e.target.value)}
            />
            <Button size="lg" className="mt-5 w-full" onClick={submit}>
              <Send className="size-4" /> Submit review
            </Button>
          </motion.div>
        )}

        <button
          onClick={() => navigate('/app/history')}
          className="mt-6 text-sm font-semibold text-ink-400 hover:text-ink-700"
        >
          Maybe later
        </button>
      </Card>
    </div>
  )
}
