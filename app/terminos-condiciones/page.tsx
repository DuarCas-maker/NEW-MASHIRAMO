import { SectionTitle } from "@/components/SectionTitle";

export const metadata = {
  title: "Términos y condiciones | Mashiramo",
};

export default function TermsPage() {
  return (
    <section className="py-20">
      <div className="container-shell">
        <SectionTitle
          eyebrow="Legal"
          title="Términos y condiciones"
          text="Contenido legal pendiente de validación. Esta página queda preparada para publicar los términos oficiales de compra y uso."
        />
      </div>
    </section>
  );
}
