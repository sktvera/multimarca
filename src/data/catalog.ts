// Catálogo de EJEMPLO. Marcas, precios, existencias y condiciones de distribuidor no son reales:
// se reemplazan por los del inventario cuando el negocio los confirme (ver BRAIN.md → Pendientes).

import type { ShelfProduct } from '@/components/ui/skincare-product-shelf'
import { beautyProducts } from './beauty'

export type CategoryId = 'ropa' | 'relojes' | 'joyas' | 'zapatos' | 'bolsos' | 'accesorios' | 'belleza'

export interface Category {
  id: CategoryId
  name: string
  blurb: string
  /** Foto de la categoría; si no hay, se dibujan productos de la estantería. */
  image?: string
}

export interface ProductColor {
  name: string
  /** Cualquier fondo CSS: color o degradado (estampados, carey, multicolor). */
  swatch: string
}

export interface Product {
  id: string
  slug: string
  name: string
  brand: string
  category: CategoryId
  /** Precio al detal en COP. */
  price: number
  /** Precio por unidad para distribuidores en COP. */
  wholesalePrice: number
  /** Unidades mínimas por referencia para acceder al precio de distribuidor. */
  wholesaleMin: number
  /** Precio anterior, si está en promoción. */
  compareAt?: number
  /** Foto del producto. Los de belleza no tienen: se dibujan con `art`. */
  image?: string
  art?: ShelfProduct
  description: string
  details: string[]
  options?: { label: string; values: string[] }
  /** Colores disponibles. El primero es el que muestra la foto. */
  colors?: ProductColor[]
  isNew?: boolean
}

