import { ProductArt, type ShelfProduct } from '@/components/ui/skincare-product-shelf'
import { cn } from '@/lib/utils'
import { ProductImage } from './ProductImage'

/** Foto del producto, o el envase dibujado si es de la estantería de belleza. */
export function ProductVisual({ image, art, alt, className, eager }: { image?: string; art?: ShelfProduct; alt: string; className?: string; eager?: boolean }) {
  if (art) {
    return (
      <div role="img" aria-label={alt} className={cn('flex items-end justify-center bg-[#eeebe5] px-[18%] pb-[8%] pt-[10%]', className)}>
        <ProductArt p={art} className="h-full max-h-full w-auto" />
      </div>
    )
  }
  return <ProductImage src={image ?? ''} alt={alt} className={className} eager={eager} />
}
