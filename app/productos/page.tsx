import { ProductGrid } from "@/components/ProductGrid";
import { SectionTitle } from "@/components/SectionTitle";
import { CTASection } from "@/components/CTASection";
import { ProductGallerySections } from "@/components/ProductGallerySections";

export const metadata = {
  title: "Productos | Mashiramo",
  description: "Catálogo visual de accesorios personalizados para mascotas Mashiramo.",
};

export default function ProductsPage() {
  return (
    <>
      <section className="bg-secondary py-16 md:py-20">
        <div className="container-shell">
          <SectionTitle
            eyebrow="Catálogo"
            title="Productos para mascotas con estilo y medidas pensadas."
            text="Explora las categorías principales de Mashiramo y empieza un pedido desde la web o por WhatsApp."
          />
        </div>
      </section>

      <section className="py-16">
        <div className="container-shell">
          <ProductGrid />
          <div className="mt-8 rounded-xl border border-border bg-secondary p-5 text-sm leading-6 text-muted-foreground">
            Los precios publicados son valores de referencia. En chalecos y productos personalizados, el valor final puede variar según talla, medidas y detalles del diseño.
          </div>
        </div>
      </section>

      <section className="bg-secondary py-16">
        <div className="container-shell">
          <SectionTitle
            eyebrow="Galería"
            title="Mira cada producto con más detalle."
            text="Selecciona una categoría desde las tarjetas o explora las galerías de chalecos, collares, pañoletas y café."
          />
          <ProductGallerySections />
        </div>
      </section>

      <CTASection title="¿Ya sabes qué producto quieres?" text="Completa el formulario y deja tus datos listos para que el equipo te acompañe con el pedido." />
    </>
  );
}
