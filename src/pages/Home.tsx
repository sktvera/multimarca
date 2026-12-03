import { Link, useNavigate } from 'react-router-dom'
import { ArrowRight, BadgePercent, Store, Truck } from 'lucide-react'
import ClothingRailHero from '@/components/ui/product-rail-gallery'
import { Button, buttonVariants } from '@/components/ui/button'
import { ProductCard } from '@/components/ProductCard'
import { ProductImage } from '@/components/ProductImage'
import { ProductArt } from '@/components/ui/skincare-product-shelf'
import { BeautyShelf } from '@/components/BeautyShelf'
import { shelfItems } from '@/data/beauty'
import { categories, products } from '@/data/catalog'
import { railItems } from '@/data/rail'
import { paths } from '@/lib/paths'

const railLabels = { front: 'Frente', back: 'Espalda', close: 'Cerrar', show: 'Ver' }

export default function Home() {
  const navigate = useNavigate()
  const newArrivals = products.filter((p) => p.isNew).slice(0, 8)

  return (
    <>
      <section className="mx-auto max-w-7xl px-4 pt-10 sm:px-6 sm:pt-14">
        <div className="grid items-end gap-6 md:grid-cols-[1.3fr_1fr]">
          <h1 className="font-serif text-5xl leading-[0.95] tracking-tight sm:text-7xl">
            Todas tus marcas, <em className="text-accent">un solo</em> lugar.
          </h1>
          <div className="flex flex-col gap-4 md:pb-2">
            <p className="max-w-md text-muted-foreground">Ropa, relojes, joyas, zapatos, bolsos y accesorios de vestir. Compra al detal o surte tu tienda con precios de distribuidor.</p>
            <div className="flex flex-wrap gap-2">
              <Link to={paths.shop} className={buttonVariants({ size: 'lg' })}>Comprar ahora <ArrowRight /></Link>
              <Link to={paths.wholesale} className={buttonVariants({ size: 'lg', variant: 'outline' })}>Soy distribuidor</Link>
            </div>
          </div>
        </div>
      </section>

      <ClothingRailHero
        className="mt-6 bg-transparent"
        items={railItems}
        hanger="wood"
        autoplay
        labels={railLabels}
        eyebrow="Colección de ropa · temporada"
        heading="Pasa la mano por el perchero."
        caption="Desliza las perchas, toca una prenda para verla de frente y de espalda."
        detailAction={(item) => (
          <Button className="mt-2 self-center md:self-start" onClick={() => navigate(paths.product(item.id))}>
            Ver prenda y tallas <ArrowRight />
          </Button>
        )}
        action={<Link to={paths.category('ropa')} className={buttonVariants({ variant: 'default' })}>Ver toda la ropa</Link>}
      />

      <section aria-labelledby="cats" className="mx-auto max-w-7xl px-4 pt-16 sm:px-6">
        <div className="flex items-end justify-between gap-4">
          <h2 id="cats" className="font-serif text-4xl tracking-tight">Compra por categoría</h2>
          <Link to={paths.shop} className="text-sm text-muted-foreground hover:text-foreground">Ver todo →</Link>
        </div>
        <ul className="mt-8 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-4">
          {categories.map((c, i) => (
            <li key={c.id} className={i === 0 ? 'col-span-2' : ''}>
              <Link to={paths.category(c.id)} className="group relative block h-full overflow-hidden rounded-2xl bg-muted outline-none focus-visible:ring-2 focus-visible:ring-ring">
                {c.image ? (
                  <ProductImage src={c.image} alt="" className={`${i === 0 ? 'aspect-[8/3]' : 'aspect-[4/3]'} h-full w-full transition-transform duration-700 group-hover:scale-105 motion-reduce:transition-none`} />
                ) : (
                  <div className="flex aspect-[4/3] h-full w-full items-end justify-center gap-1 bg-[#eeebe5] px-4 pb-[4.5rem] pt-4 transition-transform duration-700 group-hover:scale-105 motion-reduce:transition-none">
                    {[11, 1, 6].map((n) => shelfItems[n] && <ProductArt key={n} p={shelfItems[n]} className="h-full w-auto" />)}
                  </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/10 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-4 text-white sm:p-5">
                  <p className="font-serif text-2xl sm:text-3xl">{c.name}</p>
                  <p className="mt-1 hidden text-sm text-white/80 sm:block">{c.blurb}</p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="new" className="mx-auto max-w-7xl px-4 pt-20 sm:px-6">
        <div className="flex items-end justify-between gap-4">
          <h2 id="new" className="font-serif text-4xl tracking-tight">Recién llegados</h2>
          <Link to={paths.shop} className="text-sm text-muted-foreground hover:text-foreground">Ver todo →</Link>
        </div>
        <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-4">
          {newArrivals.map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
      </section>

      <section aria-labelledby="shelf" className="mx-auto max-w-7xl px-4 pt-20 sm:px-6">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.28em] text-accent">Nuevo</p>
            <h2 id="shelf" className="mt-2 font-serif text-4xl tracking-tight">La estantería de belleza</h2>
            <p className="mt-2 text-muted-foreground">Toca un producto para verlo de cerca y girarlo.</p>
          </div>
          <Link to={paths.category('belleza')} className="text-sm text-muted-foreground hover:text-foreground">Ver toda la estantería →</Link>
        </div>
        <BeautyShelf limit={4} />
      </section>

      <section className="mx-auto mt-20 max-w-7xl px-4 sm:px-6">
        <div className="grid gap-8 rounded-3xl bg-primary px-6 py-12 text-primary-foreground sm:px-12 md:grid-cols-[1.2fr_1fr] md:items-center">
          <div>
            <p className="text-xs uppercase tracking-[0.28em] text-primary-foreground/60">Para tiendas y revendedores</p>
            <h2 className="mt-3 font-serif text-4xl leading-tight sm:text-5xl">Surte tu negocio con precios de distribuidor.</h2>
            <p className="mt-4 max-w-lg text-primary-foreground/75">Activa el modo distribuidor para ver precios por volumen en todo el catálogo, o solicita tu cuenta y te asesoramos con el surtido.</p>
            <Link to={paths.wholesale} className={buttonVariants({ variant: 'accent', size: 'lg', className: 'mt-6' })}>Quiero ser distribuidor <ArrowRight /></Link>
          </div>
          <ul className="grid gap-4 text-sm">
            {[
              { icon: BadgePercent, title: 'Precio por volumen', text: 'Descuento por referencia desde pocas unidades.' },
              { icon: Store, title: 'Seis categorías', text: 'Ropa, relojes, joyas, zapatos, bolsos y accesorios.' },
              { icon: Truck, title: 'Despacho nacional', text: 'Enviamos a todo el país.' },
            ].map(({ icon: Icon, title, text }) => (
              <li key={title} className="flex gap-4 rounded-2xl bg-primary-foreground/5 p-4">
                <Icon className="mt-0.5 size-5 shrink-0 text-accent" />
                <div><p className="font-medium">{title}</p><p className="text-primary-foreground/65">{text}</p></div>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  )
}
