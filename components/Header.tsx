"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { ButtonLink } from "@/components/ButtonLink";
import { cn } from "@/lib/utils";

const navItems = [
  { label: "Inicio", href: "/" },
  { label: "Productos", href: "/productos" },
  { label: "Realizar pedido", href: "/realizar-pedido" },
  { label: "Nosotros", href: "/nosotros" },
];

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-white/92 backdrop-blur">
      <div className="container-shell flex h-20 items-center justify-between gap-5">
        <Link href="/" className="focus-ring flex items-center gap-3 rounded-xl" onClick={() => setOpen(false)}>
          <img src="/images/logo-mashiramo.png" alt="Mashiramo" className="h-12 w-auto rounded-xl object-contain" />
        </Link>

        <nav className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) => (
            <Link
              href={item.href}
              key={item.href}
              className={cn(
                "focus-ring rounded-xl px-4 py-3 text-sm font-semibold transition hover:text-primary",
                pathname === item.href ? "bg-secondary text-primary" : "text-foreground",
              )}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden lg:block">
          <ButtonLink href="/pedido" className="gap-2">
            Hacer pedido
          </ButtonLink>
        </div>

        <button
          type="button"
          className="focus-ring rounded-xl border border-border p-3 lg:hidden"
          aria-label="Abrir menú"
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open ? (
        <div className="border-t border-border bg-white lg:hidden">
          <nav className="container-shell flex flex-col gap-2 py-4">
            {navItems.map((item) => (
              <Link
                href={item.href}
                key={item.href}
                className={cn(
                  "rounded-xl px-4 py-3 text-sm font-semibold",
                  pathname === item.href ? "bg-secondary text-primary" : "text-foreground",
                )}
                onClick={() => setOpen(false)}
              >
                {item.label}
              </Link>
            ))}
            <ButtonLink href="/pedido" onClick={() => setOpen(false)}>
              Hacer pedido
            </ButtonLink>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
