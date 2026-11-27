import { displayName, productImage, type Product } from '../data/products'

export function ProductImage({ product, index = 0, className = '' }: { product: Product; index?: number; className?: string }) {
  return (
    <img
      src={productImage(product, index)}
      alt={index === 0 ? displayName(product) : `${product.name} — photo ${index + 1}`}
      loading={index === 0 ? 'eager' : 'lazy'}
      className={`h-full w-full bg-ivory-deep object-cover ${className}`}
    />
  )
}
