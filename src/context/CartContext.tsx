import { useEffect, useMemo, useState, type ReactNode } from 'react'
import { getProduct } from '../data/products'
import { readStore, writeStore } from '../lib/utils'
import { CartContext, type CartContextValue, type CartLine } from './cart'

const sameLine = (l: CartLine, slug: string, variant?: string) => l.slug === slug && l.variant === variant

export function CartProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>(() => readStore('local', 'poddo-cart', []))
  const [lastAdded, setLastAdded] = useState<string | null>(null)

  useEffect(() => writeStore('local', 'poddo-cart', lines), [lines])

  useEffect(() => {
    if (!lastAdded) return
    const t = setTimeout(() => setLastAdded(null), 2500)
    return () => clearTimeout(t)
  }, [lastAdded])

  const value = useMemo<CartContextValue>(() => {
    const rows = lines.flatMap((l) => {
      const product = getProduct(l.slug)
      return product ? [{ ...l, product }] : []
    })
    return {
      rows,
      count: rows.reduce((n, r) => n + r.qty, 0),
      subtotal: rows.reduce((n, r) => n + r.qty * r.product.price, 0),
      lastAdded,
      add: (slug, variant, qty = 1) => {
        setLines((prev) =>
          prev.some((l) => sameLine(l, slug, variant))
            ? prev.map((l) => (sameLine(l, slug, variant) ? { ...l, qty: l.qty + qty } : l))
            : [...prev, { slug, variant, qty }],
        )
        setLastAdded(getProduct(slug)?.name ?? null)
      },
      setQty: (slug, variant, qty) =>
        setLines((prev) =>
          qty <= 0
            ? prev.filter((l) => !sameLine(l, slug, variant))
            : prev.map((l) => (sameLine(l, slug, variant) ? { ...l, qty } : l)),
        ),
      remove: (slug, variant) => setLines((prev) => prev.filter((l) => !sameLine(l, slug, variant))),
      clear: () => setLines([]),
    }
  }, [lines, lastAdded])

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}
