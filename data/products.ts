export type ProductKey = "collar" | "chaleco" | "panoleta" | "cafe";

export type Product = {
  key: ProductKey;
  name: string;
  shortName: string;
  price: string;
  description: string;
  note?: string;
  badge: string;
  imageTone: string;
  imageSrc?: string;
  imageSrcs?: string[];
};

export const products: Product[] = [
  {
    key: "collar",
    name: "Collares personalizados",
    shortName: "Collares",
    price: "Desde $20.000",
    description:
      "Collares cómodos y personalizados para que tu mascota tenga un estilo único todos los días.",
    badge: "Ajuste diario",
    imageTone: "from-[#F5F1EC] via-white to-[#D08A8E]/40",
    imageSrc: "/images/collares-mashi.png",
    imageSrcs: [
      "/images/product-gallery/collares/5.png",
      "/images/product-gallery/collares/7.png",
    ],
  },
  {
    key: "chaleco",
    name: "Chalecos para mascotas",
    shortName: "Chalecos",
    price: "Desde $35.000*",
    description:
      "Chalecos diseñados para adaptarse a la talla y comodidad de tu mascota.",
    note: "*El precio puede variar dependiendo de la talla de tu mascota.",
    badge: "Por medidas",
    imageTone: "from-[#E5DDD3] via-[#F5F1EC] to-[#9C1C2A]/25",
    imageSrc: "/images/chaleco-mashi.png",
    imageSrcs: [
      "/images/product-gallery/chalecos/3.png",
      "/images/product-gallery/chalecos/4.png",
    ],
  },
  {
    key: "panoleta",
    name: "Pañoletas personalizadas",
    shortName: "Pañoletas",
    price: "Desde $21.000",
    description:
      "Pañoletas con estilo para ocasiones especiales, paseos o uso diario.",
    badge: "Personalizable",
    imageTone: "from-white via-[#F5F1EC] to-[#B93F45]/25",
    imageSrc: "/images/panoleta-mashi.png",
    imageSrcs: [
      "/images/product-gallery/panoletas/9.png",
      "/images/product-gallery/panoletas/11.png",
    ],
  },
  {
    key: "cafe",
    name: "Café Mashiramo",
    shortName: "Café",
    price: "Consultar precio",
    description:
      "Producto especial de la marca Mashiramo para acompañar momentos cercanos y con propósito.",
    badge: "Especial",
    imageTone: "from-[#F5F1EC] via-[#E5DDD3] to-[#701420]/25",
  },
];

export const featuredProducts = products;

export type ProductGallery = {
  key: ProductKey;
  title: string;
  description: string;
  images: string[];
};

export const productGalleries: ProductGallery[] = [
  {
    key: "chaleco",
    title: "Galería de chalecos",
    description: "Ideas visuales de chalecos para mascotas, pensados para comodidad, ajuste y estilo.",
    images: [
      "/images/product-gallery/chalecos/3.png",
      "/images/product-gallery/chalecos/4.png",
      "/images/product-gallery/chalecos/1.png",
      "/images/product-gallery/chalecos/2.png",
    ],
  },
  {
    key: "collar",
    title: "Galería de collares",
    description: "Collares personalizados para uso diario, con identidad y detalles visibles.",
    images: [
      "/images/product-gallery/collares/5.png",
      "/images/product-gallery/collares/6.png",
      "/images/product-gallery/collares/7.png",
      "/images/product-gallery/collares/8.png",
    ],
  },
  {
    key: "panoleta",
    title: "Galería de pañoletas",
    description: "Pañoletas para paseos, ocasiones especiales y looks personalizados.",
    images: [
      "/images/product-gallery/panoletas/9.png",
      "/images/product-gallery/panoletas/11.png",
      "/images/product-gallery/panoletas/10.png",
      "/images/product-gallery/panoletas/12.png",
    ],
  },
  {
    key: "cafe",
    title: "Galería de Café Mashiramo",
    description: "Espacio reservado para las fotografías finales del café Mashiramo.",
    images: [],
  },
];

export const homeGalleryImages = [
  productGalleries[0].images[0],
  productGalleries[1].images[0],
  productGalleries[2].images[0],
  productGalleries[0].images[1],
  productGalleries[1].images[1],
  productGalleries[2].images[1],
];
