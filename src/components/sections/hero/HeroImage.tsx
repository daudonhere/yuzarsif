import Image from "next/image";
import type { ImageAsset } from "@/content/types";
import { cn } from "@/lib/utils";

interface HeroImageProps {
  image: ImageAsset;
  sizes: string;
  className?: string;
  eager?: boolean;
}

export function HeroImage({ image, sizes, className, eager = false }: HeroImageProps) {
  return (
    <Image
      src={image.src}
      alt={image.alt}
      width={image.width}
      height={image.height}
      sizes={sizes}
      loading={eager ? "eager" : "lazy"}
      fetchPriority={eager ? "high" : "auto"}
      className={cn("h-full w-full object-cover", className)}
    />
  );
}
