import { Coffee } from "lucide-react";
import { productGalleries } from "@/data/products";
import { AnimatedContainer } from "@/components/AnimatedContainer";
import { ButtonLink } from "@/components/ButtonLink";

export function ProductGallerySections() {
  return (
    <div className="grid gap-14">
      {productGalleries.map((gallery) => (
        <section key={gallery.key} id={gallery.key} className="scroll-mt-28">
          <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="mb-2 text-xs font-bold uppercase tracking-[0.18em] text-primary">Producto</p>
              <h2 className="font-heading text-3xl font-semibold md:text-4xl">{gallery.title}</h2>
              <p className="mt-3 max-w-2xl text-sm leading-6 text-muted-foreground">{gallery.description}</p>
            </div>
            <ButtonLink href={`/pedido?producto=${gallery.key}`}>Hacer pedido</ButtonLink>
          </div>

          {gallery.images.length > 0 ? (
            <div className="grid items-start gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {gallery.images.map((image, index) => (
                <AnimatedContainer key={image} delay={index * 0.04}>
                  <article className="group overflow-hidden rounded-xl border border-border bg-white shadow-card transition duration-300 hover:-translate-y-1 hover:shadow-soft">
                    <img
                      src={image}
                      alt={`${gallery.title} ${index + 1}`}
                      className="h-auto w-full object-contain transition duration-500 group-hover:scale-[1.02]"
                    />
                  </article>
                </AnimatedContainer>
              ))}
            </div>
          ) : (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {[1, 2, 3, 4].map((item) => (
                <div key={item} className="placeholder-photo flex aspect-square items-center justify-center rounded-xl border border-border bg-white shadow-card">
                  <div className="text-center text-primary">
                    <Coffee className="mx-auto mb-3 h-9 w-9" />
                    <p className="text-sm font-semibold">Imagen pendiente</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      ))}
    </div>
  );
}
