import type { RailGarment } from '@/components/ui/product-rail-gallery'
import { getProduct } from './catalog'
import { shortPrice } from '@/lib/format'

// Prendas del perchero de la portada. Se dibujan con las ilustraciones del componente (sin fotos recortadas):
// cuando haya fotos propias en PNG transparente de 200 × 310, se agregan en image / backImage / sideImage.
const rail: { slug: string; kind: RailGarment['kind']; color: string; trim?: string }[] = [
  { slug: 'camiseta-basica-blanca', kind: 'tee', color: '#EFEBE2' },
  { slug: 'camisa-estampada-azul', kind: 'shirt', color: '#5F7FA3' },
  { slug: 'buzo-cuello-redondo-blanco', kind: 'knit', color: '#E4E0D8' },
  { slug: 'buzo-con-capota-gris', kind: 'hoodie', color: '#A0A5AB', trim: '#E9E6E0' },
  { slug: 'chaqueta-de-cuero', kind: 'jacket', color: '#2A2522', trim: '#B9A27A' },
  { slug: 'abrigo-largo-camel', kind: 'coat', color: '#B88A5A', trim: '#3B2A1C' },
]

export const railItems: RailGarment[] = rail.flatMap(({ slug, kind, color, trim }) => {
  const product = getProduct(slug)
  if (!product) return []
  return [{ id: product.slug, name: product.name, description: product.description, details: product.details, tag: shortPrice(product.price), kind, color, trim }]
})
