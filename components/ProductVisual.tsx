import { Bone, Coffee, Heart, PawPrint, Scissors } from "lucide-react";
import type { ProductKey } from "@/data/products";
import { cn } from "@/lib/utils";

const iconMap = {
  collar: PawPrint,
  chaleco: Scissors,
  panoleta: Heart,
  cafe: Coffee,
} satisfies Record<ProductKey, typeof PawPrint>;

type ProductVisualProps = {
  productKey: ProductKey;
  tone: string;
  label: string;
  imageSrc?: string;
  imageSrcs?: string[];
};

export function ProductVisual({ productKey, tone, label, imageSrc, imageSrcs }: ProductVisualProps) {
  const Icon = iconMap[productKey] ?? Bone;
  const images = imageSrcs && imageSrcs.length > 0 ? imageSrcs : imageSrc ? [imageSrc] : [];

  return (
    <div className={cn("relative h-[260px] overflow-hidden rounded-b-none rounded-t-xl bg-gradient-to-br md:h-[285px]", tone)}>
      {images.length > 0 ? (
        <div className={cn("h-full w-full", images.length > 1 && "grid grid-cols-2")}>
          {images.map((src, index) => (
            <img
              key={src}
              src={src}
              alt={`${label} ${index + 1}`}
              className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
            />
          ))}
        </div>
      ) : (
        <div className="absolute inset-0" />
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-foreground/34 via-transparent to-transparent" />
      <div className="absolute left-5 top-5 rounded-full bg-white/85 px-3 py-1 text-xs font-bold text-primary shadow-sm">
        {label}
      </div>
      {images.length === 0 ? (
        <div className="absolute bottom-6 left-6 right-6 rounded-xl border border-white/70 bg-white/72 p-5 backdrop-blur">
          <Icon className="mb-4 h-10 w-10 text-primary" strokeWidth={1.8} />
          <div className="h-3 w-28 rounded-full bg-primary/20" />
          <div className="mt-3 h-2 w-40 rounded-full bg-foreground/10" />
        </div>
      ) : null}
    </div>
  );
}
