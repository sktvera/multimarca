const cop = new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', maximumFractionDigits: 0 })

export const formatPrice = (value: number) => cop.format(Math.round(Number(value) || 0))

/** Precio corto para etiquetas colgantes: $189 mil */
export const shortPrice = (value: number) => `$${Math.round(value / 1000)} mil`
