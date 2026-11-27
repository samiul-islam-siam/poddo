import { needsPercentAdvance, type Product } from '../data/products'
import { site, type DeliveryZone } from '../data/site'

export function taka(amount: number) {
  return `${site.currency}${amount.toLocaleString('en-IN')}`
}

export function deliveryFee(zone: DeliveryZone) {
  return site.delivery[zone].fee
}

// Poddo asks for an advance before shipping: the delivery charge for
// everyday sarees, plus 30% of the price of premium/Panjabi/custom pieces.
export function advanceDue(lines: { product: Product; qty: number }[], delivery: number) {
  const percentPart = lines
    .filter((l) => needsPercentAdvance(l.product))
    .reduce((n, l) => n + l.product.price * l.qty * site.premiumAdvanceRate, 0)
  return Math.round(delivery + percentPart)
}

export function whatsappLink(text: string) {
  return `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(text)}`
}

// Browser storage can be unavailable (private mode, blocked site data),
// so every access is guarded and falls back silently.
export function readStore<T>(storage: 'local' | 'session', key: string, fallback: T): T {
  try {
    const store = storage === 'local' ? localStorage : sessionStorage
    const raw = store.getItem(key)
    return raw ? (JSON.parse(raw) as T) : fallback
  } catch {
    return fallback
  }
}

export function writeStore(storage: 'local' | 'session', key: string, value: unknown) {
  try {
    const store = storage === 'local' ? localStorage : sessionStorage
    store.setItem(key, JSON.stringify(value))
  } catch {
    // ignore
  }
}

// ── Launch tracking ──────────────────────────────────────────
export type Utm = { source?: string; medium?: string; campaign?: string }

export const LAUNCH_UTM_PATH = '/?utm_source=facebook&utm_medium=social&utm_campaign=launch90'

export function captureUtm(search: string) {
  const params = new URLSearchParams(search)
  const utm: Utm = {
    source: params.get('utm_source') ?? undefined,
    medium: params.get('utm_medium') ?? undefined,
    campaign: params.get('utm_campaign') ?? undefined,
  }
  if (utm.source || utm.campaign) writeStore('session', 'poddo-utm', utm)
}

export function getUtm(): Utm {
  return readStore<Utm>('session', 'poddo-utm', {})
}

// ── Mock orders (frontend only, stored in this browser) ──────
export type OrderItem = { slug: string; name: string; variant?: string; price: number; qty: number }
export type Order = {
  id: string
  createdAt: string
  customer: { name: string; phone: string; email?: string; address: string; area: string; note?: string; giftNote?: string }
  zone: DeliveryZone
  payment: string
  items: OrderItem[]
  subtotal: number
  delivery: number
  total: number
  advance: number
  utm: Utm
}

export function saveOrder(order: Order) {
  const orders = readStore<Order[]>('local', 'poddo-orders', [])
  writeStore('local', 'poddo-orders', [order, ...orders].slice(0, 20))
}

export function findOrder(id: string, phone?: string) {
  const orders = readStore<Order[]>('local', 'poddo-orders', [])
  const clean = (s: string) => s.replace(/\D/g, '').slice(-10)
  return orders.find(
    (o) => o.id.toUpperCase() === id.trim().toUpperCase() && (!phone || clean(o.customer.phone) === clean(phone)),
  )
}

export function newOrderId() {
  return `PD-${Date.now().toString(36).toUpperCase().slice(-6)}`
}

export const orderStages = ['Order placed', 'Advance received & confirmed', 'Packed with love', 'Handed to courier', 'Delivered']

// Demo progression: advances one stage every few minutes after the order was placed.
export function orderStage(order: Order) {
  const minutes = (Date.now() - new Date(order.createdAt).getTime()) / 60000
  return Math.min(orderStages.length - 1, Math.floor(minutes / 3))
}
