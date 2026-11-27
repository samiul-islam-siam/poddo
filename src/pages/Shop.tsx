import { useMemo } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { ProductCard } from '../components/ProductCard'
import { collections, products, type Collection, type Product } from '../data/products'

const sorts = {
  newest: { label: 'Newest', fn: (a: Product, b: Product) => b.launchedOn.localeCompare(a.launchedOn) },
  'price-asc': { label: 'Price: low to high', fn: (a: Product, b: Product) => a.price - b.price },
  'price-desc': { label: 'Price: high to low', fn: (a: Product, b: Product) => b.price - a.price },
}
type SortKey = keyof typeof sorts

const filters: { key: Collection | 'all'; label: string }[] = [
  { key: 'all', label: 'All' },
  { key: 'everyday', label: collections.everyday.name },
  { key: 'panjabi', label: collections.panjabi.name },
]

export default function Shop() {
  const [params, setParams] = useSearchParams()
  const collection = params.get('collection') ?? 'all'
  const sortParam = params.get('sort') ?? ''
  const sort: SortKey = sortParam in sorts ? (sortParam as SortKey) : 'newest'

  const list = useMemo(
    () => products.filter((p) => collection === 'all' || p.collection === collection).sort(sorts[sort].fn),
    [collection, sort],
  )

  const update = (key: string, value: string) => {
    const next = new URLSearchParams(params)
    if (!value || value === 'all') next.delete(key)
    else next.set(key, value)
    setParams(next, { replace: true })
  }

  return (
    <div className="container-x py-10">
      <p className="eyebrow">Shop</p>
      <h1 className="mt-2 font-display text-5xl font-bold text-cocoa">The Poddo collection</h1>
      <p className="mt-2 max-w-2xl text-cocoa-light">
        Hand block-printed Tangail sarees and hand-painted Panjabis. Every piece is made in small numbers — and can be customised.
      </p>

      <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:px-0" role="tablist" aria-label="Collections">
          {filters.map((f) => (
            <button
              key={f.key}
              role="tab"
              aria-selected={collection === f.key}
              onClick={() => update('collection', f.key)}
              className={`shrink-0 rounded-full px-4 py-2 text-sm font-medium ring-1 transition ${
                collection === f.key ? 'bg-cocoa text-ivory ring-cocoa' : 'bg-white/70 text-cocoa ring-cocoa/15 hover:ring-cocoa/40'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
        <select value={sort} onChange={(e) => update('sort', e.target.value)} aria-label="Sort products" className="input w-auto py-2">
          {Object.entries(sorts).map(([k, s]) => (
            <option key={k} value={k}>
              {s.label}
            </option>
          ))}
        </select>
      </div>

      <p className="mt-6 text-sm text-cocoa-light">{list.length} pieces</p>
      <div className="mt-4 grid grid-cols-2 gap-x-4 gap-y-8 lg:grid-cols-3">
        {list.map((p) => (
          <ProductCard key={p.slug} product={p} />
        ))}
      </div>

      {/* Premium teaser */}
      <Link to="/custom" className="group mt-16 grid overflow-hidden rounded-3xl bg-dusty-100 md:grid-cols-2">
        <img src="/images/brand/premium-organza.jpg" alt="Hand-painted lilac organza saree" loading="lazy" className="h-64 w-full object-cover md:h-full" />
        <div className="p-8 sm:p-10">
          <span className="rounded-full bg-gold-500 px-3 py-1 text-xs font-semibold text-white">Coming soon</span>
          <h2 className="mt-4 font-display text-4xl font-bold text-cocoa">
            {collections.premium.name} <span className="font-bangla text-xl text-dusty-700">({collections.premium.nameBn})</span>
          </h2>
          <p className="mt-2 text-cocoa-light">
            Unique hand-painted designs on organza, silk, half-silk and cotton — for those who always choose something artistic.
          </p>
          <p className="mt-4 font-semibold text-terracotta-700 group-hover:underline">Pre-order or request a design →</p>
        </div>
      </Link>
    </div>
  )
}
