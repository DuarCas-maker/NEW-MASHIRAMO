import { Suspense } from "react";
import { MeasurementGuide } from "@/components/MeasurementGuide";
import { OrderWizard } from "@/components/OrderWizard";
import { ProductGallerySections } from "@/components/ProductGallerySections";
import { SectionTitle } from "@/components/SectionTitle";

export const metadata = {
  title: "Hacer pedido | Mashiramo",
  description: "Formulario de pedido personalizado Mashiramo con cálculo de talla y datos de entrega.",
};

export default function PedidoPage() {
  return (
    <>
      <section className="bg-secondary py-14 md:py-16">
        <div className="container-shell">
          <SectionTitle
            eyebrow="Pedido"
            title="Hacer pedido para tu mascota"
            text="Completa tus datos, elige el producto, calcula la talla y deja lista la información de entrega."
          />
          <div className="grid gap-8 xl:grid-cols-[0.78fr_1.22fr]">
            <div className="xl:sticky xl:top-28 xl:self-start">
              <MeasurementGuide />
            </div>
            <Suspense fallback={<div className="rounded-xl bg-white p-8 shadow-card">Cargando formulario...</div>}>
              <OrderWizard />
            </Suspense>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="container-shell">
          <SectionTitle
            eyebrow="Galería"
            title="Explora las referencias completas"
            text="Las imágenes se muestran completas para que puedas revisar cada estilo antes de continuar."
          />
          <ProductGallerySections />
        </div>
      </section>
    </>
  );
}
