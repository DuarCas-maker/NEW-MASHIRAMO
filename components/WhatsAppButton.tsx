"use client";

import type { ButtonHTMLAttributes, ReactNode } from "react";
import { MessageCircle } from "lucide-react";
import { buildWhatsAppMessage, openWhatsApp, type WhatsAppSummary } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";

type WhatsAppButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  children?: ReactNode;
  context: string;
  summary?: WhatsAppSummary;
  variant?: "green" | "outline";
};

export function WhatsAppButton({
  children = "Continuar por WhatsApp",
  context,
  summary,
  variant = "green",
  className,
  ...props
}: WhatsAppButtonProps) {
  return (
    <button
      type="button"
      className={cn(
        "focus-ring inline-flex min-h-12 items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold transition duration-300 hover:scale-105",
        variant === "green" && "bg-[#1FAF62] text-white hover:bg-[#17894E]",
        variant === "outline" && "border border-primary bg-white text-primary hover:bg-primary hover:text-white",
        className,
      )}
      onClick={() => openWhatsApp(buildWhatsAppMessage(summary), context)}
      {...props}
    >
      <MessageCircle className="h-4 w-4" />
      {children}
    </button>
  );
}
