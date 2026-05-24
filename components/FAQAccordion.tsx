"use client";

import { ChevronDown } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

const faqs = [
  {
    question: "¿Cómo sé qué talla necesita mi mascota?",
    answer:
      "Ingresa las medidas en el formulario. La web sugiere una talla inicial y el equipo puede confirmarla por WhatsApp.",
  },
  {
    question: "¿Los precios pueden cambiar?",
    answer:
      "Sí, especialmente en chalecos y productos por medida. El precio final se confirma con los detalles del pedido.",
  },
  {
    question: "¿Puedo pedir asesoría antes de comprar?",
    answer:
      "Sí. El botón de WhatsApp abre una conversación directa para resolver dudas de tallas, colores o estilos.",
  },
];

export function FAQAccordion() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <div className="divide-y divide-border rounded-xl border border-border bg-white">
      {faqs.map((faq, index) => {
        const isOpen = openIndex === index;
        return (
          <div key={faq.question}>
            <button
              type="button"
              className="flex w-full items-center justify-between gap-4 p-5 text-left font-semibold"
              onClick={() => setOpenIndex(isOpen ? -1 : index)}
            >
              {faq.question}
              <ChevronDown className={cn("h-5 w-5 transition", isOpen && "rotate-180")} />
            </button>
            {isOpen ? <p className="px-5 pb-5 text-sm leading-6 text-muted-foreground">{faq.answer}</p> : null}
          </div>
        );
      })}
    </div>
  );
}
