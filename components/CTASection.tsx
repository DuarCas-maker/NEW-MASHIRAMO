import { ArrowRight } from "lucide-react";
import { ButtonLink } from "@/components/ButtonLink";
import { WhatsAppButton } from "@/components/WhatsAppButton";

type CTASectionProps = {
  title?: string;
  text?: string;
};

export function CTASection({
  title = "Diseñemos algo especial para tu mascota.",
  text = "Cuéntanos qué producto quieres y te ayudamos con tallas, estilo y detalles del pedido.",
}: CTASectionProps) {
  return (
    <section className="bg-primary py-16 text-white">
      <div className="container-shell grid gap-8 md:grid-cols-[1.3fr_auto] md:items-center">
        <div>
          <h2 className="font-heading text-3xl font-semibold md:text-5xl">{title}</h2>
          <p className="mt-4 max-w-2xl text-white/82">{text}</p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row md:flex-col">
          <ButtonLink href="/pedido" variant="white" className="gap-2">
            Hacer pedido desde la web <ArrowRight className="h-4 w-4" />
          </ButtonLink>
          <WhatsAppButton context="cta-section" />
        </div>
      </div>
    </section>
  );
}
