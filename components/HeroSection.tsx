import { ArrowRight, Play, Sparkles } from "lucide-react";
import { ButtonLink } from "@/components/ButtonLink";
import { AnimatedContainer } from "@/components/AnimatedContainer";

export function HeroSection() {
  return (
    <section className="relative min-h-[calc(100vh-80px)] overflow-hidden bg-primary-dark text-white">
      <video
        className="absolute inset-0 h-full w-full scale-105 object-cover motion-reduce:hidden"
        src="/videos/hero-video.mp4"
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        aria-hidden="true"
      />
      <div className="mesh-photo absolute inset-0 motion-safe:hidden" aria-hidden="true" />
      <div className="absolute inset-0 bg-primary-dark/78 mix-blend-multiply" aria-hidden="true" />
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(112,20,32,0.88),rgba(156,28,42,0.72),rgba(112,20,32,0.88))]" aria-hidden="true" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.1),transparent_32%),linear-gradient(180deg,rgba(0,0,0,0.16),rgba(112,20,32,0.42))]" aria-hidden="true" />

      <div className="container-shell relative z-10 flex min-h-[calc(100vh-80px)] items-center justify-center py-16">
        <AnimatedContainer className="mx-auto max-w-4xl text-center">
          <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/12 px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] text-white shadow-sm backdrop-blur">
            <Sparkles className="h-4 w-4" /> Pet friendly y personalizado
          </span>
          <h1 className="font-heading text-5xl font-semibold leading-[1.02] text-white drop-shadow-[0_4px_18px_rgba(0,0,0,0.38)] md:text-7xl">
            Accesorios personalizados para mascotas con estilo, amor y personalidad.
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-base font-medium leading-8 text-white/92 drop-shadow-[0_2px_12px_rgba(0,0,0,0.32)] md:text-lg">
            En Mashiramo creamos productos únicos para que tu mascota luzca especial, cómoda y llena de identidad.
          </p>
          <div className="mt-9 flex flex-col justify-center gap-4 sm:flex-row">
            <ButtonLink href="/pedido" className="gap-2 shadow-soft">
              Hacer pedido <ArrowRight className="h-4 w-4" />
            </ButtonLink>
            <ButtonLink href="/productos" variant="white" className="gap-2 border border-white/70 bg-white/10 text-white backdrop-blur hover:bg-white hover:text-primary">
              <Play className="h-4 w-4" /> Ver productos
            </ButtonLink>
          </div>
        </AnimatedContainer>
      </div>
    </section>
  );
}
