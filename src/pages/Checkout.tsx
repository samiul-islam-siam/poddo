import { LuGift, LuMailOpen } from 'react-icons/lu'
import { useState, type FormEvent, type InputHTMLAttributes, type ReactNode } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useCart } from '../context/cart'
import { site, type DeliveryZone } from '../data/site'
import { advanceDue, deliveryFee, getUtm, newOrderId, saveOrder, taka, whatsappLink, type Order } from '../lib/utils'

const BD_PHONE = /^(?:\+?88)?01[3-9]\d{8}$/

export default function Checkout() {
  const { rows, subtotal, clear } = useCart()
  const navigate = useNavigate()
  const [zone, setZone] = useState<DeliveryZone>('insideDhaka')
  const [payment, setPayment] = useState(site.paymentMethods[0])
  const [isGift, setIsGift] = useState(false)
  const [errors, setErrors] = useState<Record<string, string>>({})

  const delivery = deliveryFee(zone)
  const total = subtotal + delivery
  const advance = advanceDue(rows, delivery)

  if (!rows.length) {
    return (
      <div className="container-x py-20 text-center">
        <h1 className="font-display text-4xl font-bold">Nothing to check out yet</h1>
        <Link to="/shop" className="btn-primary mt-8">
          Explore the collection
        </Link>
      </div>
    )
  }

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const data = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>
    const errs: Record<string, string> = {}
    if (data.name.trim().length < 2) errs.name = 'Please enter your full name.'
    if (!BD_PHONE.test(data.phone.replace(/[\s-]/g, ''))) errs.phone = 'Enter a valid Bangladeshi mobile number, e.g. 01712345678.'
    if (data.address.trim().length < 8) errs.address = 'Please enter your full address (house, road, area).'
    if (!data.area.trim()) errs.area = 'Please enter your area / thana and district.'
    setErrors(errs)
    if (Object.keys(errs).length) return

    const order: Order = {
      id: newOrderId(),
      createdAt: new Date().toISOString(),
      customer: {
        name: data.name.trim(),
        phone: data.phone.trim(),
        email: data.email.trim() || undefined,
        address: data.address.trim(),
        area: data.area.trim(),
        note: data.note.trim() || undefined,
        giftNote: isGift ? data.giftNote?.trim() || undefined : undefined,
      },
      zone,
      payment,
      items: rows.map((r) => ({ slug: r.slug, name: r.product.name, variant: r.variant, price: r.product.price, qty: r.qty })),
      subtotal,
      delivery,
      total,
      advance,
      utm: getUtm(),
    }
    saveOrder(order)
    clear()
    navigate(`/order/${order.id}`)
  }

  const chatText = `Hi Poddo! I want to order:\n${rows
    .map((r) => `• ${r.product.name} (${r.product.nameBn})${r.variant ? `, size ${r.variant}` : ''} × ${r.qty}`)
    .join('\n')}\nSubtotal: ${taka(subtotal)}`

  return (
    <div className="container-x py-10">
      <h1 className="font-display text-5xl font-bold text-cocoa">Checkout</h1>
      <p className="mt-2 text-cocoa-light">No account needed. We confirm every order personally before shipping.</p>

      <form onSubmit={onSubmit} noValidate className="mt-8 grid gap-8 lg:grid-cols-[1fr_380px]">
        <div className="space-y-6">
          <Section title="1. Your details">
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Full name" name="name" error={errors.name} autoComplete="name" />
              <Field label="Mobile number" name="phone" type="tel" inputMode="tel" placeholder="01XXXXXXXXX" error={errors.phone} autoComplete="tel" />
              <Field label="Email (optional)" name="email" type="email" autoComplete="email" className="sm:col-span-2" />
            </div>
          </Section>

          <Section title="2. Delivery">
            <div className="grid gap-3 sm:grid-cols-2">
              {(['insideDhaka', 'outsideDhaka'] as const).map((z) => (
                <Choice key={z} checked={zone === z} onChange={() => setZone(z)} name="zone">
                  <span className="block font-medium">{site.delivery[z].label}</span>
                  <span className="text-sm text-cocoa-light">
                    {site.delivery[z].days} · {taka(site.delivery[z].fee)}
                  </span>
                </Choice>
              ))}
            </div>
            <div className="mt-4 grid gap-4">
              <Field label="Full address" name="address" placeholder="House, road, block" error={errors.address} autoComplete="street-address" />
              <Field label="Area / Thana, District" name="area" placeholder="e.g. Dhanmondi, Dhaka" error={errors.area} />
              <Field label="Note for us (optional)" name="note" placeholder="Custom size, preferred delivery time…" />
            </div>
          </Section>

          <Section title="3. Gift note">
            <label className="flex cursor-pointer items-center gap-3">
              <input type="checkbox" checked={isGift} onChange={(e) => setIsGift(e.target.checked)} className="h-4 w-4 accent-terracotta-700" />
              <span className="flex items-center gap-2">
                <LuMailOpen className="size-4 shrink-0 text-terracotta-700" aria-hidden="true" />
                This is a gift — add a free handwritten note (chirkut)
              </span>
            </label>
            {isGift && (
              <label className="mt-3 block">
                <span className="text-sm font-medium text-cocoa">Your message</span>
                <textarea name="giftNote" rows={3} maxLength={200} className="input mt-1" placeholder="Shubho Bijoya! With love…" />
              </label>
            )}
          </Section>

          <Section title="4. Advance payment">
            <p className="text-sm text-cocoa-light">
              Poddo is a small, new business, so we take a small advance before shipping: the <strong>delivery charge</strong> for everyday
              sarees, and <strong>{Math.round(site.premiumAdvanceRate * 100)}% of the price</strong> for Panjabi, premium and custom pieces. The
              rest is cash on delivery.
            </p>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {site.paymentMethods.map((m) => (
                <Choice key={m} checked={payment === m} onChange={() => setPayment(m)} name="payment">
                  <span className="font-medium">Advance via {m}</span>
                </Choice>
              ))}
            </div>
            <p className="mt-3 rounded-xl bg-gold-100 p-3 text-sm text-gold-700">
              After placing the order, send <strong>{taka(advance)}</strong> to our {payment} number <strong>{site.bkashNumber}</strong> (Send
              Money) and message us the transaction ID.
            </p>
          </Section>
        </div>

        <aside className="h-fit rounded-2xl bg-white/70 p-6 ring-1 ring-cocoa/10 lg:sticky lg:top-24">
          <h2 className="font-semibold text-cocoa">Order summary</h2>
          <ul className="mt-4 divide-y divide-cocoa/10 text-sm">
            {rows.map((r) => (
              <li key={`${r.slug}-${r.variant}`} className="flex justify-between gap-3 py-2">
                <span>
                  {r.product.name}
                  {r.variant && <span className="text-cocoa-light"> · {r.variant}</span>} × {r.qty}
                </span>
                <span className="font-medium">{taka(r.product.price * r.qty)}</span>
              </li>
            ))}
          </ul>
          <dl className="mt-4 space-y-2 border-t border-cocoa/10 pt-4 text-sm">
            <div className="flex justify-between">
              <dt>Subtotal</dt>
              <dd>{taka(subtotal)}</dd>
            </div>
            <div className="flex justify-between">
              <dt>Delivery</dt>
              <dd>{taka(delivery)}</dd>
            </div>
            <div className="flex justify-between border-t border-cocoa/10 pt-2 text-base font-bold">
              <dt>Total</dt>
              <dd>{taka(total)}</dd>
            </div>
            <div className="flex justify-between text-terracotta-700">
              <dt>Advance now ({payment})</dt>
              <dd className="font-semibold">{taka(advance)}</dd>
            </div>
            <div className="flex justify-between text-cocoa-light">
              <dt>Cash on delivery</dt>
              <dd>{taka(total - advance)}</dd>
            </div>
          </dl>
          <p className="mt-4 rounded-xl bg-dusty-100 p-3 text-xs text-cocoa">
            <LuGift className="mr-1.5 inline size-4 align-[-3px] text-terracotta-700" aria-hidden="true" />
            {site.launchOffer.title}: {site.launchOffer.lines.join('; ')}.
          </p>
          <button type="submit" className="btn-primary mt-6 w-full">
            Place order · {taka(total)}
          </button>
          <p className="mt-3 text-center text-xs text-cocoa-light">
            By ordering you agree to our{' '}
            <Link to="/policies/shipping" className="underline">
              shipping & advance
            </Link>{' '}
            and{' '}
            <Link to="/policies/returns" className="underline">
              return
            </Link>{' '}
            policies.
          </p>
          <div className="mt-5 border-t border-cocoa/10 pt-5 text-center">
            <p className="text-sm text-cocoa-light">Prefer to chat?</p>
            <a href={whatsappLink(chatText)} target="_blank" rel="noreferrer" className="mt-1 inline-block text-sm font-semibold text-moss-700 hover:underline">
              Send this order on WhatsApp
            </a>
          </div>
        </aside>
      </form>
    </div>
  )
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="rounded-2xl bg-white/70 p-6 ring-1 ring-cocoa/10">
      <h2 className="mb-4 font-semibold text-cocoa">{title}</h2>
      {children}
    </section>
  )
}

function Choice({ checked, onChange, name, children }: { checked: boolean; onChange: () => void; name: string; children: ReactNode }) {
  return (
    <label className={`flex cursor-pointer items-start gap-3 rounded-xl p-4 ring-1 ${checked ? 'bg-dusty-50 ring-terracotta-500' : 'ring-cocoa/15'}`}>
      <input type="radio" name={name} checked={checked} onChange={onChange} className="mt-1 accent-terracotta-700" />
      <span>{children}</span>
    </label>
  )
}

type FieldProps = InputHTMLAttributes<HTMLInputElement> & { label: string; name: string; error?: string }

function Field({ label, name, error, className = '', ...rest }: FieldProps) {
  return (
    <label className={`block ${className}`}>
      <span className="text-sm font-medium text-cocoa">{label}</span>
      <input
        name={name}
        aria-invalid={!!error}
        aria-describedby={error ? `${name}-error` : undefined}
        className={`input mt-1 ${error ? 'border-red-400' : ''}`}
        {...rest}
      />
      {error && (
        <span id={`${name}-error`} className="mt-1 block text-xs text-red-600">
          {error}
        </span>
      )}
    </label>
  )
}
