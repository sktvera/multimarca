import { useEffect } from 'react'
import { Outlet, Route, Routes, useLocation, useParams } from 'react-router-dom'
import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import { CartDrawer } from '@/components/CartDrawer'
import Home from '@/pages/Home'
import Shop from '@/pages/Shop'
import ProductDetail from '@/pages/ProductDetail'
import Cart from '@/pages/Cart'
import Checkout from '@/pages/Checkout'
import Wholesale from '@/pages/Wholesale'
import NotFound from '@/pages/NotFound'

function ScrollToTop() {
  const { pathname, hash } = useLocation()
  useEffect(() => { if (!hash) window.scrollTo({ top: 0 }) }, [pathname, hash])
  return null
}

// Remonta la página de producto al cambiar de producto, para no arrastrar talla ni cantidad.
function ProductRoute() {
  const { slug } = useParams()
  return <ProductDetail key={slug} />
}

// Reinicia filtros (marca, color, orden) al cambiar de categoría.
function ShopRoute() {
  const { categoria } = useParams()
  return <Shop key={categoria ?? 'todo'} />
}

function Layout() {
  return (
    <div className="flex min-h-svh flex-col">
      <a href="#contenido" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground">Saltar al contenido</a>
      <ScrollToTop />
      <Header />
      <main id="contenido" tabIndex={-1} className="flex-1 outline-none"><Outlet /></main>
      <Footer />
      <CartDrawer />
    </div>
  )
}

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="tienda" element={<ShopRoute />} />
        <Route path="tienda/:categoria" element={<ShopRoute />} />
        <Route path="producto/:slug" element={<ProductRoute />} />
        <Route path="carrito" element={<Cart />} />
        <Route path="pagar" element={<Checkout />} />
        <Route path="distribuidores" element={<Wholesale />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
