import { useCart, type PriceMode } from '@/context/CartContext'
import { cn } from '@/lib/utils'

const options: { id: PriceMode; label: string }[] = [
  { id: 'detal', label: 'Detal' },
  { id: 'distribuidor', label: 'Distribuidor' },
]

/** Cambia entre precios al detal y precios de distribuidor. */
export function ModeSwitch({ className }: { className?: string }) {
  const { mode, setMode } = useCart()
  return (
    <div role="radiogroup" aria-label="Tipo de precio" className={cn('inline-flex rounded-full border border-border bg-card p-0.5 text-xs', className)}>
      {options.map((o) => (
        <button
          key={o.id}
          type="button"
          role="radio"
          aria-checked={mode === o.id}
          onClick={() => setMode(o.id)}
          className={cn('rounded-full px-3 py-1.5 font-medium transition-colors', mode === o.id ? 'bg-primary text-primary-foreground' : 'text-muted-foreground hover:text-foreground')}
        >
          {o.label}
        </button>
      ))}
    </div>
  )
}
