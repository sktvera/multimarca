import { useCart } from '@/context/CartContext'
import { formatPrice } from '@/lib/format'
import type { Product } from '@/data/catalog'
import { cn } from '@/lib/utils'

export function Price({ product, className }: { product: Product; className?: string }) {
  const { mode } = useCart()
  if (mode === 'distribuidor') {
    return (
      <div className={cn('flex flex-wrap items-baseline gap-x-2', className)}>
        <span className="font-semibold">{formatPrice(product.wholesalePrice)}</span>
        <span className="text-xs text-muted-foreground line-through">{formatPrice(product.price)}</span>
        <span className="w-full text-[11px] text-accent">Desde {product.wholesaleMin} und.</span>
      </div>
    )
  }
  return (
    <div className={cn('flex items-baseline gap-2', className)}>
      <span className="font-semibold">{formatPrice(product.price)}</span>
      {product.compareAt && <span className="text-xs text-muted-foreground line-through">{formatPrice(product.compareAt)}</span>}
    </div>
  )
}
