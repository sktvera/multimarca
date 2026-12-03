import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { AlertTriangle, Minus, Plus, Trash2, X } from 'lucide-react'
import { useCart } from '@/context/CartContext'
import { formatPrice } from '@/lib/format'
import { paths } from '@/lib/paths'
import { buttonVariants } from './ui/button'
import { ProductVisual } from './ProductVisual'

export function CartLines({ compact = false }: { compact?: boolean }) {
  const { lines, setQuantity, remove, unitPrice, belowMinimum, setDrawerOpen } = useCart()
  const below = new Set(belowMinimum.map((l) => l.key))
  return (
    <ul className="divide-y divide-border">
      {lines.map((line) => (
        <li key={line.key} className="flex gap-4 py-4">
          <Link to={paths.product(line.slug)} onClick={() => setDrawerOpen(false)} className="shrink-0">
            <ProductVisual image={line.image} art={line.art} alt={line.name} className={compact ? 'size-20 rounded-lg' : 'size-24 rounded-lg'} />
          </Link>
          <div className="flex min-w-0 flex-1 flex-col gap-1">
            <p className="text-[11px] uppercase tracking-[0.16em] text-muted-foreground">{line.brand}</p>
            <Link to={paths.product(line.slug)} onClick={() => setDrawerOpen(false)} className="truncate text-sm font-medium hover:underline">{line.name}</Link>
            {(line.color || line.option) && <p className="text-xs text-muted-foreground">{[line.color, line.option && `Talla ${line.option}`].filter(Boolean).join(' · ')}</p>}
            {below.has(line.key) && (
              <p className="flex items-center gap-1 text-xs text-accent"><AlertTriangle className="size-3.5" /> Mínimo {line.wholesaleMin} und. por referencia</p>
            )}
            <div className="mt-auto flex items-center justify-between gap-2 pt-1">
              <div className="inline-flex items-center rounded-full border border-border">
                <button type="button" className="p-1.5" aria-label={`Quitar una unidad de ${line.name}`} onClick={() => setQuantity(line.key, line.quantity - 1)}><Minus className="size-3.5" /></button>
                <span className="min-w-7 text-center text-sm tabular-nums" aria-live="polite">{line.quantity}</span>
                <button type="button" className="p-1.5" aria-label={`Agregar una unidad de ${line.name}`} onClick={() => setQuantity(line.key, line.quantity + 1)}><Plus className="size-3.5" /></button>
              </div>
              <span className="text-sm font-semibold tabular-nums">{formatPrice(unitPrice(line) * line.quantity)}</span>
              <button type="button" className="rounded-full p-1.5 text-muted-foreground hover:text-destructive" aria-label={`Eliminar ${line.name}`} onClick={() => remove(line.key)}><Trash2 className="size-4" /></button>
            </div>
          </div>
        </li>
      ))}
    </ul>
  )
}

export function CartDrawer() {
  const { drawerOpen, setDrawerOpen, lines, subtotal, mode, belowMinimum } = useCart()
  const closeRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!drawerOpen) return
    closeRef.current?.focus()
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setDrawerOpen(false) }
    const overflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    document.addEventListener('keydown', onKey)
    return () => { document.removeEventListener('keydown', onKey); document.body.style.overflow = overflow }
  }, [drawerOpen, setDrawerOpen])

  if (!drawerOpen) return null
  return (
    <div className="fixed inset-0 z-50" role="dialog" aria-modal="true" aria-labelledby="cart-title">
      <div className="absolute inset-0 animate-in fade-in bg-foreground/30 backdrop-blur-sm" onClick={() => setDrawerOpen(false)} aria-hidden />
      <aside className="absolute inset-y-0 right-0 flex w-full max-w-md animate-in slide-in-from-right flex-col bg-background shadow-2xl duration-300">
        <div className="flex items-center justify-between border-b border-border px-5 py-4">
          <h2 id="cart-title" className="font-serif text-2xl">Tu carrito</h2>
          <button ref={closeRef} type="button" onClick={() => setDrawerOpen(false)} className="rounded-full p-2 hover:bg-secondary" aria-label="Cerrar carrito"><X className="size-5" /></button>
        </div>
        {lines.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-4 p-8 text-center">
            <p className="text-muted-foreground">Tu carrito está vacío.</p>
            <Link to={paths.shop} onClick={() => setDrawerOpen(false)} className={buttonVariants()}>Ver la tienda</Link>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto px-5"><CartLines compact /></div>
            <div className="border-t border-border p-5">
              {mode === 'distribuidor' && belowMinimum.length > 0 && (
                <p className="mb-3 rounded-lg bg-accent/10 p-3 text-xs text-accent">Algunas referencias no llegan al mínimo de distribuidor. Completa las unidades para continuar.</p>
              )}
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Subtotal {mode === 'distribuidor' ? '(distribuidor)' : ''}</span>
                <span className="text-lg font-semibold tabular-nums">{formatPrice(subtotal)}</span>
              </div>
              <div className="mt-4 grid grid-cols-2 gap-2">
                <Link to={paths.cart} onClick={() => setDrawerOpen(false)} className={buttonVariants({ variant: 'outline' })}>Ver carrito</Link>
                <Link to={paths.checkout} onClick={() => setDrawerOpen(false)} className={buttonVariants()}>Pagar</Link>
              </div>
            </div>
          </>
        )}
      </aside>
    </div>
  )
}
