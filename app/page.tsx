import { Heart, MessageCircle, Palette, PawPrint, Ruler, ShieldCheck, Sparkles, Wand2 } from "lucide-react";
import { AnimatedContainer } from "@/components/AnimatedContainer";
import { ButtonLink } from "@/components/ButtonLink";
import { CTASection } from "@/components/CTASection";
import { HeroSection } from "@/components/HeroSection";
import { SectionTitle } from "@/components/SectionTitle";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { homeGalleryImages } from "@/data/products";
import AppleCardsCarouselDemo from "@/components/apple-cards-carousel-demo";

const benefits = [
  { icon: Palette, label: "Diseños personalizados" },
  { icon: Ruler, label: "Medidas según tu mascota" },
  { icon: ShieldCheck, label: "Productos cómodos" },
  { icon: Sparkles, label: "Estilo único" },
  { icon: MessageCircle, label: "Atención por WhatsApp" },
  { icon: Wand2, label: "Proceso fácil de pedido" },
];

const steps = [
  "Elige el producto.",
  "Personaliza los detalles.",
  "Ingresa las medidas de tu mascota.",
  "Confirma tu pedido.",
  "Recibe atención por WhatsApp.",
];

const galleryItems = ["Chalecos", "Collares", "Pañoletas", "Ajuste cómodo", "Detalles de marca", "Estilo diario"];

export default function HomePage() {
  return (
    <>
      <HeroSection />

      <section className="py-20">
        <div className="container-shell">
          <SectionTitle
            eyebrow="Productos destacados"
            title="Accesorios protagonistas para mascotas con personalidad."
            text="Elige entre productos hechos para verse bien, sentirse cómodos y adaptarse al estilo de cada mascota."
          />
          <AppleCardsCarouselDemo />
          <p className="mt-5 text-center text-xs font-medium text-muted-foreground">
            *El precio puede variar dependiendo de la talla de tu mascota.
          </p>
        </div>
      </section>

      <section className="bg-secondary py-20">
        <div className="container-shell grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
          <AnimatedContainer>
            <SectionTitle
              align="left"
              eyebrow="Personalización"
              title="Cada mascota tiene una personalidad única."
              text="Por eso en Mashiramo diseñamos accesorios que se adaptan a su estilo, tamaño y esencia."
            />
            <ButtonLink href="/realizar-pedido">Crear pedido personalizado</ButtonLink>
          </AnimatedContainer>
          <div className="grid gap-4 sm:grid-cols-2">
            {benefits.map((benefit, index) => (
              <AnimatedContainer key={benefit.label} delay={index * 0.05}>
                <div className="flex min-h-28 items-center gap-4 rounded-xl border border-border bg-white p-5 shadow-sm transition duration-300 hover:scale-[1.02] hover:shadow-card">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <benefit.icon className="h-5 w-5" />
                  </span>
                  <p className="font-semibold">{benefit.label}</p>
                </div>
              </AnimatedContainer>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="container-shell grid gap-10 lg:grid-cols-2 lg:items-center">
          <AnimatedContainer>
            <img
              src="/images/familia-mashiramo.jpg"
              alt="Mascotas usando accesorios Mashiramo"
              className="min-h-[420px] w-full rounded-xl object-cover shadow-soft"
            />
          </AnimatedContainer>
          <AnimatedContainer delay={0.1}>
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-primary">Marca con intención</p>
            <h2 className="font-heading text-4xl font-semibold leading-tight md:text-5xl">
              Hecho para mascotas que son parte de la familia.
            </h2>
            <p className="mt-5 text-base leading-8 text-muted-foreground">
              Mashiramo nace del amor por los animales y de la idea de crear productos que conecten con quienes ven a sus mascotas como compañía, alegría y familia.
            </p>
          </AnimatedContainer>
        </div>
      </section>

      <section className="bg-secondary py-20">
        <div className="container-shell">
          <SectionTitle eyebrow="Proceso" title="¿Cómo hacer tu pedido?" />
          <div className="grid gap-4 md:grid-cols-5">
            {steps.map((step, index) => (
              <AnimatedContainer key={step} delay={index * 0.05}>
                <div className="min-h-44 rounded-xl border border-border bg-white p-5 shadow-sm">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-sm font-bold text-white">
                    {index + 1}
                  </span>
                  <p className="mt-5 text-sm font-semibold leading-6">{step}</p>
                </div>
              </AnimatedContainer>
            ))}
          </div>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <ButtonLink href="/realizar-pedido">Hacer pedido desde la web</ButtonLink>
            <WhatsAppButton context="home-process" />
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="container-shell">
          <SectionTitle eyebrow="Galería" title="Una marca visual, cercana y lista para crecer." />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {galleryItems.map((item, index) => (
              <AnimatedContainer key={item} delay={index * 0.04}>
                <div className="group relative flex aspect-[4/3] items-end overflow-hidden rounded-xl p-5 shadow-card transition duration-300 hover:scale-[1.02]">
                  <img
                    src={homeGalleryImages[index]}
                    alt={item}
                    className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-foreground/55 via-transparent to-transparent" />
                  <div className="rounded-xl bg-white/86 p-4 backdrop-blur">
                    <PawPrint className="mb-2 h-5 w-5 text-primary" />
                    <p className="font-semibold">{item}</p>
                  </div>
                </div>
              </AnimatedContainer>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
