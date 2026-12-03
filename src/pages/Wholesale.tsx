import { useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { BadgePercent, Boxes, Headphones, PackageCheck } from 'lucide-react'
import { categories, products } from '@/data/catalog'
import { useCart } from '@/context/CartContext'
import { Button, buttonVariants } from '@/components/ui/button'
import { formatPrice } from '@/lib/format'
import { paths } from '@/lib/paths'
import { contactLink } from '@/config'

const field = 'w-full rounded-xl border border-input bg-card px-4 py-3 text-sm outline-none focus:border-ring focus:ring-2 focus:ring-ring/30'

export default function Wholesale() {
  const { setMode } = useCart()
  const [sent, setSent] = useState(false)

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const d = new FormData(e.currentTarget)
    const get = (k: string) => String(d.get(k) ?? '').trim()
    const body = [`Negocio: ${get('negocio')}`, `NIT: ${get('nit')}`, `Contacto: ${get('nombre')}`, `Teléfono: ${get('telefono')}`, `Correo: ${get('correo')}`, `Ciudad: ${get('ciudad')}`, `Categorías de interés: ${d.getAll('cat').join(', ') || '—'}`, `Mensaje: ${get('mensaje')}`].join('\n')
    window.location.href = contactLink(`Solicitud de distribuidor — ${get('negocio')}`, body)
    setSent(true)
  }

  // Ejemplo de ahorro con precios de ejemplo del catálogo.
  const sample = products.find((p) => p.slug === 'reloj-clasico-correa-cuero') ?? products[0]

  return (
    <div className="mx-auto max-w-6xl px-4 pt-10 sm:px-6">
      <p className="text-xs uppercase tracking-[0.28em] text-accent">Distribuidores</p>
      <h1 className="mt-3 max-w-3xl font-serif text-5xl leading-[1.02] tracking-tight sm:text-6xl">Surte tu tienda con varias marcas y un solo proveedor.</h1>
      <p className="mt-5 max-w-2xl text-muted-foreground">Precios por volumen en ropa, relojes, joyas, zapatos, bolsos y accesorios. Pide desde mínimos bajos por referencia y combina tallas.</p>
      <div className="mt-7 flex flex-wrap gap-2">
        <Link to={paths.shop} onClick={() => setMode('distribuidor')} className={buttonVariants({ size: 'lg' })}>Ver catálogo con precio distribuidor</Link>
        <a href="#solicitud" className={buttonVariants({ size: 'lg', variant: 'outline' })}>Solicitar cuenta</a>
      </div>

      <ul className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { icon: BadgePercent, t: 'Precio por volumen', d: 'Un precio por unidad más bajo desde el mínimo de cada referencia.' },
          { icon: Boxes, t: 'Mínimos bajos', d: 'Entre 4 y 24 unidades según la referencia; las tallas suman.' },
          { icon: PackageCheck, t: 'Surtido multimarca', d: 'Seis categorías para armar una vitrina completa.' },
          { icon: Headphones, t: 'Asesor asignado', d: 'Te ayudamos a escoger el surtido que más rota.' },
        ].map(({ icon: Icon, t, d }) => (
          <li key={t} className="rounded-2xl border border-border bg-card p-5">
            <Icon className="size-5 text-accent" />
            <p className="mt-4 font-medium">{t}</p>
            <p className="mt-1 text-sm text-muted-foreground">{d}</p>
          </li>
        ))}
      </ul>

      {sample && (
        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-secondary p-5 text-sm">
          <p>Ejemplo: <strong>{sample.name}</strong> — detal {formatPrice(sample.price)}, distribuidor {formatPrice(sample.wholesalePrice)} desde {sample.wholesaleMin} und.</p>
          <p className="text-muted-foreground">Precios de ejemplo.</p>
        </div>
      )}

      <section id="solicitud" aria-labelledby="sol" className="mt-20 grid gap-10 scroll-mt-28 md:grid-cols-[1fr_1.3fr]">
        <div>
          <h2 id="sol" className="font-serif text-4xl tracking-tight">Solicita tu cuenta</h2>
          <p className="mt-3 text-muted-foreground">Cuéntanos de tu negocio. Te enviamos el catálogo completo, condiciones y medios de pago.</p>
        </div>
        {sent ? (
          <div role="status" className="rounded-2xl border border-border bg-card p-8">
            <p className="font-serif text-3xl">¡Gracias!</p>
            <p className="mt-2 text-muted-foreground">Se abrió tu correo o WhatsApp con la solicitud. Envíala y te respondemos pronto.</p>
          </div>
        ) : (
          <form onSubmit={onSubmit} className="grid gap-4 rounded-2xl border border-border bg-card p-6 sm:grid-cols-2">
            <label className="grid gap-1.5 text-sm">Nombre del negocio<input required name="negocio" className={field} /></label>
            <label className="grid gap-1.5 text-sm">NIT<input name="nit" className={field} /></label>
            <label className="grid gap-1.5 text-sm">Tu nombre<input required name="nombre" autoComplete="name" className={field} /></label>
            <label className="grid gap-1.5 text-sm">Teléfono<input required name="telefono" type="tel" autoComplete="tel" className={field} /></label>
            <label className="grid gap-1.5 text-sm">Correo<input required name="correo" type="email" autoComplete="email" className={field} /></label>
            <label className="grid gap-1.5 text-sm">Ciudad<input required name="ciudad" className={field} /></label>
            <fieldset className="sm:col-span-2">
              <legend className="mb-2 text-sm">Categorías de interés</legend>
              <div className="flex flex-wrap gap-2">
                {categories.map((c) => (
                  <label key={c.id} className="cursor-pointer rounded-full border border-border px-3 py-1.5 text-sm has-[:checked]:border-primary has-[:checked]:bg-primary has-[:checked]:text-primary-foreground has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-ring">
                    <input type="checkbox" name="cat" value={c.name} className="sr-only" />{c.name}
                  </label>
                ))}
              </div>
            </fieldset>
            <label className="grid gap-1.5 text-sm sm:col-span-2">Mensaje (opcional)<textarea name="mensaje" rows={3} className={field} /></label>
            <Button type="submit" size="lg" className="sm:col-span-2">Enviar solicitud</Button>
          </form>
        )}
      </section>
    </div>
  )
}
