// Datos de contacto de la tienda. PENDIENTE: confirmar correo y WhatsApp reales antes de publicar.
export const site = {
  name: 'Multimarca',
  tagline: 'Moda, relojes, joyas y accesorios',
  email: 'ventas@multimarca.example',
  whatsapp: '', // Ej.: '573001234567'. Vacío: los pedidos y solicitudes se envían por correo.
  freeShippingFrom: 250000, // ejemplo
}

export function contactLink(subject: string, body = '') {
  if (site.whatsapp) return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(`${subject}\n${body}`)}`
  return `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
}
