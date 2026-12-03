import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import type { Product } from '@/data/catalog'
import type { ShelfProduct } from '@/components/ui/skincare-product-shelf'

const STORAGE_KEY = 'multimarca_cart_v1'
const MODE_KEY = 'multimarca_mode_v1'

export type PriceMode = 'detal' | 'distribuidor'

export interface CartLine {
  key: string
  productId: string
  slug: string
  name: string
  brand: string
  image?: string
  art?: ShelfProduct
  option?: string
  color?: string
  price: number
  wholesalePrice: number
  wholesaleMin: number
  quantity: number
}

interface CartValue {
  lines: CartLine[]
  mode: PriceMode
  setMode: (mode: PriceMode) => void
  add: (product: Product, quantity?: number, variant?: { option?: string; color?: string }, openDrawer?: boolean) => void
  setQuantity: (key: string, quantity: number) => void
  remove: (key: string) => void
  clear: () => void
  count: number
  subtotal: number
  /** Líneas que no llegan al mínimo de distribuidor (solo en modo distribuidor). */
  belowMinimum: CartLine[]
  unitPrice: (line: Pick<CartLine, 'price' | 'wholesalePrice'>) => number
  drawerOpen: boolean
  setDrawerOpen: (open: boolean) => void
}

const CartContext = createContext<CartValue | null>(null)

function read<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key)
    return raw ? (JSON.parse(raw) as T) : fallback
  } catch {
    return fallback
  }
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>(() => read(STORAGE_KEY, [] as CartLine[]))
  const [mode, setMode] = useState<PriceMode>(() => read(MODE_KEY, 'detal' as PriceMode))
  const [drawerOpen, setDrawerOpen] = useState(false)

  useEffect(() => { try { localStorage.setItem(STORAGE_KEY, JSON.stringify(lines)) } catch { /* sin almacenamiento */ } }, [lines])
  useEffect(() => { try { localStorage.setItem(MODE_KEY, JSON.stringify(mode)) } catch { /* sin almacenamiento */ } }, [mode])

  const add = useCallback((product: Product, quantity = 1, variant: { option?: string; color?: string } = {}, openDrawer = true) => {
    const { option, color } = variant
    const key = `${product.id}:${option ?? '-'}:${color ?? '-'}`
    setLines((current) => {
      const existing = current.find((line) => line.key === key)
      if (existing) return current.map((line) => (line.key === key ? { ...line, quantity: line.quantity + quantity } : line))
      return [...current, {
        key, productId: product.id, slug: product.slug, name: product.name, brand: product.brand, image: product.image, art: product.art, option, color,
        price: product.price, wholesalePrice: product.wholesalePrice, wholesaleMin: product.wholesaleMin, quantity,
      }]
    })
    if (openDrawer) setDrawerOpen(true)
  }, [])

  const remove = useCallback((key: string) => setLines((current) => current.filter((line) => line.key !== key)), [])
  const setQuantity = useCallback((key: string, quantity: number) => {
    if (quantity <= 0) return remove(key)
    setLines((current) => current.map((line) => (line.key === key ? { ...line, quantity: Math.min(999, quantity) } : line)))
  }, [remove])
  const clear = useCallback(() => setLines([]), [])

  const unitPrice = useCallback((line: Pick<CartLine, 'price' | 'wholesalePrice'>) => (mode === 'distribuidor' ? line.wholesalePrice : line.price), [mode])

  const value = useMemo<CartValue>(() => {
    // El mínimo de distribuidor se cuenta por referencia (todas las tallas del mismo producto suman).
    const perProduct = new Map<string, number>()
    lines.forEach((line) => perProduct.set(line.productId, (perProduct.get(line.productId) ?? 0) + line.quantity))
    const belowMinimum = mode === 'distribuidor' ? lines.filter((line) => (perProduct.get(line.productId) ?? 0) < line.wholesaleMin) : []
    return {
      lines, mode, setMode, add, setQuantity, remove, clear, unitPrice, drawerOpen, setDrawerOpen,
      count: lines.reduce((sum, line) => sum + line.quantity, 0),
      subtotal: lines.reduce((sum, line) => sum + unitPrice(line) * line.quantity, 0),
      belowMinimum,
    }
  }, [lines, mode, add, setQuantity, remove, clear, unitPrice, drawerOpen])

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

// eslint-disable-next-line react-refresh/only-export-components
export function useCart() {
  const value = useContext(CartContext)
  if (!value) throw new Error('useCart debe usarse dentro de CartProvider')
  return value
}
