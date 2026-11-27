import { Link } from 'react-router-dom'
import { collections, type Product } from '../data/products'
import { taka } from '../lib/utils'
import { ProductImage } from './ProductImage'

export function ProductCard({ product }: { product: Product }) {
  return (
    <article className="group flex flex-col">
      <Link to={`/product/${product.slug}`} className="relative block aspect-3/4 overflow-hidden rounded-2xl">
        <ProductImage product={product} className="transition duration-500 group-hover:scale-105" />
        {product.badge && (
          <span className="absolute top-3 left-3 rounded-full bg-ivory/95 px-3 py-1 text-xs font-semibold text-terracotta-700 shadow-sm">
            {product.badge}
          </span>
        )}
      </Link>
      <div className="flex flex-1 flex-col gap-0.5 pt-3">
        <p className="eyebrow text-[0.65rem]">{collections[product.collection].name}</p>
        <Link to={`/product/${product.slug}`} className="font-display text-xl leading-tight font-semibold text-cocoa hover:text-terracotta-700">
          {product.name} <span className="font-bangla text-base font-medium text-dusty-700">({product.nameBn})</span>
        </Link>
        <p className="mt-1 font-semibold text-cocoa">{taka(product.price)}</p>
      </div>
    </article>
  )
}