const img = (id: string, w = 900) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=75`

export const categories: Category[] = [
  { id: 'ropa', name: 'Ropa', blurb: 'Camisas, punto, chaquetas y básicos de temporada.', image: img('1490481651871-ab68de25d43d') },
  { id: 'relojes', name: 'Relojes', blurb: 'Análogos, cronógrafos y de vestir.', image: img('1524592094714-0f0654e20314') },
  { id: 'joyas', name: 'Joyas', blurb: 'Plata, acero y baño de oro para todos los días.', image: img('1515562141207-7a88fb7ce338') },
  { id: 'zapatos', name: 'Zapatos', blurb: 'Tenis, cuero y calzado de ocasión.', image: img('1533867617858-e7b97e060509') },
  { id: 'bolsos', name: 'Bolsos', blurb: 'Carteras, morrales y bolsos de mano.', image: img('1584917865442-de89df76afd3') },
  { id: 'accesorios', name: 'Accesorios', blurb: 'Gafas, gorras y billeteras.', image: img('1511499767150-a48a237f0083') },
  { id: 'belleza', name: 'Belleza', blurb: 'Cuidado facial, cuerpo, cabello y perfumería.' },
]

export const brands = ['Ámbar Studio', 'Casa Alba', 'Lumen', 'Norte & Co.', 'Ruta 7', 'Vértice']

export const products: Product[] = [
  // Relojes
  { id: 'r-01', slug: 'reloj-minimalista-blanco', name: 'Reloj minimalista', brand: 'Lumen', category: 'relojes', price: 329000, wholesalePrice: 215000, wholesaleMin: 6, compareAt: 389000,
    image: img('1523275335684-37898b6baf30'), description: 'Esfera negra limpia sobre caja y correa blancas. Ligero y fácil de combinar.',
    details: ['Caja 38 mm', 'Cuarzo', 'Correa de silicona'], isNew: true, },
  { id: 'r-02', slug: 'reloj-clasico-correa-cuero', name: 'Reloj clásico correa de cuero', brand: 'Vértice', category: 'relojes', price: 389000, wholesalePrice: 255000, wholesaleMin: 6,
    image: img('1524592094714-0f0654e20314'), description: 'Esfera blanca, agujas finas y correa de cuero genuino para la oficina o el fin de semana.',
    details: ['Caja 40 mm', 'Cuarzo', 'Correa de cuero'], },
  { id: 'r-03', slug: 'cronografo-correa-cuero', name: 'Cronógrafo correa de cuero', brand: 'Vértice', category: 'relojes', price: 549000, wholesalePrice: 360000, wholesaleMin: 4,
    image: img('1542496658-e33a6d0d50f6'), description: 'Cronógrafo con dos subesferas, bisel taquimétrico y correa de cuero café.',
    details: ['Caja 42 mm', 'Cronógrafo', 'Correa de cuero'], },
  { id: 'r-04', slug: 'reloj-vestir-esfera-negra', name: 'Reloj de vestir esfera negra', brand: 'Casa Alba', category: 'relojes', price: 459000, wholesalePrice: 299000, wholesaleMin: 4,
    image: img('1612817159949-195b6eb9e31a'), description: 'Caja de acero pulido y esfera negra con índices aplicados. Para ocasiones especiales.',
    details: ['Caja 39 mm', 'Acero pulido', 'Correa de cuero'], },
  { id: 'r-05', slug: 'reloj-oro-rosa', name: 'Reloj de pulso metálico', brand: 'Lumen', category: 'relojes', price: 359000, wholesalePrice: 235000, wholesaleMin: 6,
    image: img('1522312346375-d1a52e2b99b3'), description: 'Caja y pulso en tono oro rosa con esfera clara.',
    details: ['Caja 36 mm', 'Cuarzo', 'Acabado oro rosa'], },
  // Joyas
  { id: 'j-01', slug: 'collar-de-perlas', name: 'Collar de perlas', brand: 'Ámbar Studio', category: 'joyas', price: 189000, wholesalePrice: 115000, wholesaleMin: 12,
    image: img('1515562141207-7a88fb7ce338'), description: 'Perlas de agua dulce con cierre en plata 925. Un clásico que no pasa de moda.',
    details: ['Perlas de agua dulce', 'Cierre plata 925', '45 cm'], isNew: true, },
  { id: 'j-02', slug: 'anillo-solitario', name: 'Anillo solitario', brand: 'Ámbar Studio', category: 'joyas', price: 189000, wholesalePrice: 115000, wholesaleMin: 12,
    image: img('1605100804763-247f67b3557e'), description: 'Anillo de plata con circón central talla brillante.',
    details: ['Plata 925', 'Circón', 'Tallas 5 a 9'], options: { label: 'Talla', values: ['5', '6', '7', '8', '9'] }, },
  { id: 'j-03', slug: 'aretes-argolla-dorados', name: 'Aretes argolla', brand: 'Lumen', category: 'joyas', price: 99000, wholesalePrice: 58000, wholesaleMin: 12,
    image: img('1617038220319-276d3cfab638'), description: 'Argollas texturizadas con baño de oro, livianas para todo el día.',
    details: ['Baño de oro', 'Hipoalergénico', '20 mm'], },
  { id: 'j-04', slug: 'pulsera-eslabones', name: 'Pulsera de eslabones', brand: 'Casa Alba', category: 'joyas', price: 129000, wholesalePrice: 76000, wholesaleMin: 12,
    image: img('1611591437281-460bfbe1220a'), description: 'Eslabones calados en tono oro rosa con cierre de mosquetón.',
    details: ['Acero', 'Baño oro rosa', '18 cm'], },
  { id: 'j-05', slug: 'cadena-gruesa-dorada', name: 'Cadena gruesa', brand: 'Ámbar Studio', category: 'joyas', price: 169000, wholesalePrice: 99000, wholesaleMin: 12,
    image: img('1602173574767-37ac01994b2a'), description: 'Cadena de eslabón grueso con baño de oro de 18k.',
    details: ['Baño de oro 18k', 'Eslabón grueso', '45 cm'], },
  // Zapatos
  { id: 'z-01', slug: 'tenis-urbanos', name: 'Tenis urbanos', brand: 'Ruta 7', category: 'zapatos', price: 269000, wholesalePrice: 175000, wholesaleMin: 6,
    image: img('1560769629-975ec94e6a86'), description: 'Tenis livianos de colores con suela de caucho y plantilla acolchada.',
    details: ['Suela de caucho', 'Plantilla acolchada', 'Tallas 36 a 42'], options: { label: 'Talla', values: ['36', '37', '38', '39', '40', '41', '42'] }, isNew: true, },
  { id: 'z-02', slug: 'tenis-blancos', name: 'Tenis clásicos', brand: 'Norte & Co.', category: 'zapatos', price: 299000, wholesalePrice: 195000, wholesaleMin: 6,
    image: img('1603808033192-082d6919d3e1'), description: 'Tenis clásicos de capellada lisa, fáciles de combinar con todo.',
    details: ['Capellada sintética', 'Forro textil', 'Tallas 36 a 42'], options: { label: 'Talla', values: ['36', '37', '38', '39', '40', '41', '42'] }, },
  { id: 'z-03', slug: 'tacon-clasico', name: 'Tacón clásico', brand: 'Casa Alba', category: 'zapatos', price: 239000, wholesalePrice: 155000, wholesaleMin: 6, compareAt: 289000,
    image: img('1543163521-1bf539c55dd2'), description: 'Tacón de 8 cm con puntera afilada y estampado floral.',
    details: ['Tacón 8 cm', 'Capellada sintética', 'Tallas 34 a 39'], options: { label: 'Talla', values: ['34', '35', '36', '37', '38', '39'] }, },
  { id: 'z-04', slug: 'tenis-running-negros', name: 'Tenis de running', brand: 'Ruta 7', category: 'zapatos', price: 319000, wholesalePrice: 209000, wholesaleMin: 6,
    image: img('1491553895911-0055eca6402d'), description: 'Amortiguación de espuma y malla transpirable para entrenar.',
    details: ['Malla transpirable', 'Espuma EVA', 'Tallas 37 a 43'], options: { label: 'Talla', values: ['37', '38', '39', '40', '41', '42', '43'] }, },
  { id: 'z-05', slug: 'zapato-monk-cuero', name: 'Zapato monk de cuero', brand: 'Vértice', category: 'zapatos', price: 349000, wholesalePrice: 229000, wholesaleMin: 6,
    image: img('1533867617858-e7b97e060509'), description: 'Zapato formal de doble hebilla en cuero café.',
    details: ['Cuero', 'Doble hebilla', 'Tallas 38 a 43'], options: { label: 'Talla', values: ['38', '39', '40', '41', '42', '43'] }, },
  { id: 'z-06', slug: 'botas-de-cuero', name: 'Botas de cuero', brand: 'Norte & Co.', category: 'zapatos', price: 389000, wholesalePrice: 255000, wholesaleMin: 4,
    image: img('1520639888713-7851133b1ed0'), description: 'Botas de amarrar en cuero engrasado con suela de tracción.',
    details: ['Cuero engrasado', 'Suela de tracción', 'Tallas 38 a 43'], options: { label: 'Talla', values: ['38', '39', '40', '41', '42', '43'] }, },
  // Bolsos
  { id: 'b-01', slug: 'cartera-estructurada-roja', name: 'Cartera estructurada', brand: 'Casa Alba', category: 'bolsos', price: 349000, wholesalePrice: 225000, wholesaleMin: 4,
    image: img('1584917865442-de89df76afd3'), description: 'Cartera de mano con asa superior y cierre metálico.',
    details: ['Cuero sintético', 'Asa superior', '28 × 20 cm'], isNew: true, },
  { id: 'b-02', slug: 'bolso-de-mano-petroleo', name: 'Bolso de mano con broche', brand: 'Norte & Co.', category: 'bolsos', price: 389000, wholesalePrice: 250000, wholesaleMin: 4,
    image: img('1594223274512-ad4803739b7c'), description: 'Bolso de mano con broche dorado y correa larga desmontable.',
    details: ['Cuero sintético', 'Correa desmontable', '30 × 22 cm'], },
  { id: 'b-03', slug: 'bolso-bandolera-rosa', name: 'Bolso bandolera', brand: 'Lumen', category: 'bolsos', price: 219000, wholesalePrice: 139000, wholesaleMin: 6,
    image: img('1566150905458-1bf1fc113f0d'), description: 'Compacto, con cadena para llevar cruzado y cierre de solapa.',
    details: ['Sintético', 'Cadena metálica', '22 × 16 cm'], },
  { id: 'b-04', slug: 'cartera-naranja', name: 'Cartera tejida', brand: 'Ámbar Studio', category: 'bolsos', price: 279000, wholesalePrice: 179000, wholesaleMin: 6,
    image: img('1590874103328-eac38a683ce7'), description: 'Cartera de mano con tejido trenzado y asa de cuero.',
    details: ['Tejido trenzado', 'Asa de cuero', '26 × 18 cm'], },
  { id: 'b-05', slug: 'morral-urbano', name: 'Morral urbano', brand: 'Ruta 7', category: 'bolsos', price: 259000, wholesalePrice: 165000, wholesaleMin: 6,
    image: img('1553062407-98eeb64c6a62'), description: 'Morral resistente al agua con compartimento acolchado.',
    details: ['Repelente al agua', '20 litros', 'Portátil 15"'], },
  // Accesorios
  { id: 'a-01', slug: 'gafas-de-sol-redondas', name: 'Gafas de sol redondas', brand: 'Lumen', category: 'accesorios', price: 159000, wholesalePrice: 95000, wholesaleMin: 12,
    image: img('1511499767150-a48a237f0083'), description: 'Montura metálica dorada y lentes verdes con protección UV400.',
    details: ['Protección UV400', 'Metal', 'Estuche incluido'], },
  { id: 'a-02', slug: 'gafas-de-sol-negras', name: 'Gafas de sol rectangulares', brand: 'Vértice', category: 'accesorios', price: 179000, wholesalePrice: 109000, wholesaleMin: 12,
    image: img('1572635196237-14b3f281503f'), description: 'Montura de acetato y lentes oscuros polarizados.',
    details: ['Polarizadas', 'UV400', 'Acetato'], isNew: true, },
  { id: 'a-03', slug: 'billetera-de-cuero', name: 'Billetera de cuero', brand: 'Norte & Co.', category: 'accesorios', price: 119000, wholesalePrice: 69000, wholesaleMin: 12,
    image: img('1627123424574-724758594e93'), description: 'Billetera de cuero café con ranuras para tarjetas y bloqueo RFID.',
    details: ['Cuero', 'Bloqueo RFID', '6 tarjetas'], },
  { id: 'a-04', slug: 'gorra-blanca', name: 'Gorra de malla', brand: 'Ruta 7', category: 'accesorios', price: 69000, wholesalePrice: 39000, wholesaleMin: 24,
    image: img('1588850561407-ed78c282e89b'), description: 'Gorra de visera curva con malla trasera y ajuste de broche.',
    details: ['Malla trasera', 'Ajustable', 'Talla única'], },
  // Ropa
  { id: 'p-01', slug: 'camisa-estampada-azul', name: 'Camisa estampada azul', brand: 'Norte & Co.', category: 'ropa', price: 169000, wholesalePrice: 99000, wholesaleMin: 12,
    image: img('1596755094514-f87e34085b2c'), description: 'Camisa de algodón con estampado menudo y manga tres cuartos.',
    details: ['100 % algodón', 'Estampado menudo', 'Tallas S a XL'], options: { label: 'Talla', values: ['S', 'M', 'L', 'XL'] }, },
  { id: 'p-02', slug: 'camiseta-basica-blanca', name: 'Camiseta básica', brand: 'Ruta 7', category: 'ropa', price: 69000, wholesalePrice: 38000, wholesaleMin: 24,
    image: img('1521572163474-6864f9cf17ab'), description: 'Algodón peinado de 220 g, corte regular. El básico que más rota.',
    details: ['220 g', 'Corte regular', 'Tallas S a XL'], options: { label: 'Talla', values: ['S', 'M', 'L', 'XL'] }, isNew: true, },
  { id: 'p-03', slug: 'chaqueta-de-cuero', name: 'Chaqueta de cuero', brand: 'Vértice', category: 'ropa', price: 489000, wholesalePrice: 319000, wholesaleMin: 4,
    image: img('1551028719-00167b16eac5'), description: 'Chaqueta motera en cuero sintético con cremalleras metálicas.',
    details: ['Cuero sintético', 'Forro interior', 'Tallas S a XL'], options: { label: 'Talla', values: ['S', 'M', 'L', 'XL'] }, },
  { id: 'p-04', slug: 'buzo-cuello-redondo-blanco', name: 'Buzo cuello redondo', brand: 'Casa Alba', category: 'ropa', price: 149000, wholesalePrice: 89000, wholesaleMin: 12,
    image: img('1620799140408-edc6dcb6d633'), description: 'Buzo de felpa con puños y pretina de rib.',
    details: ['Felpa perchada', 'Puños de rib', 'Tallas S a XL'], options: { label: 'Talla', values: ['S', 'M', 'L', 'XL'] }, },
  { id: 'p-05', slug: 'buzo-con-capota-gris', name: 'Buzo con capota', brand: 'Ruta 7', category: 'ropa', price: 159000, wholesalePrice: 96000, wholesaleMin: 12,
    image: img('1556821840-3a63f95609a7'), description: 'Felpa perchada de 380 g con bolsillo canguro y cordones.',
    details: ['Felpa 380 g', 'Bolsillo canguro', 'Tallas S a XL'], options: { label: 'Talla', values: ['S', 'M', 'L', 'XL'] }, },
  { id: 'p-06', slug: 'abrigo-largo-camel', name: 'Abrigo largo', brand: 'Casa Alba', category: 'ropa', price: 429000, wholesalePrice: 279000, wholesaleMin: 4,
    image: img('1539533018447-63fcce2678e3'), description: 'Abrigo de paño cruzado, largo a la rodilla, con cinturón.',
    details: ['Paño', 'Largo a la rodilla', 'Tallas S a L'], options: { label: 'Talla', values: ['S', 'M', 'L'] }, isNew: true, },
  { id: 'p-07', slug: 'jean-recto-indigo', name: 'Jean recto', brand: 'Norte & Co.', category: 'ropa', price: 189000, wholesalePrice: 115000, wholesaleMin: 12,
    image: img('1624378439575-d8705ad7ae80'), description: 'Jean de corte recto en denim con cinco bolsillos.',
    details: ['Denim 12 oz', 'Corte recto', 'Tallas 28 a 38'], options: { label: 'Talla', values: ['28', '30', '32', '34', '36', '38'] }, },
  ...beautyProducts,
]

// Colores disponibles por producto (DE EJEMPLO). El primero de cada lista es el color de la foto.
const C = {
  negro: { name: 'Negro', swatch: '#1f1f1f' },
  blanco: { name: 'Blanco', swatch: '#f4f3ef' },
  cafe: { name: 'Café', swatch: '#6b4a33' },
  miel: { name: 'Miel', swatch: '#b07a3e' },
  camel: { name: 'Camel', swatch: '#b88a5a' },
  gris: { name: 'Gris', swatch: '#9a9da1' },
  marino: { name: 'Azul marino', swatch: '#24314f' },
  dorado: { name: 'Dorado', swatch: 'linear-gradient(135deg,#f3dd9a,#c9a54c 55%,#9c7a2c)' },
  plateado: { name: 'Plateado', swatch: 'linear-gradient(135deg,#f4f5f6,#c7c9cc 55%,#8d9095)' },
  oroRosa: { name: 'Oro rosa', swatch: 'linear-gradient(135deg,#f3d2c4,#c99c8a 55%,#9c6f5f)' },
} satisfies Record<string, ProductColor>

const COLORS: Record<string, ProductColor[]> = {
  'reloj-minimalista-blanco': [C.blanco, C.negro, { name: 'Arena', swatch: '#d8c9ae' }],
  'reloj-clasico-correa-cuero': [C.cafe, C.negro, C.miel],
  'cronografo-correa-cuero': [C.cafe, C.negro],
  'reloj-vestir-esfera-negra': [C.negro, C.cafe],
  'reloj-oro-rosa': [C.oroRosa, C.dorado, C.plateado],
  'collar-de-perlas': [{ name: 'Perla blanca', swatch: '#ede7dd' }, { name: 'Champaña', swatch: '#e3cfa8' }],
  'anillo-solitario': [C.plateado, C.dorado, C.oroRosa],
  'aretes-argolla-dorados': [C.dorado, C.plateado],
  'pulsera-eslabones': [C.oroRosa, C.dorado, C.plateado],
  'cadena-gruesa-dorada': [C.dorado, C.plateado],
  'tenis-urbanos': [{ name: 'Multicolor', swatch: 'conic-gradient(#e85d4a,#f2c14e,#5fb3a1,#7a5cc4,#e85d4a)' }, C.blanco, C.negro],
  'tenis-blancos': [{ name: 'Blanco y arena', swatch: 'linear-gradient(90deg,#f4f3ef 50%,#cdb592 50%)' }, C.blanco, C.negro],
  'tacon-clasico': [{ name: 'Floral azul', swatch: 'radial-gradient(circle at 30% 30%,#e86a5a 0 18%,transparent 19%),radial-gradient(circle at 70% 65%,#f2c14e 0 15%,transparent 16%),#2f6fa8' }, C.negro, { name: 'Nude', swatch: '#d9b79c' }],
  'tenis-running-negros': [C.negro, C.gris, C.marino],
  'zapato-monk-cuero': [C.cafe, C.negro],
  'botas-de-cuero': [C.cafe, C.miel, C.negro],
  'cartera-estructurada-roja': [{ name: 'Rojo', swatch: '#b3261e' }, C.negro, C.camel],
  'bolso-de-mano-petroleo': [{ name: 'Verde petróleo', swatch: '#1f5560' }, C.negro, { name: 'Vino', swatch: '#6b1e2e' }],
  'bolso-bandolera-rosa': [{ name: 'Rosa', swatch: '#ebb9bf' }, C.blanco, C.negro],
  'cartera-naranja': [{ name: 'Naranja', swatch: '#d8662a' }, C.camel],
  'morral-urbano': [C.marino, C.negro, C.gris],
  'gafas-de-sol-redondas': [{ name: 'Dorado / verde', swatch: 'linear-gradient(90deg,#c9a54c 50%,#3f5a45 50%)' }, { name: 'Plateado / gris', swatch: 'linear-gradient(90deg,#c7c9cc 50%,#4a4d52 50%)' }],
  'gafas-de-sol-negras': [C.negro, { name: 'Carey', swatch: 'radial-gradient(circle at 30% 40%,#3a2414 0 20%,transparent 21%),radial-gradient(circle at 70% 60%,#2a190d 0 18%,transparent 19%),#8a5a2b' }],
  'billetera-de-cuero': [C.cafe, C.negro],
  'gorra-blanca': [C.blanco, C.negro, { name: 'Beige', swatch: '#d8c9ae' }],
  'camiseta-basica-blanca': [C.blanco, C.negro, { name: 'Gris jaspe', swatch: '#b8b8b6' }, { name: 'Arena', swatch: '#d9cbb0' }],
  'chaqueta-de-cuero': [C.negro, C.cafe],
  'buzo-cuello-redondo-blanco': [C.blanco, C.gris, C.negro],
  'buzo-con-capota-gris': [C.gris, C.negro, C.marino],
  'abrigo-largo-camel': [C.camel, C.negro],
  'jean-recto-indigo': [{ name: 'Índigo', swatch: '#2f3f5c' }, C.negro, { name: 'Azul claro', swatch: '#8fa8c8' }],
}
products.forEach((p) => { if (COLORS[p.slug]) p.colors = COLORS[p.slug] })

/** Todos los colores del catálogo, sin repetir, para el filtro de la tienda. */
export const allColors: ProductColor[] = [...new Map(products.flatMap((p) => p.colors ?? []).map((c) => [c.name, c])).values()]

export const getCategory = (id: string) => categories.find((c) => c.id === id)
export const getProduct = (slug: string) => products.find((p) => p.slug === slug)
export const productsIn = (id: CategoryId) => products.filter((p) => p.category === id)
