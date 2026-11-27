import { LuCheck } from 'react-icons/lu'
import { useState, type FormEvent } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { site } from '../data/site'
import { findOrder, orderStage, orderStages, whatsappLink, type Order } from '../lib/utils'

export default function Track() {
  const [params] = useSearchParams()
  const [order, setOrder] = useState<Order | null>(() => findOrder(params.get('id') ?? '') ?? null)
  const [notFound, setNotFound] = useState(false)

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    const found = findOrder(String(data.get('id')), String(data.get('phone')))
    setOrder(found ?? null)
    setNotFound(!found)
  }

  const stage = order ? orderStage(order) : 0

  return (
    <div className="container-x max-w-2xl py-12">
      <h1 className="font-display text-5xl font-bold text-cocoa">Track your order</h1>
      <p className="mt-2 text-cocoa-light">Enter the order ID from your confirmation and the phone number you used.</p>

      <form onSubmit={onSubmit} className="mt-8 grid gap-3 rounded-2xl bg-white/70 p-6 ring-1 ring-cocoa/10 sm:grid-cols-[1fr_1fr_auto]">
        <input name="id" required placeholder="Order ID (e.g. PD-AB12CD)" defaultValue={params.get('id') ?? ''} className="input" aria-label="Order ID" />
        <input name="phone" required type="tel" placeholder="Phone number" className="input" aria-label="Phone number" />
        <button className="btn-primary">Track</button>
      </form>

      {notFound && (
        <p className="mt-6 rounded-2xl bg-gold-100 p-4 text-sm text-gold-700">
          We couldn't find that order. Check the ID and phone number, or{' '}
          <a href={whatsappLink('Hi Poddo! I need help tracking my order.')} className="font-semibold underline" target="_blank" rel="noreferrer">
            message us on WhatsApp
          </a>
          .
        </p>
      )}

      {order && (
        <section className="mt-8 rounded-2xl bg-white/70 p-6 ring-1 ring-cocoa/10" aria-label="Order status">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h2 className="font-semibold text-cocoa">Order {order.id}</h2>
            <p className="text-sm text-cocoa-light">Placed {new Date(order.createdAt).toLocaleString('en-GB')}</p>
          </div>
          <ol className="mt-6 space-y-0">
            {orderStages.map((s, i) => {
              const done = i <= stage
              return (
                <li key={s} className="relative flex gap-4 pb-6 last:pb-0">
                  {i < orderStages.length - 1 && (
                    <span className={`absolute top-6 left-[11px] h-full w-0.5 ${i < stage ? 'bg-moss-500' : 'bg-cocoa/15'}`} aria-hidden="true" />
                  )}
                  <span
                    className={`relative z-10 flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
                      done ? 'bg-moss-500 text-white' : 'bg-cocoa/15 text-cocoa-light'
                    }`}
                  >
                    {done ? <LuCheck className="size-3.5" strokeWidth={3} aria-hidden="true" /> : i + 1}
                  </span>
                  <span className={done ? 'font-medium text-cocoa' : 'text-cocoa-light/70'}>
                    {s}
                    {i === stage && i < orderStages.length - 1 && <span className="ml-2 text-xs font-semibold text-terracotta-700">Current</span>}
                  </span>
                </li>
              )
            })}
          </ol>
          <p className="mt-6 text-xs text-cocoa-light/70">Demo tracking: status advances automatically every few minutes.</p>

          {stage === orderStages.length - 1 && (
            <div className="mt-6 rounded-xl bg-dusty-100 p-4 text-sm">
              <p className="font-semibold text-terracotta-700">Delivered! How was your Poddo experience?</p>
              <p className="mt-1 text-cocoa-light">
                A quick review on our{' '}
                <a href={site.facebookUrl} target="_blank" rel="noreferrer" className="font-semibold underline">
                  Facebook page
                </a>{' '}
                helps other customers—and us—so much.
              </p>
            </div>
          )}
        </section>
      )}

      <p className="mt-10 text-center text-sm text-cocoa-light">
        Questions about delivery? Read our <Link to="/policies/shipping" className="underline">shipping policy</Link> or{' '}
        <Link to="/contact" className="underline">contact us</Link>.
      </p>
    </div>
  )
}
