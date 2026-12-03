import { Link } from 'react-router-dom'
import { buttonVariants } from '@/components/ui/button'
import { paths } from '@/lib/paths'

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-xl flex-col items-center px-4 py-28 text-center">
      <p className="font-serif text-7xl italic text-accent">404</p>
      <h1 className="mt-4 text-2xl font-medium">No encontramos esta página</h1>
      <p className="mt-2 text-muted-foreground">Puede que el producto ya no esté disponible.</p>
      <Link to={paths.shop} className={buttonVariants({ className: 'mt-8' })}>Ir a la tienda</Link>
    </div>
  )
}
