"use client";

import Link from "next/link";
import React from "react";
import { Card, Carousel } from "@/components/ui/apple-cards-carousel";
import { formatCOP } from "@/lib/utils";

export default function AppleCardsCarouselDemo() {
  const cards = productCards.map((card, index) => (
    <Card key={card.src} card={card} index={index} />
  ));

  return (
    <div className="w-full py-4">
      <Carousel items={cards} />
    </div>
  );
}

function ProductContent({
  description,
  price,
  images,
  href,
}: {
  description: string;
  price: string;
  images: string[];
  href: string;
}) {
  return (
    <div className="grid gap-6">
      <div className="rounded-3xl bg-secondary p-6 md:p-8">
        <p className="max-w-3xl text-base leading-7 text-muted-foreground md:text-xl">
          {description}
        </p>
        <p className="mt-4 text-lg font-bold text-primary">{price}</p>
        <Link
          href={href}
          className="mt-6 inline-flex min-h-12 items-center justify-center rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-white transition hover:scale-[1.02] hover:bg-primary-dark"
        >
          Hacer pedido
        </Link>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {images.map((image, index) => (
          <img
            key={image}
            src={image}
            alt={`Referencia de producto ${index + 1}`}
            className="h-auto w-full rounded-3xl border border-border object-contain shadow-card"
          />
        ))}
      </div>
    </div>
  );
}

const productCards = [
  {
    category: "Ajuste diario",
    title: "Collares personalizados",
    src: "/images/product-gallery/collares/5.png",
    content: (
      <ProductContent
        description="Collares cómodos y personalizados para que tu mascota tenga un estilo único todos los días."
        price="Desde $20.000"
        href="/pedido?producto=collar"
        images={[
          "/images/product-gallery/collares/5.png",
          "/images/product-gallery/collares/7.png",
          "/images/product-gallery/collares/6.png",
          "/images/product-gallery/collares/8.png",
        ]}
      />
    ),
  },
  {
    category: "Por medidas",
    title: "Chalecos para mascotas",
    src: "/images/product-gallery/chalecos/3.png",
    content: (
      <ProductContent
        description="Chalecos diseñados para adaptarse a la talla, comodidad y personalidad de tu mascota."
        price="Desde $35.000*"
        href="/pedido?producto=chaleco"
        images={[
          "/images/product-gallery/chalecos/3.png",
          "/images/product-gallery/chalecos/4.png",
          "/images/product-gallery/chalecos/1.png",
          "/images/product-gallery/chalecos/2.png",
        ]}
      />
    ),
  },
  {
    category: "Personalizable",
    title: "Pañoletas personalizadas",
    src: "/images/product-gallery/panoletas/9.png",
    content: (
      <ProductContent
        description="Pañoletas con estilo para ocasiones especiales, paseos o uso diario."
        price="Desde $21.000"
        href="/pedido?producto=panoleta"
        images={[
          "/images/product-gallery/panoletas/9.png",
          "/images/product-gallery/panoletas/11.png",
          "/images/product-gallery/panoletas/10.png",
          "/images/product-gallery/panoletas/12.png",
        ]}
      />
    ),
  },
  {
    category: "Especial",
    title: "Café Mashiramo",
    src: "/images/logo-mashiramo.png",
    content: (
      <ProductContent
        description="Producto especial de la marca Mashiramo. Pronto agregaremos fotografías finales del café."
        price="Consultar precio"
        href="/pedido"
        images={["/images/logo-mashiramo.png"]}
      />
    ),
  },
];
