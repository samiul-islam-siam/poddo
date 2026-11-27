import { createContext, useContext } from 'react'
import type { Product } from '../data/products'

export type CartLine = { slug: string; variant?: string; qty: number }
export type CartRow = CartLine & { product: Product }

export type CartContextValue = {
  rows: CartRow[]
  count: number
  subtotal: number
  add: (slug: string, variant?: string, qty?: number) => void
  setQty: (slug: string, variant: string | undefined, qty: number) => void
  remove: (slug: string, variant?: string) => void
  clear: () => void
  lastAdded: string | null
}

export const CartContext = createContext<CartContextValue | null>(null)

export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart must be used inside CartProvider')
  return ctx
}
