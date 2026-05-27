"use client";

import Link from "next/link";
import type { AnchorHTMLAttributes, ReactNode } from "react";
import { MagneticButton } from "@/components/ui/magnetic-button";
import { cn } from "@/lib/utils";

type ButtonLinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary" | "outline" | "white";
};

export function ButtonLink({
  href,
  children,
  variant = "primary",
  className,
  ...props
}: ButtonLinkProps) {
  const classes = cn(
    "focus-ring inline-flex min-h-12 items-center justify-center rounded-xl px-5 py-3 text-sm font-semibold transition duration-300 hover:scale-105",
    variant === "primary" && "bg-primary text-white shadow-card hover:bg-primary-dark",
    variant === "secondary" && "bg-secondary text-foreground hover:bg-border",
    variant === "outline" && "border border-primary text-primary hover:bg-primary hover:text-white",
    variant === "white" && "bg-white text-primary shadow-card hover:bg-secondary",
    className,
  );

  if (href.startsWith("http") || href.startsWith("#")) {
    return (
      <MagneticButton className="w-full sm:w-auto">
        <a href={href} className={classes} {...props}>
          {children}
        </a>
      </MagneticButton>
    );
  }

  return (
    <MagneticButton className="w-full sm:w-auto">
      <Link href={href} className={classes} {...props}>
        {children}
      </Link>
    </MagneticButton>
  );
}
