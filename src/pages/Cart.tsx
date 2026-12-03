import { Link } from 'react-router-dom'
import { useCart } from '@/context/CartContext'
import { CartLines } from '@/components/CartDrawer'
import { ModeSwitch } from '@/components/ModeSwitch'
import { buttonVariants } from '@/components/ui/button'
import { formatPrice } from '@/lib/format'
import { paths } from '@/lib/paths'
import { site } from '@/config'
import { cn } from '@/lib/utils'

export default function Cart() {
  const { lines, subtotal, mode, belowMinimum } = useCart()
  const shippingFree = subtotal >= site.freeShippingFrom
  const blocked = mode === 'distribuidor' && belowMinimum.length > 0

  return (
    <div className="mx-auto max-w-6xl px-4 pt-10 sm:px-6">
      <h1 className="font-serif text-5xl tracking-tight">Carrito</h1>
      {lines.length === 0 ? (
        <div className="py-20 text-center">
          <p className="text-muted-foreground">Aún no has agregado productos.</p>
          <Link to={paths.shop} className={buttonVariants({ className: 'mt-6' })}>Ver la tienda</Link>
        </div>
      ) : (
        <div className="mt-8 grid gap-10 lg:grid-cols-[1fr_22rem]">
          <CartLines />
          <aside className="h-fit rounded-2xl border border-border bg-card p-6 lg:sticky lg:top-28">
            <div className="flex items-center justify-between gap-3">
              <h2 className="font-medium">Resumen</h2>
              <ModeSwitch />
            </div>
            <dl className="mt-5 space-y-2 text-sm">
              <div className="flex justify-between"><dt className="text-muted-foreground">Subtotal</dt><dd className="tabular-nums">{formatPrice(subtotal)}</dd></div>
              <div className="flex justify-between"><dt className="text-muted-foreground">Envío</dt><dd>{shippingFree ? 'Gratis' : 'Se calcula al pagar'}</dd></div>
              <div className="flex justify-between border-t border-border pt-3 text-base font-semibold"><dt>Total</dt><dd className="tabular-nums">{formatPrice(subtotal)}</dd></div>
            </dl>
            {!shippingFree && <p className="mt-3 text-xs text-muted-foreground">Te faltan {formatPrice(site.freeShippingFrom - subtotal)} para el envío gratis.</p>}
            {blocked && <p className="mt-4 rounded-lg bg-accent/10 p-3 text-xs text-accent">Completa el mínimo de distribuidor en las referencias marcadas, o cambia a precio detal.</p>}
            <Link to={paths.checkout} aria-disabled={blocked} onClick={(e) => blocked && e.preventDefault()} className={cn(buttonVariants({ size: 'lg', className: 'mt-6 w-full' }), blocked && 'pointer-events-none opacity-50')}>Continuar al pago</Link>
          </aside>
        </div>
      )}
    </div>
  )
}
