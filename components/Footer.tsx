import Link from "next/link";
import { Instagram, Mail, MapPin, MessageCircle, Truck } from "lucide-react";
import { CONTACT_EMAIL, COVERAGE_CITY, DELIVERY_TIME, INSTAGRAM_URL } from "@/lib/config";
import { WhatsAppButton } from "@/components/WhatsAppButton";

const footerLinks = [
  { label: "Inicio", href: "/" },
  { label: "Productos", href: "/productos" },
  { label: "Realizar pedido", href: "/realizar-pedido" },
  { label: "Nosotros", href: "/nosotros" },
];

export function Footer() {
  return (
    <footer className="border-t border-border bg-secondary">
      <div className="container-shell grid gap-10 py-12 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <div className="mb-4 flex items-center gap-3">
            <img src="/images/logo-mashiramo.png" alt="Mashiramo" className="h-14 w-auto rounded-xl object-contain" />
          </div>
          <p className="max-w-sm text-sm leading-6 text-muted-foreground">
            Accesorios personalizados para mascotas con estilo, amor y atención cercana para cada familia.
          </p>
          <div className="mt-5">
            <WhatsAppButton context="footer">Escribir por WhatsApp</WhatsAppButton>
          </div>
        </div>

        <div>
          <h3 className="mb-4 text-sm font-bold uppercase tracking-[0.18em] text-foreground">Enlaces</h3>
          <div className="grid gap-3">
            {footerLinks.map((link) => (
              <Link key={link.href} href={link.href} className="text-sm font-medium text-muted-foreground hover:text-primary">
                {link.label}
              </Link>
            ))}
            <Link href="/politica-tratamiento-datos" className="text-sm font-medium text-muted-foreground hover:text-primary">
              Política de tratamiento de datos
            </Link>
            <Link href="/terminos-condiciones" className="text-sm font-medium text-muted-foreground hover:text-primary">
              Términos y condiciones
            </Link>
          </div>
        </div>

        <div>
          <h3 className="mb-4 text-sm font-bold uppercase tracking-[0.18em] text-foreground">Contacto</h3>
          <div className="grid gap-3 text-sm text-muted-foreground">
            <a className="flex items-center gap-2 hover:text-primary" href={INSTAGRAM_URL} target="_blank" rel="noreferrer">
              <Instagram className="h-4 w-4" /> Instagram
            </a>
            <a className="flex items-center gap-2 hover:text-primary" href={`mailto:${CONTACT_EMAIL}`}>
              <Mail className="h-4 w-4" /> {CONTACT_EMAIL}
            </a>
            <span className="flex items-center gap-2">
              <MessageCircle className="h-4 w-4" /> WhatsApp configurable
            </span>
            <span className="flex items-center gap-2">
              <MapPin className="h-4 w-4" /> Cobertura: {COVERAGE_CITY}
            </span>
            <span className="flex items-center gap-2">
              <Truck className="h-4 w-4" /> Fabricación/entrega: {DELIVERY_TIME}
            </span>
          </div>
        </div>
      </div>
      <div className="border-t border-border py-5 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} Mashiramo. Todos los derechos reservados.
      </div>
    </footer>
  );
}
