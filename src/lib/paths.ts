export const paths = {
  home: '/',
  shop: '/tienda',
  category: (id: string) => `/tienda/${id}`,
  product: (slug: string) => `/producto/${slug}`,
  cart: '/carrito',
  checkout: '/pagar',
  wholesale: '/distribuidores',
}
