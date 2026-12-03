import { useMemo, useState } from 'react'
import { NavLink, useParams } from 'react-router-dom'
import { allColors, categories, getCategory, products, brands, type CategoryId } from '@/data/catalog'
import { ProductCard } from '@/components/ProductCard'
import { paths } from '@/lib/paths'
import { cn } from '@/lib/utils'
import NotFound from './NotFound'
import { BeautyShelf } from '@/components/BeautyShelf'

type Sort = 'destacados' | 'menor' | 'mayor'

export default function Shop() {
  const { categoria } = useParams()
  const category = categoria ? getCategory(categoria) : undefined
  const [brand, setBrand] = useState<string>('')
  const [sort, setSort] = useState<Sort>('destacados')
  const [color, setColor] = useState<string>('')

  const list = useMemo(() => {
    let items = category ? products.filter((p) => p.category === (category.id as CategoryId)) : products
    if (brand) items = items.filter((p) => p.brand === brand)
    if (color) items = items.filter((p) => p.colors?.some((c) => c.name === color))
    if (sort === 'menor') items = [...items].sort((a, b) => a.price - b.price)
    if (sort === 'mayor') items = [...items].sort((a, b) => b.price - a.price)
    return items
  }, [category, brand, sort, color])

  // Solo los colores que existen en la categoría actual.
  const inCategory = category ? products.filter((p) => p.category === category.id) : products
  const colorOptions = allColors.filter((c) => inCategory.some((p) => p.colors?.some((pc) => pc.name === c.name)))

  if (categoria && !category) return <NotFound />

  const chip = ({ isActive }: { isActive: boolean }) => cn('whitespace-nowrap rounded-full border px-4 py-2 text-sm transition-colors', isActive ? 'border-primary bg-primary text-primary-foreground' : 'border-border bg-card hover:bg-secondary')

  return (
    <div className="mx-auto max-w-7xl px-4 pt-10 sm:px-6">
      <h1 className="font-serif text-5xl tracking-tight">{category?.name ?? 'Toda la tienda'}</h1>
      <p className="mt-2 text-muted-foreground">{category?.blurb ?? 'Ropa, relojes, joyas, zapatos, bolsos y accesorios de varias marcas.'}</p>

      <nav aria-label="Categorías" className="-mx-4 mt-8 overflow-x-auto px-4 pb-1">
        <div className="flex gap-2">
          <NavLink to={paths.shop} end className={chip}>Todo</NavLink>
          {categories.map((c) => <NavLink key={c.id} to={paths.category(c.id)} className={chip}>{c.name}</NavLink>)}
        </div>
      </nav>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-y border-border py-3 text-sm">
        <p className="text-muted-foreground" aria-live="polite">{list.length} {list.length === 1 ? 'producto' : 'productos'}</p>
        <div className="flex flex-wrap gap-3">
          {colorOptions.length > 0 && (
            <label className="flex items-center gap-2">
              <span className="text-muted-foreground">Color</span>
              <select value={color} onChange={(e) => setColor(e.target.value)} className="rounded-full border border-border bg-card px-3 py-1.5">
                <option value="">Todos</option>
                {colorOptions.map((c) => <option key={c.name}>{c.name}</option>)}
              </select>
            </label>
          )}
          <label className="flex items-center gap-2">
            <span className="text-muted-foreground">Marca</span>
            <select value={brand} onChange={(e) => setBrand(e.target.value)} className="rounded-full border border-border bg-card px-3 py-1.5">
              <option value="">Todas</option>
              {brands.map((b) => <option key={b}>{b}</option>)}
            </select>
          </label>
          <label className="flex items-center gap-2">
            <span className="text-muted-foreground">Orden</span>
            <select value={sort} onChange={(e) => setSort(e.target.value as Sort)} className="rounded-full border border-border bg-card px-3 py-1.5">
              <option value="destacados">Destacados</option>
              <option value="menor">Menor precio</option>
              <option value="mayor">Mayor precio</option>
            </select>
          </label>
        </div>
      </div>

      {category?.id === 'belleza' && !brand && !color && sort === 'destacados' ? (
        <BeautyShelf />
      ) : list.length === 0 ? (
        <p className="py-20 text-center text-muted-foreground">No hay productos con estos filtros.</p>
      ) : (
        <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 lg:grid-cols-4">
          {list.map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
      )}
    </div>
  )
}
