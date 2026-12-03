import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { Check, Minus, Plus, ShieldCheck, Truck } from 'lucide-react'
import { getCategory, getProduct, products } from '@/data/catalog'
import { useCart } from '@/context/CartContext'
import { Button } from '@/components/ui/button'
import { ProductVisual } from '@/components/ProductVisual'
import { ProductCard } from '@/components/ProductCard'
import { Price } from '@/components/Price'
import { ModeSwitch } from '@/components/ModeSwitch'
import { ColorSwatches } from '@/components/ColorSwatches'
import { formatPrice } from '@/lib/format'
import { paths } from '@/lib/paths'
import { cn } from '@/lib/utils'
import NotFound from './NotFound'

export default function ProductDetail() {
  const { slug = '' } = useParams()
  const product = getProduct(slug)
  const { add, mode } = useCart()
  const [option, setOption] = useState<string>('')
  const [color, setColor] = useState<string>(() => getProduct(slug)?.colors?.[0]?.name ?? '')
  const [qty, setQty] = useState<number | null>(null)
  const [missingOption, setMissingOption] = useState(false)

  if (!product) return <NotFound />
  const category = getCategory(product.category)
  const min = mode === 'distribuidor' ? product.wholesaleMin : 1
  const quantity = Math.max(min, qty ?? min)
  const related = products.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 4)

  const onAdd = () => {
    if (product.options && !option) { setMissingOption(true); return }
    add(product, quantity, { option: option || undefined, color: color || undefined })
  }

  return (
    <div className="mx-auto max-w-7xl px-4 pt-8 sm:px-6">
      <nav aria-label="Ruta" className="text-sm text-muted-foreground">
        <Link to={paths.shop} className="hover:text-foreground">Tienda</Link>
        {category && <> / <Link to={paths.category(category.id)} className="hover:text-foreground">{category.name}</Link></>}
      </nav>

      <div className="mt-6 grid gap-10 md:grid-cols-2 lg:gap-16">
        <div className="overflow-hidden rounded-2xl bg-muted">
          <ProductVisual image={product.image?.replace('w=900', 'w=1400')} art={product.art} alt={product.name} eager className="aspect-[4/5] w-full" />
          {product.colors && color !== product.colors[0]?.name && (
            <p className="border-t border-border bg-card px-4 py-2.5 text-center text-xs text-muted-foreground" aria-live="polite">La foto muestra el color {product.colors[0]?.name.toLowerCase()}. Elegiste {color.toLowerCase()}.</p>
          )}
        </div>

        <div className="flex flex-col gap-5 md:py-4">
          <p className="text-xs uppercase tracking-[0.22em] text-muted-foreground">{product.brand}</p>
          <h1 className="font-serif text-4xl leading-tight tracking-tight sm:text-5xl">{product.name}</h1>
          <Price product={product} className="text-xl" />
          <ModeSwitch className="self-start" />
          <p className="leading-relaxed text-muted-foreground">{product.description}</p>

          {product.colors && (
            <fieldset>
              <legend className="mb-2.5 text-sm"><span className="font-medium">Color:</span> <span className="text-muted-foreground">{color}</span></legend>
              <ColorSwatches colors={product.colors} value={color} onChange={setColor} />
            </fieldset>
          )}

          {product.options && (
            <fieldset>
              <legend className="mb-2 text-sm font-medium">{product.options.label}</legend>
              <div className="flex flex-wrap gap-2">
                {product.options.values.map((v) => (
                  <button key={v} type="button" aria-pressed={option === v} onClick={() => { setOption(v); setMissingOption(false) }}
                    className={cn('min-w-12 rounded-full border px-4 py-2 text-sm transition-colors', option === v ? 'border-primary bg-primary text-primary-foreground' : 'border-border bg-card hover:bg-secondary')}>
                    {v}
                  </button>
                ))}
              </div>
              {missingOption && <p role="alert" className="mt-2 text-sm text-destructive">Elige una {product.options.label.toLowerCase()} para continuar.</p>}
            </fieldset>
          )}

          <div className="flex flex-wrap items-center gap-3">
            <div className="inline-flex items-center rounded-full border border-border bg-card">
              <button type="button" className="p-3 disabled:opacity-40" aria-label="Menos" disabled={quantity <= min} onClick={() => setQty(quantity - 1)}><Minus className="size-4" /></button>
              <span className="min-w-10 text-center tabular-nums" aria-live="polite">{quantity}</span>
              <button type="button" className="p-3" aria-label="Más" onClick={() => setQty(quantity + 1)}><Plus className="size-4" /></button>
            </div>
            <Button size="lg" className="flex-1" onClick={onAdd}>Agregar al carrito</Button>
          </div>
          {mode === 'distribuidor' && (
            <p className="text-sm text-muted-foreground">Precio distribuidor desde {product.wholesaleMin} unidades por referencia (puedes combinar tallas). Total: <strong className="text-foreground">{formatPrice(product.wholesalePrice * quantity)}</strong></p>
          )}

          <ul className="mt-2 flex flex-wrap gap-2">
            {product.details.map((d) => <li key={d} className="inline-flex items-center gap-1.5 rounded-full border border-border px-3 py-1 text-xs text-muted-foreground"><Check className="size-3" />{d}</li>)}
          </ul>
          <div className="grid gap-3 border-t border-border pt-5 text-sm text-muted-foreground sm:grid-cols-2">
            <p className="flex gap-2"><Truck className="size-4 shrink-0 text-foreground" /> Envíos a todo el país.</p>
            <p className="flex gap-2"><ShieldCheck className="size-4 shrink-0 text-foreground" /> Cambios dentro de los primeros días tras la entrega.</p>
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <section aria-labelledby="rel" className="pt-20">
          <h2 id="rel" className="font-serif text-3xl tracking-tight">También te puede gustar</h2>
          <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-4">
            {related.map((p) => <ProductCard key={p.id} product={p} />)}
          </div>
        </section>
      )}
    </div>
  )
}
