# Brain · Multimarca

Fuente de verdad del proyecto. Actualizar cuando cambie una decisión.

## Qué es
E-commerce multimarca (ropa, relojes, joyas, zapatos, bolsos, accesorios) con dos tipos de cliente: detal y distribuidor. Proyecto creado 2026-12-02; base tomada de los patrones de `Dev/ecomerce-vg` (JDveraGO) y `Dev/ecommerce-platform VIARO`: carrito en localStorage, COP con `Intl`, URLs en español, pedido por correo/WhatsApp mientras no haya backend.

## Publicación
Demo en GitHub Pages: https://sktvera.github.io/multimarca/ (repo público sktvera/multimarca, publicado 2026-12-02 con autorización del usuario). Push a `main` = nueva publicación.

## Decisiones
- D-01 Stack: React + Vite + TS + Tailwind v4 + estructura shadcn (lo exige el componente del perchero).
- D-02 Perchero de portada con ilustraciones del componente, no fotos: las fotos de stock no son recortes PNG de 200 × 310 con frente/espalda/lado.
- D-03 Modo distribuidor = conmutador público de precios + mínimo por referencia (las tallas suman). No hay cuentas ni aprobación aún.
- D-04 Marcas del catálogo inventadas (Casa Alba, Norte & Co., Vértice, Lumen, Ruta 7, Ámbar Studio). Fotos de Unsplash elegidas sin logos de marcas reales visibles.
- D-05 Sin pasarela de pago: el pedido se arma como mensaje (mailto o wa.me) y el carrito se vacía.
- D-06 (2026-12-02) Categoría Belleza (facial, cuerpo, cabello, perfumería) mostrada como estanterías con `skincare-product-shelf` (Aakash Mehra, adaptado: español, COP, sin cabecera propia, conectado al carrito y al modo distribuidor). Los productos se dibujan (envases SVG), no usan fotos; la marca impresa es la del producto.
- D-08 (2026-12-02) Colores por producto (`colors` en `catalog.ts`, el primero es el de la foto). Se preselecciona el color de la foto y, si el cliente elige otro, se avisa que la foto es de otro color. El color va en el carrito y el pedido; el mínimo de distribuidor suma colores y tallas de la misma referencia. Filtro por color en la tienda.
- D-07 Sin calificaciones ni reseñas inventadas: el componente solo las muestra si el producto trae `rating` y `reviews` reales.

## Pendientes
- P-01 Confirmar nombre comercial, logo, correo y WhatsApp reales (`src/config.ts`).
- P-02 Catálogo real: marcas, referencias, fotos propias, precios, mínimos de distribuidor, existencias.
- P-03 ¿Los precios de distribuidor deben ser privados (solo cuentas aprobadas)? Hoy son públicos.
- P-04 Backend de pedidos y pasarela de pago (ver backend NestJS de JDveraGO como base).
- P-05 Fotos propias recortadas para el perchero (image/backImage/sideImage).
- P-06 Política de envíos y cambios real (hoy textos genéricos; envío gratis desde $250.000 es ejemplo).
- P-08 Belleza: productos, marcas, precios e ingredientes de ejemplo (`src/data/beauty.ts`); confirmar con el proveedor y requisitos de registro sanitario (INVIMA) antes de vender cosméticos.
- P-09 Fotos por color: hoy hay una sola foto por producto. Cuando existan, agregar una imagen por color.
- P-07 SEO: prerender y datos estructurados (JDveraGO ya lo resuelve).
