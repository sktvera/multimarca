import type { ProductColor } from '@/data/catalog'
import { cn } from '@/lib/utils'

/** Muestras de color seleccionables (radiogroup accesible). */
export function ColorSwatches({ colors, value, onChange, size = 'md' }: { colors: ProductColor[]; value: string; onChange: (name: string) => void; size?: 'sm' | 'md' }) {
  return (
    <div role="radiogroup" aria-label="Color" className="flex flex-wrap gap-2.5">
      {colors.map((c) => {
        const on = c.name === value
        return (
          <button
            key={c.name}
            type="button"
            role="radio"
            aria-checked={on}
            aria-label={c.name}
            title={c.name}
            onClick={() => onChange(c.name)}
            className={cn(
              'rounded-full p-[3px] outline-none ring-offset-background transition-shadow focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2',
              on ? 'shadow-[0_0_0_2px_var(--color-foreground)]' : 'shadow-[0_0_0_1px_var(--color-border)] hover:shadow-[0_0_0_1px_var(--color-muted-foreground)]',
            )}
          >
            <span className={cn('block rounded-full shadow-[inset_0_0_0_1px_rgba(0,0,0,0.12)]', size === 'sm' ? 'size-5' : 'size-8')} style={{ background: c.swatch }} />
          </button>
        )
      })}
    </div>
  )
}

/** Puntos de color de solo lectura para tarjetas. */
export function ColorDots({ colors, max = 4 }: { colors: ProductColor[]; max?: number }) {
  return (
    <div className="flex items-center gap-1" aria-label={`${colors.length} colores: ${colors.map((c) => c.name).join(', ')}`}>
      {colors.slice(0, max).map((c) => <span key={c.name} aria-hidden className="size-3 rounded-full shadow-[inset_0_0_0_1px_rgba(0,0,0,0.15)]" style={{ background: c.swatch }} />)}
      {colors.length > max && <span aria-hidden className="text-[11px] text-muted-foreground">+{colors.length - max}</span>}
    </div>
  )
}
