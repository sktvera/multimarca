import { Link } from 'react-router-dom'
import { Plus } from 'lucide-react'
import type { Product } from '@/data/catalog'
import { useCart } from '@/context/CartContext'
import { paths } from '@/lib/paths'
import { ProductVisual } from './ProductVisual'
import { Price } from './Price'
import { ColorDots } from './ColorSwatches'

export function ProductCard({ product }: { product: Product }) {
  const { add, mode } = useCart()
  const needsOption = Boolean(product.options || product.colors)
  return (
    <article className="group flex flex-col">
      <div className="relative">
      <Link to={paths.product(product.slug)} className="relative block overflow-hidden rounded-xl bg-muted outline-none focus-visible:ring-2 focus-visible:ring-ring">
        <ProductVisual image={product.image} art={product.art} alt={product.name} className="aspect-[4/5] w-full transition-transform duration-500 group-hover:scale-[1.04] motion-reduce:transition-none" />
        <div className="absolute left-3 top-3 flex gap-1.5">
          {product.isNew && <span className="rounded-full bg-card/90 px-2.5 py-1 text-[11px] font-medium backdrop-blur">Nuevo</span>}
          {product.compareAt && mode === 'detal' && <span className="rounded-full bg-accent px-2.5 py-1 text-[11px] font-medium text-accent-foreground">Oferta</span>}
        </div>
      </Link>
      {!needsOption && (
        <button
          type="button"
          onClick={() => add(product, mode === 'distribuidor' ? product.wholesaleMin : 1)}
          aria-label={`Agregar ${product.name} al carrito`}
          className="absolute bottom-3 right-3 flex size-10 items-center justify-center rounded-full bg-card shadow-md transition hover:bg-primary hover:text-primary-foreground focus-visible:ring-2 focus-visible:ring-ring sm:opacity-0 sm:group-hover:opacity-100 sm:focus-visible:opacity-100"
        >
          <Plus className="size-4" />
        </button>
      )}
      </div>
      <div className="mt-3 flex flex-col gap-1">
        <p className="text-[11px] uppercase tracking-[0.18em] text-muted-foreground">{product.brand}</p>
        <Link to={paths.product(product.slug)} className="text-sm font-medium leading-snug hover:underline">{product.name}</Link>
        <Price product={product} className="text-sm" />
        {product.colors && product.colors.length > 1 && <ColorDots colors={product.colors} />}
      </div>
    </article>
  )
}
