import { LuGift, LuHeartHandshake, LuMinus, LuPlus } from 'react-icons/lu'
import { Link } from 'react-router-dom'
import { ProductImage } from '../components/ProductImage'
import { useCart } from '../context/cart'
import { site } from '../data/site'
import { taka } from '../lib/utils'

export default function Cart() {
  const { rows, subtotal, setQty, remove } = useCart()
  const hasSaree = rows.some((r) => r.product.collection === 'everyday')
  const hasPanjabi = rows.some((r) => r.product.collection === 'panjabi')

  if (!rows.length) {
    return (
      <div className="container-x py-20 text-center">
        <h1 className="font-display text-4xl font-bold text-cocoa">Your cart is empty</h1>
        <p className="mt-3 text-cocoa-light">Find a piece of art you’d love to wear.</p>
        <Link to="/shop" className="btn-primary mt-8">
          Explore the collection
        </Link>
      </div>
    )
  }

  return (
    <div className="container-x py-10">
      <h1 className="font-display text-5xl font-bold text-cocoa">Your cart</h1>

      <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_360px]">
        <ul className="space-y-4">
          {rows.map((r) => (
            <li key={`${r.slug}-${r.variant}`} className="flex gap-4 rounded-2xl bg-white/70 p-4 ring-1 ring-cocoa/10">
              <Link to={`/product/${r.slug}`} className="h-28 w-22 shrink-0 overflow-hidden rounded-xl">
                <ProductImage product={r.product} />
              </Link>
              <div className="flex min-w-0 flex-1 flex-col">
                <div className="flex justify-between gap-2">
                  <div className="min-w-0">
                    <Link to={`/product/${r.slug}`} className="font-display text-lg leading-tight font-semibold text-cocoa hover:text-terracotta-700">
                      {r.product.name} <span className="font-bangla text-sm text-dusty-700">({r.product.nameBn})</span>
                    </Link>
                    {r.variant && <p className="text-sm text-cocoa-light">Size: {r.variant}</p>}
                  </div>
                  <p className="font-semibold">{taka(r.product.price * r.qty)}</p>
                </div>
                <div className="mt-auto flex items-center justify-between pt-3">
                  <div className="inline-flex items-center rounded-full ring-1 ring-cocoa/20">
                    <button className="h-9 w-9" onClick={() => setQty(r.slug, r.variant, r.qty - 1)} aria-label="Decrease quantity">
                      <LuMinus className="mx-auto size-4" aria-hidden="true" />
                    </button>
                    <span className="w-6 text-center text-sm font-semibold">{r.qty}</span>
                    <button className="h-9 w-9" onClick={() => setQty(r.slug, r.variant, r.qty + 1)} aria-label="Increase quantity">
                      <LuPlus className="mx-auto size-4" aria-hidden="true" />
                    </button>
                  </div>
                  <button onClick={() => remove(r.slug, r.variant)} className="text-sm text-cocoa-light hover:text-terracotta-700">
                    Remove
                  </button>
                </div>
              </div>
            </li>
          ))}
          {hasSaree !== hasPanjabi && (
            <li className="rounded-2xl bg-gold-100 p-4 text-sm text-gold-700">
              <LuHeartHandshake className="mr-1.5 inline size-4 align-[-3px]" aria-hidden="true" />
              Make it a pair — {hasSaree ? 'add a hand-painted Panjabi' : 'add a saree'} for a matching saree–Panjabi combo.{' '}
              <Link to={`/shop?collection=${hasSaree ? 'panjabi' : 'everyday'}`} className="font-semibold underline">
                Browse
              </Link>
            </li>
          )}
        </ul>

        <aside className="h-fit rounded-2xl bg-white/70 p-6 ring-1 ring-cocoa/10 lg:sticky lg:top-24">
          <h2 className="font-semibold text-cocoa">Order summary</h2>
          <dl className="mt-4 space-y-2 text-sm">
            <div className="flex justify-between">
              <dt>Subtotal</dt>
              <dd className="font-semibold">{taka(subtotal)}</dd>
            </div>
            <div className="flex justify-between text-cocoa-light">
              <dt>Delivery & advance</dt>
              <dd>Calculated at checkout</dd>
            </div>
          </dl>
          <p className="mt-4 flex items-center gap-2 rounded-xl bg-dusty-100 p-3 text-sm text-cocoa">
            <LuGift className="size-4 shrink-0 text-terracotta-700" aria-hidden="true" />
            {site.launchOffer.lines[0]}.
          </p>
          <Link to="/checkout" className="btn-primary mt-6 w-full">
            Proceed to checkout
          </Link>
          <Link to="/shop" className="mt-3 block text-center text-sm text-cocoa-light hover:text-terracotta-700">
            Continue shopping
          </Link>
        </aside>
      </div>
    </div>
  )
}
