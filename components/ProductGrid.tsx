import { products } from "@/data/products";
import { ProductCard } from "@/components/ProductCard";
import { AnimatedContainer } from "@/components/AnimatedContainer";

export function ProductGrid() {
  return (
    <div className="mx-auto grid max-w-[1280px] items-stretch gap-6 md:grid-cols-2 xl:grid-cols-4">
      {products.map((product, index) => (
        <AnimatedContainer key={product.key} delay={index * 0.06} className="h-full">
          <ProductCard product={product} />
        </AnimatedContainer>
      ))}
    </div>
  );
}
