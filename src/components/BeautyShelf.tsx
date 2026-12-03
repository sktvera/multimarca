import { useEffect, useMemo, useState } from 'react'
import { ProductShelf, type ShelfProduct } from '@/components/ui/skincare-product-shelf'
import { beautyProducts, shelfItems, shelfRows } from '@/data/beauty'
import { useCart } from '@/context/CartContext'
import { formatPrice } from '@/lib/format'

const bySlug = new Map(beautyProducts.map((p) => [p.slug, p]))

/** Estantería de belleza conectada al carrito y al modo detal/distribuidor de la tienda. */
export function BeautyShelf({ limit }: { limit?: number }) {
  const { mode, add } = useCart()
  const [headerH, setHeaderH] = useState(0)

  // La página del producto se abre debajo de la cabecera fija, para que el carrito siga a la vista.
  useEffect(() => {
    const header = document.querySelector('header')
    if (!header) return
    const update = () => setHeaderH(header.getBoundingClientRect().height)
    update()
    const observer = new ResizeObserver(update)
    observer.observe(header)
    return () => observer.disconnect()
  }, [])

  const items = useMemo<ShelfProduct[]>(() => shelfItems.slice(0, limit).map((s) => {
    const p = bySlug.get(s.id)
    if (!p || mode === 'detal') return s
    return { ...s, price: p.wholesalePrice, compareAt: p.price }
  }), [mode, limit])

  return (
    <ProductShelf
      products={items}
      formatPrice={formatPrice}
      rowLabels={shelfRows}
      topOffset={headerH}
      minQty={(s) => (mode === 'distribuidor' ? bySlug.get(s.id)?.wholesaleMin ?? 1 : 1)}
      priceNote={(s) => (mode === 'distribuidor' ? `Precio distribuidor desde ${bySlug.get(s.id)?.wholesaleMin} und.` : null)}
      delivery={[['Envío:', 'a todo el país'], ['Pago:', 'se confirma contigo al enviar el pedido']]}
      onAdd={(s, qty) => { const p = bySlug.get(s.id); if (p) add(p, qty, {}, false) }}
    />
  )
}
