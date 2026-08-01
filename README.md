# Lavendo — Laundry Service Web App

A premium laundry-service UI built with **React 18, Tailwind CSS v4, Framer Motion, and React Router**, implementing the complete 20-screen flow from the K-Hub screen-flow document: onboarding through service selection, checkout, payment, live tracking, and account management.

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
```

## The flow

Splash → Onboarding (first launch only) → Login/Sign-up → OTP (any 4 digits work) → Dashboard → Select Service → Add Items → Price Estimate → Address & Slot → Order Summary → Payment → Confirmation → Live Tracking.

Secondary screens: Order History (filters + reorder), Profile/Settings, Notifications, Help & Support (FAQ + tickets), Rate & Review, Logout.

## Highlights

- **Pricing per pair:** Wash & Fold ₹30 · Ironing ₹30 · Dry Wash ₹100
- **Coupon:** `FRESH15` — 15% off the Dry Wash portion when it is ₹300+
- **Live demo tracking:** the active order advances one stage every 40 seconds (Picked Up → Washing → Ironing → Ready → Out for Delivery → Delivered) and raises a notification at each step
- **Persistence:** session, basket, orders, addresses and notifications survive refresh via `localStorage` (`lavendo:*` keys)
- **Design system:** teal primary + amber accent, Sora/Inter type pairing, consistent elevation/radius/spacing scale, skeleton loaders, empty states, toasts, and accessible focus states throughout
- **Landing page:** scroll-linked parallax hero, kinetic type strips, and a pinned horizontal-scroll "how it works" section

## Structure

```
src/
  context/AppContext.jsx   # session, basket, orders, coupons, notifications, toasts
  components/              # ui.jsx (design system), AppShell, CheckoutSteps, Splash
  pages/                   # one file per screen
  data.js                  # services, pricing, seeds, formatters
```

Built by Yuvaraju Bondada · B.Tech CSE (AI), KIET Kakinada.
