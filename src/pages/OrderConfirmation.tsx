import type { ReactNode } from 'react'
import type { IconType } from 'react-icons'
import { LuMailOpen, LuPaintbrush, LuTruck, LuWallet } from 'react-icons/lu'
import { Link, useParams } from 'react-router-dom'
import { SocialLinks } from '../components/TrustBadges'
import { site } from '../data/site'
import { findOrder, taka, whatsappLink } from '../lib/utils'

export default function OrderConfirmation() {
  const { id = '' } = useParams()
  const order = findOrder(id)

  if (!order) {
    return (
      <div className="container-x py-20 text-center">
        <h1 className="font-display text-4xl font-bold">Order not found</h1>
        <p className="mt-3 text-cocoa-light">Try the Track Order page with your order ID and phone number.</p>
        <Link to="/track" className="btn-primary mt-8">
          Track order
        </Link>
      </div>
    )
  }

  return (
    <div className="container-x max-w-2xl py-12">
      <div className="text-center">
        <img src="/images/brand/thank-you.jpg" alt="Thank you for choosing Poddo" className="mx-auto w-40 rounded-full shadow-md" />
        <h1 className="mt-6 font-display text-5xl font-bold text-cocoa">
          Thank you, {order.customer.name.split(' ')[0]}! <span className="font-bangla text-3xl text-dusty-700">(ধন্যবাদ)</span>
        </h1>
        <p className="mt-2 text-cocoa-light">Your order has been placed. We will contact {order.customer.phone} shortly to confirm it.</p>
        <p className="mt-4 inline-block rounded-full bg-dusty-100 px-4 py-2 font-mono font-semibold text-terracotta-700">Order ID: {order.id}</p>
      </div>

      <div className="mt-10 rounded-2xl bg-gold-100 p-6 text-gold-700">
        <h2 className="font-semibold text-cocoa">Next step: send your advance</h2>
        <p className="mt-2 text-sm">
          Send <strong>{taka(order.advance)}</strong> via {order.payment} (Send Money) to <strong>{site.bkashNumber}</strong>, then share the
          transaction ID with your order ID. The remaining <strong>{taka(order.total - order.advance)}</strong> is cash on delivery.
        </p>
        <a
          href={whatsappLink(`Hi Poddo! Order ${order.id} — I sent ${taka(order.advance)} via ${order.payment}. Transaction ID: `)}
          target="_blank"
          rel="noreferrer"
          className="btn-primary mt-4"
        >
          Send transaction ID on WhatsApp
        </a>
      </div>

      <div className="mt-6 rounded-2xl bg-white/70 p-6 ring-1 ring-cocoa/10">
        <h2 className="font-semibold text-cocoa">What happens next</h2>
        <ol className="mt-4 space-y-2 text-sm text-cocoa">
          <Step icon={LuWallet}>We confirm your order as soon as the advance arrives.</Step>
          <Step icon={LuPaintbrush}>
            Your piece is checked (or painted, for custom orders) and packed with love{order.customer.giftNote ? ' — with your handwritten note' : ''}.
          </Step>
          <Step icon={LuTruck}>Delivery in {site.delivery[order.zone].days} after confirmation.</Step>
        </ol>
      </div>

      <div className="mt-6 rounded-2xl bg-white/70 p-6 ring-1 ring-cocoa/10">
        <h2 className="font-semibold text-cocoa">Order summary</h2>
        <ul className="mt-4 divide-y divide-cocoa/10 text-sm">
          {order.items.map((i) => (
            <li key={`${i.slug}-${i.variant}`} className="flex justify-between gap-3 py-2">
              <span>
                {i.name}
                {i.variant && <span className="text-cocoa-light"> · {i.variant}</span>} × {i.qty}
              </span>
              <span>{taka(i.price * i.qty)}</span>
            </li>
          ))}
        </ul>
        <dl className="mt-3 space-y-1 border-t border-cocoa/10 pt-3 text-sm">
          <div className="flex justify-between">
            <dt>Delivery</dt>
            <dd>{taka(order.delivery)}</dd>
          </div>
          <div className="flex justify-between text-base font-bold">
            <dt>Total</dt>
            <dd>{taka(order.total)}</dd>
          </div>
        </dl>
        <p className="mt-4 text-sm text-cocoa-light">
          Deliver to: {order.customer.address}, {order.customer.area}
        </p>
        {order.customer.giftNote && (
          <p className="mt-2 flex items-center gap-2 text-sm text-cocoa-light">
            <LuMailOpen className="size-4 shrink-0" aria-hidden="true" />
            Gift note: “{order.customer.giftNote}”
          </p>
        )}
        {order.utm.source && (
          <p className="mt-2 text-xs text-cocoa-light/70">
            Referred via: {order.utm.source} / {order.utm.medium} / {order.utm.campaign}
          </p>
        )}
      </div>

      <div className="mt-8 flex flex-col items-center gap-4">
        <Link to={`/track?id=${order.id}`} className="btn-outline">
          Track this order
        </Link>
        <SocialLinks className="justify-center text-cocoa" />
      </div>
    </div>
  )
}

function Step({ icon: Icon, children }: { icon: IconType; children: ReactNode }) {
  return (
    <li className="flex items-start gap-3">
      <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-dusty-100 text-terracotta-700">
        <Icon className="size-4" aria-hidden="true" />
      </span>
      <span className="pt-1.5">{children}</span>
    </li>
  )
}
