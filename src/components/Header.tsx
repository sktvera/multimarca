import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Menu, ShoppingBag, X } from 'lucide-react'
import { categories } from '@/data/catalog'
import { useCart } from '@/context/CartContext'
import { paths } from '@/lib/paths'
import { site } from '@/config'
import { formatPrice } from '@/lib/format'
import { cn } from '@/lib/utils'
import { ModeSwitch } from './ModeSwitch'

export function Header() {
  const { count, setDrawerOpen, mode } = useCart()
  const [menuOpen, setMenuOpen] = useState(false)
  const { pathname } = useLocation()
  useEffect(() => setMenuOpen(false), [pathname])

  const link = ({ isActive }: { isActive: boolean }) => cn('text-sm transition-colors hover:text-foreground', isActive ? 'text-foreground' : 'text-muted-foreground')

  return (
    <header className="sticky top-0 z-40 border-b border-border/70 bg-background/85 backdrop-blur-lg">
      <div className="bg-primary px-4 py-1.5 text-center text-[12px] text-primary-foreground">
        {mode === 'distribuidor'
          ? 'Estás viendo precios de distribuidor · mínimos por referencia'
          : `Envío gratis desde ${formatPrice(site.freeShippingFrom)} · Precios especiales para distribuidores`}
      </div>
      <div className="mx-auto flex h-16 max-w-7xl items-center gap-6 px-4 sm:px-6">
        <button type="button" className="-ml-2 rounded-full p-2 lg:hidden" aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'} aria-expanded={menuOpen} onClick={() => setMenuOpen((v) => !v)}>
          {menuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
        <Link to={paths.home} className="font-serif text-[28px] italic leading-none tracking-tight">{site.name}</Link>
        <nav aria-label="Categorías" className="hidden items-center gap-5 lg:flex">
          {categories.map((c) => <NavLink key={c.id} to={paths.category(c.id)} className={link}>{c.name}</NavLink>)}
          <NavLink to={paths.wholesale} className={({ isActive }) => cn('text-sm font-medium text-accent hover:underline', isActive && 'underline')}>Distribuidores</NavLink>
        </nav>
        <div className="ml-auto flex items-center gap-3">
          <ModeSwitch className="hidden sm:inline-flex" />
          <button type="button" onClick={() => setDrawerOpen(true)} className="relative rounded-full p-2 hover:bg-secondary" aria-label={`Abrir carrito, ${count} productos`}>
            <ShoppingBag className="size-5" />
            {count > 0 && <span className="absolute -right-0.5 -top-0.5 flex min-w-5 items-center justify-center rounded-full bg-accent px-1 text-[11px] font-semibold leading-5 text-accent-foreground">{count}</span>}
          </button>
        </div>
      </div>
      {menuOpen && (
        <nav aria-label="Menú" className="border-t border-border px-4 pb-5 pt-3 lg:hidden">
          <ul className="flex flex-col">
            <li><NavLink to={paths.shop} end className="block py-2.5 text-base">Todo</NavLink></li>
            {categories.map((c) => <li key={c.id}><NavLink to={paths.category(c.id)} className="block py-2.5 text-base">{c.name}</NavLink></li>)}
            <li><NavLink to={paths.wholesale} className="block py-2.5 text-base font-medium text-accent">Distribuidores</NavLink></li>
          </ul>
          <ModeSwitch className="mt-3" />
        </nav>
      )}
    </header>
  )
}
