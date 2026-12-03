# Multimarca

Tienda en línea multimarca: ropa, relojes, joyas, zapatos, bolsos y accesorios de vestir. Vende **al detal** y a **distribuidores** (precio por volumen con mínimo por referencia).

> Catálogo, marcas, precios, mínimos y datos de contacto son **de ejemplo**. Ver `BRAIN.md → Pendientes`.

## Publicación

GitHub Pages: https://sktvera.github.io/multimarca/ (repo `sktvera/multimarca`, público). Cada push a `main` compila y publica con `.github/workflows/pages.yml` (usa `BASE_PATH=/multimarca/` y copia `index.html` a `404.html` para las rutas de la SPA).

## Stack

React 19 + Vite + TypeScript + Tailwind CSS v4, con estructura shadcn/ui (`components.json`, alias `@/`, componentes en `src/components/ui`). Íconos: lucide-react. Animación de la estantería: motion. Rutas: react-router-dom.

## Correr en local

```bash
npm install
npx vite --port 3300   # http://localhost:3300
npm run build          # verificación de tipos + build de producción en dist/
```

## Rutas

| Ruta | Página |
|---|---|
| `/` | Portada con el perchero interactivo (`ClothingRailHero`) |
| `/tienda`, `/tienda/:categoria` | Catálogo con filtros por marca y orden. `/tienda/belleza` se muestra como estanterías |
| `/producto/:slug` | Detalle, tallas, cantidad y precio detal/distribuidor |
| `/carrito`, `/pagar` | Carrito y pedido (se envía por correo o WhatsApp) |
| `/distribuidores` | Beneficios y solicitud de cuenta de distribuidor |

## Estructura

```
src/
  components/ui/product-rail-gallery.tsx  perchero 3D (componente de 21st.dev, + prop detailAction)
  components/ui/skincare-product-shelf.tsx  estanterías de belleza (motion), adaptado al español y al carrito
  components/ui/button.tsx                botón estilo shadcn
  components/                             Header, Footer, CartDrawer, ProductCard, Price, ModeSwitch
  context/CartContext.tsx                 carrito + modo de precio (localStorage)
  data/catalog.ts                         categorías y productos (ejemplo)
  data/rail.ts                            prendas del perchero (ilustraciones)
  data/beauty.ts                          productos de belleza para la estantería (ejemplo)
  config.ts                               nombre, correo, WhatsApp, envío gratis
  pages/                                  páginas
```

¿Por qué `src/components/ui`? Es la carpeta que usa la CLI de shadcn (`npx shadcn add ...`) según `components.json`; mantenerla permite agregar más componentes de shadcn/21st.dev sin mover imports.
