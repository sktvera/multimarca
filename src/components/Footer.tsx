import { Link } from 'react-router-dom'
import { Mail, MessageCircle } from 'lucide-react'
import { categories } from '@/data/catalog'
import { paths } from '@/lib/paths'
import { site, contactLink } from '@/config'

export function Footer() {
  return (
    <footer className="mt-24 border-t border-border bg-card">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-[1.4fr_1fr_1fr]">
        <div className="max-w-sm">
          <p className="font-serif text-3xl italic">{site.name}</p>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">Ropa, relojes, joyas, zapatos, bolsos y accesorios de varias marcas en un solo lugar. Vendemos al detal y surtimos a distribuidores.</p>
          <div className="mt-5 flex gap-2">
            <a href={contactLink('Hola Multimarca')} className="inline-flex items-center gap-2 rounded-full border border-border px-4 py-2 text-sm hover:bg-secondary">
              {site.whatsapp ? <MessageCircle className="size-4" /> : <Mail className="size-4" />} Escríbenos
            </a>
          </div>
        </div>
        <div>
          <p className="text-sm font-medium">Tienda</p>
          <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
            {categories.map((c) => <li key={c.id}><Link to={paths.category(c.id)} className="hover:text-foreground">{c.name}</Link></li>)}
          </ul>
        </div>
        <div>
          <p className="text-sm font-medium">Negocio</p>
          <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
            <li><Link to={paths.wholesale} className="hover:text-foreground">Ser distribuidor</Link></li>
            <li><Link to={paths.cart} className="hover:text-foreground">Carrito</Link></li>
          </ul>
        </div>
      </div>
      <div className="flex flex-col items-center justify-between gap-2 border-t border-border px-4 py-5 text-center text-xs text-muted-foreground sm:flex-row sm:px-6">
        <p>© {new Date().getFullYear()} {site.name}. Catálogo, marcas y precios de ejemplo.</p>
        <p>
          Desarrollado por{' '}
          <a href="https://www.sktsoluciones.com" target="_blank" rel="noopener noreferrer" className="font-medium text-foreground underline-offset-4 hover:underline">SKT Soluciones</a>
        </p>
      </div>
    </footer>
  )
}
