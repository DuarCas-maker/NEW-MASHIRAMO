import { ArrowRight, ShoppingBag } from "lucide-react";
import { Product } from "@/data/products";
import { ButtonLink } from "@/components/ButtonLink";
import { ProductVisual } from "@/components/ProductVisual";
import { MagneticButton } from "@/components/ui/magnetic-button";

type ProductCardProps = {
  product: Product;
};

export function ProductCard({ product }: ProductCardProps) {
  return (
    <MagneticButton className="h-full w-full" strength={0.08} maxDistance={10}>
      <article className="group flex h-full min-h-[610px] flex-col overflow-hidden rounded-xl border border-border bg-white shadow-card transition duration-300 hover:-translate-y-1 hover:shadow-soft">
        <ProductVisual
          productKey={product.key}
          tone={product.imageTone}
          label={product.badge}
          imageSrc={product.imageSrc}
          imageSrcs={product.imageSrcs}
        />
        <div className="flex flex-1 flex-col p-6">
          <p className="mb-2 text-sm font-bold text-primary">{product.price}</p>
          <h3 className="font-heading text-[1.75rem] font-semibold leading-tight text-foreground">{product.name}</h3>
          <p className="mt-4 text-sm leading-7 text-muted-foreground">{product.description}</p>
          {product.note ? <p className="mt-4 text-xs font-medium leading-5 text-muted-foreground">{product.note}</p> : null}
          <div className="mt-auto flex flex-col gap-3 pt-6 sm:flex-row">
            <ButtonLink href={`/productos#${product.key}`} variant="outline" className="flex-1 gap-2 px-4">
              Ver producto <ArrowRight className="h-4 w-4" />
            </ButtonLink>
            <ButtonLink href={`/pedido?producto=${product.key}`} className="flex-1 gap-2 px-4">
              <ShoppingBag className="h-4 w-4" /> Hacer pedido
            </ButtonLink>
          </div>
        </div>
      </article>
    </MagneticButton>
  );
}
