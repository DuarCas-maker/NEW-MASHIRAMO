import { ClipboardList, Coffee, MapPin, MessageCircle, Truck } from "lucide-react";
import { ButtonLink } from "@/components/ButtonLink";
import { FAQAccordion } from "@/components/FAQAccordion";
import { SectionTitle } from "@/components/SectionTitle";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { COVERAGE_CITY, DELIVERY_TIME } from "@/lib/config";

const orderGallery = [
  { title: "Collares", image: "/images/product-gallery/collares/5.png" },
  { title: "Chalecos", image: "/images/product-gallery/chalecos/3.png" },
  { title: "Pañoletas", image: "/images/product-gallery/panoletas/9.png" },
];

export const metadata = {
  title: "Realizar pedido | Mashiramo",
  description: "Formulario de pedido Mashiramo con guía de medidas y opción de WhatsApp.",
};

export default function OrderPage() {
  return (
    <>
      <section className="bg-secondary py-16 md:py-20">
        <div className="container-shell grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div>
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-primary">Pedido personalizado</p>
            <h1 className="font-heading text-5xl font-semibold leading-tight md:text-6xl">Realiza el pedido para tu mascota</h1>
            <p className="mt-5 max-w-2xl text-base leading-8 text-muted-foreground">
              Cuéntanos qué producto quieres, comparte las medidas de tu mascota y te ayudamos a crear un accesorio especial.
            </p>
            <div className="mt-6 grid gap-3 text-sm font-semibold text-muted-foreground sm:grid-cols-2">
              <span className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-primary" /> Cobertura: {COVERAGE_CITY}
              </span>
              <span className="flex items-center gap-2">
                <Truck className="h-4 w-4 text-primary" /> Tiempo estimado: {DELIVERY_TIME}
              </span>
            </div>
          </div>
          <div className="placeholder-photo min-h-80 rounded-xl shadow-soft" />
        </div>
      </section>

      <section className="py-16">
        <div className="container-shell grid gap-5 md:grid-cols-2">
          <article className="rounded-xl border border-border bg-white p-6 shadow-card">
            <ClipboardList className="mb-5 h-9 w-9 text-primary" />
            <h2 className="font-heading text-3xl font-semibold">Hacer pedido desde la web</h2>
            <p className="mt-3 text-sm leading-6 text-muted-foreground">
              Estamos preparando una experiencia de pedido guiada para que puedas dejar tus datos y medidas en la web.
            </p>
            <ButtonLink href="/pedido" className="mt-5">Hacer pedido</ButtonLink>
          </article>
          <article className="rounded-xl border border-border bg-white p-6 shadow-card">
            <MessageCircle className="mb-5 h-9 w-9 text-primary" />
            <h2 className="font-heading text-3xl font-semibold">Hacer pedido por WhatsApp</h2>
            <p className="mt-3 text-sm leading-6 text-muted-foreground">
              Habla directamente con el equipo de Mashiramo para recibir asesoría personalizada.
            </p>
            <div className="mt-5">
              <WhatsAppButton context="order-options">Escribir por WhatsApp</WhatsAppButton>
            </div>
          </article>
        </div>
      </section>

      <section className="py-16">
        <div className="container-shell grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
          <SectionTitle
            align="left"
            eyebrow="Ayuda"
            title="Preguntas frecuentes"
            text="Resuelve las dudas principales antes de enviar tu pedido."
          />
          <FAQAccordion />
        </div>
      </section>

      <section className="bg-secondary py-16">
        <div className="container-shell">
          <SectionTitle
            eyebrow="Galería"
            title="Elige el estilo para tu mascota"
            text="Una vista rápida de los productos principales mientras definimos la experiencia final de pedido."
          />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {orderGallery.map((item) => (
              <article key={item.title} className="group overflow-hidden rounded-xl border border-border bg-white shadow-card transition duration-300 hover:-translate-y-1 hover:shadow-soft">
                <img src={item.image} alt={item.title} className="aspect-[4/3] w-full object-cover transition duration-500 group-hover:scale-105" />
                <div className="p-4">
                  <h3 className="font-heading text-2xl font-semibold">{item.title}</h3>
                </div>
              </article>
            ))}
            <article className="overflow-hidden rounded-xl border border-border bg-white shadow-card">
              <div className="placeholder-photo flex aspect-[4/3] items-center justify-center">
                <div className="text-center text-primary">
                  <Coffee className="mx-auto mb-3 h-10 w-10" />
                  <p className="text-sm font-bold">Café Mashiramo</p>
                </div>
              </div>
              <div className="p-4">
                <h3 className="font-heading text-2xl font-semibold">Café</h3>
              </div>
            </article>
          </div>
        </div>
      </section>
    </>
  );
}
