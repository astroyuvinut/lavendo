import {
  Shirt, Wind, Sparkles, Truck, Droplets, Flame, PackageCheck, Home as HomeIcon,
} from 'lucide-react'

export const SERVICES = [
  {
    id: 'wash-fold',
    name: 'Wash & Fold',
    tagline: 'Everyday laundry, washed fresh and folded crisp.',
    price: 30,
    unit: 'pair',
    icon: Droplets,
    tint: 'bg-sky-50 text-sky-600',
    ring: 'ring-sky-200',
    description: 'Machine wash in premium detergent, tumble-dried and hand-folded. Perfect for daily wear.',
    eta: '24–48 hrs',
  },
  {
    id: 'ironing',
    name: 'Ironing',
    tagline: 'Steam-pressed, wrinkle-free, ready to wear.',
    price: 30,
    unit: 'pair',
    icon: Flame,
    tint: 'bg-amber-50 text-amber-600',
    ring: 'ring-amber-200',
    description: 'Professional steam press for a sharp, polished finish on every garment.',
    eta: '24 hrs',
  },
  {
    id: 'dry-wash',
    name: 'Dry Wash',
    tagline: 'Gentle care for delicates and premium fabrics.',
    price: 100,
    unit: 'pair',
    icon: Sparkles,
    tint: 'bg-violet-50 text-violet-600',
    ring: 'ring-violet-200',
    description: 'Solvent-based dry cleaning for suits, silks, woollens and embellished wear.',
    eta: '48–72 hrs',
  },
]

export const serviceById = (id) => SERVICES.find((s) => s.id === id)

export const TRACKING_STAGES = [
  { id: 'picked-up', label: 'Picked Up', icon: Truck, detail: 'Your clothes are with our pickup partner.' },
  { id: 'washing', label: 'Washing', icon: Droplets, detail: 'In one of our 10 high-capacity machines (100 pairs / cycle).' },
  { id: 'ironing', label: 'Ironing', icon: Flame, detail: 'Steam-pressed by our finishing team.' },
  { id: 'ready', label: 'Ready', icon: PackageCheck, detail: 'Packed and quality-checked at the facility.' },
  { id: 'out-for-delivery', label: 'Out for Delivery', icon: Truck, detail: 'On the way back to your doorstep.' },
  { id: 'delivered', label: 'Delivered', icon: HomeIcon, detail: 'Handed over. Fresh clothes, zero effort.' },
]

export const TIME_SLOTS = [
  { id: 'morning', label: 'Morning', window: '8:00 – 11:00 AM' },
  { id: 'noon', label: 'Afternoon', window: '12:00 – 3:00 PM' },
  { id: 'evening', label: 'Evening', window: '5:00 – 8:00 PM' },
]

export const DEFAULT_ADDRESSES = [
  {
    id: 'addr-1',
    label: 'Home',
    line: '14-2-88, Sai Nagar, 3rd Lane',
    city: 'Kakinada, Andhra Pradesh 533003',
    default: true,
  },
  {
    id: 'addr-2',
    label: 'Hostel',
    line: 'KIET Boys Hostel, Block C, Room 214',
    city: 'Korangi, Kakinada 533461',
    default: false,
  },
]

export const PAYMENT_METHODS = [
  { id: 'upi', label: 'UPI', hint: 'GPay, PhonePe, Paytm & more' },
  { id: 'card', label: 'Credit / Debit Card', hint: 'Visa, Mastercard, RuPay' },
  { id: 'netbanking', label: 'Net Banking', hint: 'All major Indian banks' },
  { id: 'wallet', label: 'Wallet', hint: 'Paytm, Amazon Pay' },
  { id: 'cod', label: 'Cash on Delivery', hint: 'Pay when your clothes arrive' },
]

export const SEED_ORDERS = [
  {
    id: 'LVD-2417',
    placedAt: '2026-07-30T09:20:00',
    items: [{ serviceId: 'wash-fold', qty: 8 }, { serviceId: 'ironing', qty: 8 }],
    total: 528,
    status: 'washing',
    address: DEFAULT_ADDRESSES[0],
    slot: { date: '2026-07-30', slotId: 'morning' },
    payment: 'upi',
    active: true,
  },
  {
    id: 'LVD-2381',
    placedAt: '2026-07-18T17:45:00',
    items: [{ serviceId: 'dry-wash', qty: 3 }],
    total: 315,
    status: 'delivered',
    address: DEFAULT_ADDRESSES[0],
    slot: { date: '2026-07-18', slotId: 'evening' },
    payment: 'card',
    active: false,
    rating: 5,
  },
  {
    id: 'LVD-2299',
    placedAt: '2026-07-04T11:05:00',
    items: [{ serviceId: 'wash-fold', qty: 12 }],
    total: 378,
    status: 'delivered',
    address: DEFAULT_ADDRESSES[1],
    slot: { date: '2026-07-04', slotId: 'noon' },
    payment: 'cod',
    active: false,
    rating: 4,
  },
]

export const SEED_NOTIFICATIONS = [
  {
    id: 'n1', type: 'order', title: 'Order LVD-2417 is being washed',
    body: 'Your clothes just entered the wash cycle. Next stop: ironing.',
    at: '2026-08-01T14:30:00', read: false,
  },
  {
    id: 'n2', type: 'order', title: 'Pickup completed',
    body: 'Our partner Ravi collected 16 pairs for order LVD-2417.',
    at: '2026-07-30T10:05:00', read: false,
  },
  {
    id: 'n3', type: 'offer', title: 'Weekend offer — 15% off Dry Wash',
    body: 'Use code FRESH15 on any dry-wash order above ₹300 this weekend.',
    at: '2026-07-29T08:00:00', read: true,
  },
  {
    id: 'n4', type: 'order', title: 'Order LVD-2381 delivered',
    body: 'Hope everything came back crisp! Tap to rate your experience.',
    at: '2026-07-19T18:22:00', read: true,
  },
]

export const FAQS = [
  {
    q: 'How is pricing calculated?',
    a: 'We price per pair: Wash & Fold at ₹30, Ironing at ₹30, and Dry Wash at ₹100. Your estimate is shown upfront before you pay — no hidden charges.',
  },
  {
    q: 'How long does an order take?',
    a: 'Wash & Fold and Ironing are typically back within 24–48 hours. Dry Wash takes 48–72 hours. Our facility runs 10 machines that each handle 100 pairs per cycle, so orders rarely queue.',
  },
  {
    q: 'Can I combine services in one order?',
    a: 'Yes. Add quantities against each service on the Add Items screen — for example 6 pairs washed and 4 pairs ironed — and everything is picked up together.',
  },
  {
    q: 'What if a garment is damaged or lost?',
    a: 'Every item is tagged and photographed at intake. In the rare case of damage or loss, we compensate up to 10× the service charge for that item within 48 hours.',
  },
  {
    q: 'Can I reschedule my pickup?',
    a: 'Yes — up to 2 hours before your slot, free of charge, from the order tracking screen or by contacting support.',
  },
  {
    q: 'Which payment methods do you accept?',
    a: 'UPI, credit/debit cards, net banking, wallets, and Cash on Delivery. All online payments are processed over a secure, PCI-compliant gateway.',
  },
]

export const inr = (n) => '₹' + n.toLocaleString('en-IN')

export const formatDate = (iso, opts = {}) =>
  new Date(iso).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', ...opts })

export const formatTime = (iso) =>
  new Date(iso).toLocaleTimeString('en-IN', { hour: 'numeric', minute: '2-digit' })
