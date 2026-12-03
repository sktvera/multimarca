import { useState, type FormEvent } from 'react'
import { Link, Navigate } from 'react-router-dom'
import { CheckCircle2 } from 'lucide-react'
import { useCart } from '@/context/CartContext'
import { Button, buttonVariants } from '@/components/ui/button'
import { formatPrice } from '@/lib/format'
import { paths } from '@/lib/paths'
import { contactLink } from '@/config'

const field = 'w-full rounded-xl border border-input bg-card px-4 py-3 text-sm outline-none focus:border-ring focus:ring-2 focus:ring-ring/30'

// PENDIENTE: no hay pasarela de pago ni API de pedidos. El pedido se arma como mensaje para que
// el cliente lo envíe por correo o WhatsApp, y el carrito se vacía en este navegador.
export default function Checkout() {
  const { lines, subtotal, mode, unitPrice, clear, belowMinimum } = useCart()
  const [sent, setSent] = useState<string | null>(null)

  if (sent) {
    return (
      <div className="mx-auto max-w-lg px-4 py-24 text-center">
        <CheckCircle2 className="mx-auto size-12 text-accent" />
        <h1 className="mt-4 font-serif text-4xl">Pedido listo para enviar</h1>
        <p className="mt-3 text-muted-foreground">Se abrió tu aplicación de correo o WhatsApp con el pedido. Envíalo y te contactamos para confirmar pago y despacho.</p>
        <div className="mt-8 flex justify-center gap-2">
          <a href={sent} className={buttonVariants({ variant: 'outline' })}>Abrir de nuevo</a>
          <Link to={paths.shop} className={buttonVariants()}>Seguir comprando</Link>
        </div>
      </div>
    )
  }
  if (lines.length === 0) return <Navigate to={paths.cart} replace />
  if (mode === 'distribuidor' && belowMinimum.length > 0) return <Navigate to={paths.cart} replace />

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    const get = (k: string) => String(data.get(k) ?? '').trim()
    const items = lines.map((l) => `• ${l.quantity} × ${l.name}${l.color ? `, color ${l.color}` : ''}${l.option ? `, talla ${l.option}` : ''} — ${formatPrice(unitPrice(l) * l.quantity)}`).join('\n')
    const body = [
      `Tipo de compra: ${mode === 'distribuidor' ? 'Distribuidor' : 'Detal'}`,
      '', items, '', `Subtotal: ${formatPrice(subtotal)}`, '',
      `Nombre: ${get('nombre')}`, `Documento/NIT: ${get('documento')}`, `Teléfono: ${get('telefono')}`, `Correo: ${get('correo')}`,
      `Dirección: ${get('direccion')}, ${get('ciudad')}`, get('notas') ? `Notas: ${get('notas')}` : '',
    ].join('\n')
    const link = contactLink(`Pedido Multimarca — ${get('nombre')}`, body)
    window.location.href = link
    clear()
    setSent(link)
  }

  return (
    <div className="mx-auto max-w-6xl px-4 pt-10 sm:px-6">
      <h1 className="font-serif text-5xl tracking-tight">Finalizar pedido</h1>
      <form onSubmit={onSubmit} className="mt-8 grid gap-10 lg:grid-cols-[1fr_22rem]">
        <fieldset className="grid gap-4 sm:grid-cols-2">
          <legend className="mb-2 text-sm font-medium">Datos de envío</legend>
          <label className="grid gap-1.5 text-sm sm:col-span-2">Nombre completo<input required name="nombre" autoComplete="name" className={field} /></label>
          <label className="grid gap-1.5 text-sm">{mode === 'distribuidor' ? 'NIT o cédula' : 'Cédula'}<input required name="documento" className={field} /></label>
          <label className="grid gap-1.5 text-sm">Teléfono<input required name="telefono" type="tel" autoComplete="tel" className={field} /></label>
          <label className="grid gap-1.5 text-sm sm:col-span-2">Correo<input required name="correo" type="email" autoComplete="email" className={field} /></label>
          <label className="grid gap-1.5 text-sm">Dirección<input required name="direccion" autoComplete="street-address" className={field} /></label>
          <label className="grid gap-1.5 text-sm">Ciudad<input required name="ciudad" autoComplete="address-level2" className={field} /></label>
          <label className="grid gap-1.5 text-sm sm:col-span-2">Notas (opcional)<textarea name="notas" rows={3} className={field} /></label>
        </fieldset>
        <aside className="h-fit rounded-2xl border border-border bg-card p-6">
          <h2 className="font-medium">Tu pedido · {mode === 'distribuidor' ? 'Distribuidor' : 'Detal'}</h2>
          <ul className="mt-4 space-y-2 text-sm">
            {lines.map((l) => (
              <li key={l.key} className="flex justify-between gap-3"><span className="text-muted-foreground">{l.quantity} × {l.name}{l.color ? ` · ${l.color}` : ''}{l.option ? ` · ${l.option}` : ''}</span><span className="tabular-nums">{formatPrice(unitPrice(l) * l.quantity)}</span></li>
            ))}
          </ul>
          <div className="mt-4 flex justify-between border-t border-border pt-4 font-semibold"><span>Total</span><span className="tabular-nums">{formatPrice(subtotal)}</span></div>
          <p className="mt-3 text-xs text-muted-foreground">El pago y el costo de envío se confirman contigo antes de despachar.</p>
          <Button type="submit" size="lg" className="mt-6 w-full">Enviar pedido</Button>
        </aside>
      </form>
    </div>
  )
}
