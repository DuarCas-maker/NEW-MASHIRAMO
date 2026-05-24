import { WHATSAPP_NUMBER } from "@/lib/config";
import { trackWhatsAppClick } from "@/lib/tracking";

export type WhatsAppSummary = {
  customerName?: string;
  petName?: string;
  product?: string;
  measurements?: string;
  city?: string;
  notes?: string;
};

export function buildWhatsAppMessage(summary?: WhatsAppSummary) {
  if (!summary) {
    return "Hola Mashiramo, quiero hacer un pedido para mi mascota.";
  }

  const lines = [
    "Hola Mashiramo, quiero hacer un pedido.",
    "",
    `Nombre: ${summary.customerName ?? ""}`,
    `Mascota: ${summary.petName ?? ""}`,
    `Producto: ${summary.product ?? ""}`,
    `Medidas: ${summary.measurements ?? ""}`,
    `Ciudad: ${summary.city ?? ""}`,
    `Observaciones: ${summary.notes ?? ""}`,
  ];

  return lines.join("\n");
}

export function getWhatsAppUrl(message: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function openWhatsApp(message: string, context: string) {
  trackWhatsAppClick(context);
  window.open(getWhatsAppUrl(message), "_blank", "noopener,noreferrer");
}
