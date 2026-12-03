// Belleza y cuidado personal, para la estantería. DATOS DE EJEMPLO: productos, marcas, precios e
// ingredientes no son reales y deben reemplazarse por los del proveedor (ver BRAIN.md → Pendientes).
// Sin calificaciones ni reseñas: solo se muestran cuando existan reseñas reales.
import type { ShelfProduct } from '@/components/ui/skincare-product-shelf'
import type { Product } from './catalog'

type Beauty = Omit<ShelfProduct, 'category'> & { category: string; wholesalePrice: number; wholesaleMin: number; isNew?: boolean }

const items: Beauty[] = [
  {
    id: 'crema-barrera', kind: 'jar', brand: 'Lumen', name: 'Crema hidratante barrera', short: 'Barrera', sub: 'Crema hidratante', category: 'Hidratante',
    color: '#f3f1ec', cap: '#f6f5f1', label: '#f3f1ec', ink: '#1a1a1a', price: 79000, wholesalePrice: 49000, wholesaleMin: 12, sizes: ['50 ml'],
    tagline: 'Una crema acolchada para fortalecer la barrera de la piel.',
    description: 'Hidratante rica pero ligera con ceramidas y pantenol que calma la piel seca o sensible.',
    benefits: ['Con ceramidas', 'Sin fragancia', 'Piel seca y sensible'],
    ingredients: 'Aqua, escualano, glicerina, ceramidas, pantenol, niacinamida.',
    howTo: 'Aplica una pequeña cantidad sobre la piel limpia, mañana y noche.', isNew: true,
  },
  {
    id: 'serum-niacinamida', kind: 'dropper', brand: 'Lumen', name: 'Sérum niacinamida 10 %', short: 'Niacinamida', sub: '10 % + zinc', category: 'Sérum',
    color: '#e9eef0', cap: '#f7f7f5', label: '#ffffff', ink: '#111111', glass: true, liquid: '#f4efe2', price: 59000, wholesalePrice: 35000, wholesaleMin: 12, sizes: ['30 ml'],
    tagline: 'Para poros visibles y brillo.',
    description: 'Sérum acuoso con niacinamida y zinc que ayuda a equilibrar la grasa y afinar la apariencia de los poros.',
    benefits: ['Afina poros', 'Controla brillo', 'Vegano'],
    ingredients: 'Aqua, niacinamida, zinc PCA, glicerina.',
    howTo: 'Aplica unas gotas en el rostro mañana y noche, antes de la crema.',
  },
  {
    id: 'protector-mineral', kind: 'tube', brand: 'Ámbar Studio', name: 'Protector solar mineral FPS 30', short: 'Protector mineral', sub: 'FPS 30', category: 'Protector solar',
    color: '#f6f6f3', cap: '#efeee9', label: '#f6f6f3', ink: '#111111', price: 69000, wholesalePrice: 42000, wholesaleMin: 12, sizes: ['50 ml'],
    tagline: 'Protección de amplio espectro sin rastro blanco.',
    description: 'Protector ligero con filtros minerales y antioxidantes. Se funde en todos los tonos de piel.',
    benefits: ['FPS 30', 'Filtros minerales', 'Funciona bajo el maquillaje'],
    ingredients: 'Aqua, óxido de zinc, dióxido de titanio, tocoferol, glicerina.',
    howTo: 'Aplica generosamente como último paso de la mañana. Reaplica cada dos horas al sol.',
  },
  {
    id: 'locion-avena', kind: 'pump', brand: 'Casa Alba', name: 'Loción corporal de avena', short: 'loción de avena', sub: 'cuerpo', category: 'Cuerpo',
    color: '#ebe3d9', cap: '#e6ddd2', label: '#ebe3d9', ink: '#6b5a4c', price: 54000, wholesalePrice: 32000, wholesaleMin: 12, sizes: ['250 ml'],
    tagline: 'Una loción sedosa para piel suave todo el día.',
    description: 'Loción corporal con avena coloidal y manteca de karité que hidrata sin sensación grasosa.',
    benefits: ['Avena coloidal', 'Absorción rápida', 'Uso diario'],
    ingredients: 'Aqua, glicerina, avena coloidal, manteca de karité, pantenol.',
    howTo: 'Aplica sobre la piel después del baño.',
  },
  {
    id: 'serum-hialuronico', kind: 'dropper', brand: 'Lumen', name: 'Sérum ácido hialurónico', short: 'Hialurónico', sub: '2 % + B5', category: 'Sérum',
    color: '#e9eef0', cap: '#f7f7f5', label: '#ffffff', ink: '#111111', glass: true, liquid: '#eef3f6', price: 59000, wholesalePrice: 35000, wholesaleMin: 12, sizes: ['30 ml'],
    tagline: 'Hidratación en varias capas con vitamina B5.',
    description: 'Ácido hialurónico de varios pesos moleculares con vitamina B5 para una piel más llena y suave.',
    benefits: ['Varios pesos de AH', 'Libre de aceites', 'Todo tipo de piel'],
    ingredients: 'Aqua, hialuronato de sodio, propanediol, pantenol.',
    howTo: 'Aplica unas gotas sobre la piel húmeda y sella con crema.',
  },
  {
    id: 'fluido-solar', kind: 'pump', brand: 'Ámbar Studio', name: 'Fluido solar invisible FPS 50', short: 'Fluido invisible', sub: 'FPS 50', category: 'Protector solar',
    color: '#f1ede6', cap: '#2b2b2b', label: '#f1ede6', ink: '#3c342d', price: 89000, wholesalePrice: 55000, wholesaleMin: 12, sizes: ['50 ml'],
    tagline: 'Un fluido diario muy ligero con alta protección.',
    description: 'Fluido de acabado transparente que desaparece en la piel y sirve de base hidratante.',
    benefits: ['FPS 50', 'Acabado invisible', 'Resistente al agua'],
    ingredients: 'Aqua, filtros UV, glicerina, niacinamida.',
    howTo: 'Aplica dos dedos de producto en rostro y cuello cada mañana.', isNew: true,
  },
  {
    id: 'balsamo-labial', kind: 'lip', brand: 'Casa Alba', name: 'Bálsamo labial con péptidos', short: 'bálsamo', sub: 'labial', category: 'Labios',
    color: '#e7c3bb', cap: '#e7c3bb', label: '#e7c3bb', ink: '#7d4740', price: 45000, wholesalePrice: 26000, wholesaleMin: 24, sizes: ['10 ml'],
    tagline: 'Un bálsamo brillante y acolchado.',
    description: 'Tratamiento espeso de alto brillo con péptidos y karité, con un toque de color.',
    benefits: ['Con péptidos', 'Brillo sin pegajosidad', 'Tinte suave'],
    ingredients: 'Polibuteno, manteca de karité, péptidos, aceite de babasú, tocoferol.',
    howTo: 'Aplica sobre los labios cuando quieras.',
  },
  {
    id: 'limpiador-escualano', kind: 'tube', brand: 'Lumen', name: 'Limpiador de escualano', short: 'Escualano', sub: 'Limpiador', category: 'Limpieza',
    color: '#f6f6f3', cap: '#f6f6f3', label: '#f6f6f3', ink: '#111111', price: 49000, wholesalePrice: 29000, wholesaleMin: 12, sizes: ['150 ml'],
    tagline: 'Un limpiador bálsamo que retira el maquillaje.',
    description: 'Bálsamo suave que se vuelve aceite al masajear y disuelve maquillaje y protector sin resecar.',
    benefits: ['Desmaquilla', 'No reseca', 'Se enjuaga fácil'],
    ingredients: 'Escualano, aqua, glicerina, estearato de sacarosa.',
    howTo: 'Masajea sobre la piel seca, agrega agua y enjuaga.',
  },
  {
    id: 'champu-malta', kind: 'bottle', brand: 'Norte & Co.', name: 'Champú de malta y lúpulo', short: 'Malta y lúpulo', sub: 'Champú volumen', category: 'Cabello',
    color: '#7a3f14', cap: '#141414', label: '#f6f2ea', ink: '#111111', glass: true, liquid: '#b8752a', price: 62000, compareAt: 74000, wholesalePrice: 38000, wholesaleMin: 12, sizes: ['300 ml'],
    tagline: 'Cuerpo y brillo para el cabello fino.',
    description: 'Con extracto de lúpulo, proteína de malta y biotina para dar volumen desde la raíz.',
    benefits: ['Volumen', 'Sin sulfatos', 'Apto para cabello teñido'],
    ingredients: 'Aqua, extracto de lúpulo, proteína de cebada, coco-glucósido, biotina.',
    howTo: 'Masajea sobre el cabello húmedo, deja un minuto y enjuaga.',
  },
  {
    id: 'tonico-glicolico', kind: 'bottle', brand: 'Lumen', name: 'Tónico exfoliante glicólico 7 %', short: 'Glicólico 7 %', sub: 'Tónico exfoliante', category: 'Exfoliante',
    color: '#e8eef0', cap: '#f4f4f1', label: '#ffffff', ink: '#111111', glass: true, liquid: '#f2e9ee', price: 64000, wholesalePrice: 39000, wholesaleMin: 12, sizes: ['240 ml'],
    tagline: 'Exfolia para una piel más luminosa y lisa.',
    description: 'Tónico con ácido glicólico y aloe que renueva suavemente la superficie de la piel.',
    benefits: ['Ácido glicólico 7 %', 'Más luminosidad', 'Uso nocturno'],
    ingredients: 'Aqua, ácido glicólico, agua de rosas, aloe vera.',
    howTo: 'Pasa un algodón por el rostro en la noche. Usa protector solar al día siguiente.',
  },
  {
    id: 'crema-noche', kind: 'jar', brand: 'Casa Alba', name: 'Crema de noche manteca', short: 'manteca', sub: 'crema de noche', category: 'Noche',
    color: '#e8dbd1', cap: '#e8dbd1', label: '#e8dbd1', ink: '#6b4f44', price: 92000, wholesalePrice: 57000, wholesaleMin: 12, sizes: ['50 ml'],
    tagline: 'Una crema envolvente para amanecer con la piel suave.',
    description: 'Crema de noche densa con karité, péptidos y bakuchiol que repone la hidratación mientras duermes.',
    benefits: ['Bakuchiol y péptidos', 'Rica, no grasosa', 'Reparación nocturna'],
    ingredients: 'Aqua, manteca de karité, escualano, bakuchiol, péptidos, ceramidas.',
    howTo: 'Aplica como último paso de la rutina de noche.',
  },
  {
    id: 'eau-de-parfum-1', kind: 'perfume', brand: 'Vértice', name: 'Eau de parfum N.º 1', short: 'N.º 1', sub: 'Eau de parfum', category: 'Perfume',
    color: '#eeece8', cap: '#151515', label: '#eeece8', ink: '#1a1a1a', glass: true, liquid: '#f1e2cd', price: 229000, wholesalePrice: 149000, wholesaleMin: 6, sizes: ['100 ml'],
    tagline: 'Almizcle, té blanco y un toque de higo.',
    description: 'Un aroma cercano a la piel, cálido por el almizcle y fresco por el té blanco y el higo verde.',
    benefits: ['Larga duración', 'Fórmula vegana', 'Frasco recargable'],
    ingredients: 'Alcohol, parfum, aqua.',
    howTo: 'Aplica en muñecas y cuello.', isNew: true,
  },
]

export const shelfItems: ShelfProduct[] = items.map(({ wholesalePrice: _w, wholesaleMin: _m, isNew: _n, ...rest }) => rest)

export const beautyProducts: Product[] = items.map((b) => ({
  id: `be-${b.id}`, slug: b.id, name: b.name, brand: b.brand ?? '', category: 'belleza',
  price: b.price, compareAt: b.compareAt, wholesalePrice: b.wholesalePrice, wholesaleMin: b.wholesaleMin,
  description: b.description, details: [...b.benefits, b.sizes[0]], isNew: b.isNew,
  art: shelfItems.find((s) => s.id === b.id),
}))

export const shelfRows = ['Cuidado facial', 'Protección y cuerpo', 'Cabello, noche y perfumería']
