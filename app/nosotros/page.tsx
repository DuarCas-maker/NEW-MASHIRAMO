import { HeartHandshake, HelpCircle, PawPrint } from "lucide-react";
import { CTASection } from "@/components/CTASection";
import { FAQAccordion } from "@/components/FAQAccordion";
import { SectionTitle } from "@/components/SectionTitle";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { CONTACT_EMAIL, COVERAGE_CITY, DELIVERY_TIME } from "@/lib/config";

export const metadata = {
  title: "Nosotros | Mashiramo",
  description: "Conoce la historia, motivación y atención de Mashiramo.",
};

export default function AboutPage() {
  return (
    <>
      <section className="bg-secondary py-16 md:py-20">
        <div className="container-shell">
          <SectionTitle
            eyebrow="Nosotros"
            title="Una marca para mascotas que son parte de la familia."
            text="Mashiramo combina estilo, comodidad y personalización para crear productos con intención."
          />
        </div>
      </section>

      <section className="py-16">
        <div className="container-shell grid gap-6 md:grid-cols-3">
          <article className="rounded-xl border border-border bg-white p-6 shadow-card">
            <PawPrint className="mb-5 h-9 w-9 text-primary" />
            <h2 className="font-heading text-3xl font-semibold">¿Qué es Mashiramo?</h2>
            <p className="mt-4 text-sm leading-7 text-muted-foreground">
              Mashiramo es una marca creada para diseñar productos especiales para mascotas, combinando estilo, comodidad y personalización.
            </p>
          </article>
          <article className="rounded-xl border border-border bg-white p-6 shadow-card">
            <HeartHandshake className="mb-5 h-9 w-9 text-primary" />
            <h2 className="font-heading text-3xl font-semibold">¿Qué nos mueve?</h2>
            <p className="mt-4 text-sm leading-7 text-muted-foreground">
              Nos mueve el amor por los animales, la conexión con cada familia y la idea de que cada mascota merece un producto hecho con intención, cuidado y personalidad.
            </p>
          </article>
          <article className="rounded-xl border border-border bg-white p-6 shadow-card">
            <HelpCircle className="mb-5 h-9 w-9 text-primary" />
            <h2 className="font-heading text-3xl font-semibold">¿Necesitas ayuda?</h2>
            <p className="mt-4 text-sm leading-7 text-muted-foreground">
              Si tienes dudas sobre tallas, productos o cómo hacer tu pedido, escríbenos y te ayudamos paso a paso.
            </p>
            <div className="mt-4 grid gap-2 text-sm font-medium text-muted-foreground">
              <span>Correo: {CONTACT_EMAIL}</span>
              <span>Cobertura: {COVERAGE_CITY}</span>
              <span>Fabricación/entrega: {DELIVERY_TIME}</span>
            </div>
            <div className="mt-5">
              <WhatsAppButton context="about-help" />
            </div>
          </article>
        </div>
      </section>

      <section className="bg-secondary py-16">
        <div className="container-shell grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
          <SectionTitle
            align="left"
            eyebrow="Soporte"
            title="Atención cercana para elegir bien."
            text="Te acompañamos con tallas, estilos, colores y detalles antes de confirmar el pedido."
          />
          <FAQAccordion />
        </div>
      </section>

      <CTASection />
    </>
  );
}
