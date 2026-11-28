import { LuHeart, LuMinus, LuPlus, LuScissors, LuWallet } from 'react-icons/lu'
import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { ProductCard } from '../components/ProductCard'
import { ProductImage } from '../components/ProductImage'
import { TrustBadges } from '../components/TrustBadges'
import { useCart } from '../context/cart'
import { collections, getProduct, needsPercentAdvance, products, type Product } from '../data/products'
import { careInstructions, site } from '../data/site'
import { taka, whatsappLink } from '../lib/utils'
import NotFound from './NotFound'

export default function ProductRoute() {
  const { slug = '' } = useParams()
  const product = getProduct(slug)
  if (!product) return <NotFound />
  // Keyed so size/qty/image state resets when moving between products
  return <ProductPage key={slug} product={product} />
}

function ProductPage({ product }: { product: Product }) {
  const { add } = useCart()
  const navigate = useNavigate()
  const sizeOptions = product.sizes ? [...product.sizes.inStock, ...(product.sizes.madeToOrder ? ['Custom size'] : [])] : []
  const [size, setSize] = useState<string | undefined>(sizeOptions[0])
  const [qty, setQty] = useState(1)
  const [image, setImage] = useState(0)

  const related = products.filter((p) => p.slug !== product.slug && p.collection === product.collection).slice(0, 3)
  const advanceText = needsPercentAdvance(product)
    ? `${Math.round(site.premiumAdvanceRate * 100)}% advance (${taka(Math.round(product.price * site.premiumAdvanceRate))}) + rest cash on delivery`
    : 'Pay only the delivery charge in advance — the rest cash on delivery'

  const addToCart = () => add(product.slug, size, qty)
  const buyNow = () => {
    addToCart()
    navigate('/checkout')
  }

  return (
    <div className="container-x py-8 pb-28 md:pb-8">
      <nav className="text-sm text-cocoa-light" aria-label="Breadcrumb">
        <Link to="/" className="hover:text-terracotta-700">Home</Link> /{' '}
        <Link to={`/shop?collection=${product.collection}`} className="hover:text-terracotta-700">
          {collections[product.collection].name}
        </Link>{' '}
        / <span className="text-cocoa">{product.name}</span>
      </nav>

      <div className="mt-6 grid gap-10 lg:grid-cols-2 lg:items-start">
        {/* Gallery */}
        <div className="flex flex-col-reverse gap-3 sm:flex-row sm:items-start lg:sticky lg:top-24">
          <div className="flex gap-2 overflow-x-auto sm:flex-col sm:overflow-visible">
            {Array.from({ length: product.imageCount }, (_, i) => (
              <button
                key={i}
                onClick={() => setImage(i)}
                className={`h-20 w-16 shrink-0 overflow-hidden rounded-lg ring-2 transition ${i === image ? 'ring-terracotta-700' : 'ring-transparent opacity-70 hover:opacity-100'}`}
                aria-label={`Show photo ${i + 1}`}
              >
                <ProductImage product={product} index={i} />
              </button>
            ))}
          </div>
          <div className="aspect-3/4 flex-1 overflow-hidden rounded-3xl">
            <ProductImage product={product} index={image} fit="contain" />
          </div>
        </div>

        {/* Details */}
        <div>
          <p className="eyebrow">{product.tagline}</p>
          <h1 className="mt-2 font-display text-4xl leading-tight font-bold text-cocoa sm:text-5xl">{product.name}</h1>
          <p className="mt-1 font-bangla text-xl text-dusty-700">({product.nameBn})</p>

          <p className="mt-5 text-3xl font-bold text-cocoa">{taka(product.price)}</p>
          <p className="mt-1 flex items-center gap-2 text-sm text-cocoa-light">
            <LuWallet className="size-4 shrink-0 text-moss-500" aria-hidden="true" />
            {advanceText}
          </p>

          <p className="mt-6 leading-relaxed text-cocoa">{product.description}</p>

          {product.customizable && (
            <p className="mt-4 rounded-xl bg-gold-100 p-3 text-sm text-gold-700">
              <LuScissors className="mr-1.5 inline size-4 align-[-3px]" aria-hidden="true" />
              <strong>Customisable:</strong> any colour, any size, any design.{' '}
              <Link to={`/custom?type=Panjabi&ref=${product.slug}`} className="font-semibold underline">
                Request your own version
              </Link>
            </p>
          )}

          {sizeOptions.length > 0 && (
            <fieldset className="mt-6">
              <legend className="text-sm font-semibold text-cocoa">
                Size: <span className="font-normal">{size === 'Custom size' ? 'made to order' : size}</span>
              </legend>
              <div className="mt-2 flex flex-wrap gap-2">
                {sizeOptions.map((o) => (
                  <button
                    key={o}
                    onClick={() => setSize(o)}
                    aria-pressed={size === o}
                    className={`rounded-full px-4 py-2 text-sm font-medium ring-1 ${
                      size === o ? 'bg-cocoa text-ivory ring-cocoa' : 'bg-white ring-cocoa/20 hover:ring-cocoa/50'
                    }`}
                  >
                    {o}
                  </button>
                ))}
              </div>
              {size === 'Custom size' && (
                <p className="mt-2 text-xs text-cocoa-light">We will message you for measurements after you order.</p>
              )}
            </fieldset>
          )}

          <div className="mt-6 inline-flex items-center rounded-full bg-white ring-1 ring-cocoa/20">
            <button className="h-10 w-10 text-lg" onClick={() => setQty(Math.max(1, qty - 1))} aria-label="Decrease quantity">
              <LuMinus className="mx-auto size-4" aria-hidden="true" />
            </button>
            <span className="w-8 text-center font-semibold" aria-live="polite">
              {qty}
            </span>
            <button className="h-10 w-10 text-lg" onClick={() => setQty(qty + 1)} aria-label="Increase quantity">
              <LuPlus className="mx-auto size-4" aria-hidden="true" />
            </button>
          </div>

          <div className="mt-6 hidden gap-3 md:flex">
            <button onClick={addToCart} className="btn-outline flex-1">
              Add to cart
            </button>
            <button onClick={buyNow} className="btn-primary flex-1">
              Buy now
            </button>
          </div>
          <a
            href={whatsappLink(`Hi Poddo! I want to order ${product.name} (${product.nameBn})${size ? `, size ${size}` : ''} × ${qty}`)}
            target="_blank"
            rel="noreferrer"
            className="mt-3 inline-flex text-sm font-semibold text-moss-700 hover:underline"
          >
            Or order on WhatsApp / Messenger
          </a>

          <div className="mt-8 space-y-3">
            <details className="rounded-2xl bg-white/70 p-5 ring-1 ring-cocoa/10" open>
              <summary className="cursor-pointer font-semibold text-cocoa">Product details</summary>
              <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-cocoa-light">
                {product.details.map((d) => (
                  <li key={d}>{d}</li>
                ))}
                <li>Small variations in colour and print are the mark of handmade work</li>
              </ul>
            </details>
            <details className="rounded-2xl bg-white/70 p-5 ring-1 ring-cocoa/10">
              <summary className="cursor-pointer font-semibold text-cocoa">Delivery & payment</summary>
              <ul className="mt-3 space-y-1 text-sm text-cocoa-light">
                <li>
                  {site.delivery.insideDhaka.label}: {site.delivery.insideDhaka.days} · {taka(site.delivery.insideDhaka.fee)}
                </li>
                <li>
                  {site.delivery.outsideDhaka.label}: {site.delivery.outsideDhaka.days} · {taka(site.delivery.outsideDhaka.fee)}
                </li>
                <li>Advance via bKash / Nagad, rest cash on delivery</li>
                <li>Free handwritten gift note on request</li>
              </ul>
            </details>
            <details className="rounded-2xl bg-white/70 p-5 ring-1 ring-cocoa/10">
              <summary className="cursor-pointer font-semibold text-cocoa">Care instructions</summary>
              <ul className="mt-3 grid grid-cols-2 gap-1 text-sm text-cocoa-light">
                {careInstructions.map((c) => (
                  <li key={c} className="flex items-center gap-2">
                    <LuHeart className="size-3.5 shrink-0 fill-dusty-300 text-dusty-300" aria-hidden="true" />
                    {c}
                  </li>
                ))}
              </ul>
            </details>
          </div>

          <div className="mt-6">
            <TrustBadges compact />
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <section className="mt-16">
          <h2 className="font-display text-3xl font-bold text-cocoa">You may also like</h2>
          <div className="mt-6 grid grid-cols-2 gap-x-4 gap-y-8 lg:grid-cols-3">
            {related.map((p) => (
              <ProductCard key={p.slug} product={p} />
            ))}
          </div>
        </section>
      )}

      {/* Sticky mobile purchase bar */}
      <div className="fixed inset-x-0 bottom-0 z-30 flex items-center gap-3 border-t border-cocoa/10 bg-ivory p-3 md:hidden">
        <div className="min-w-0 flex-1">
          <p className="truncate text-xs text-cocoa-light">{product.name}</p>
          <p className="font-bold text-cocoa">{taka(product.price * qty)}</p>
        </div>
        <button onClick={addToCart} className="btn-outline px-4">
          Add
        </button>
        <button onClick={buyNow} className="btn-primary px-5">
          Buy now
        </button>
      </div>
    </div>
  )
}
