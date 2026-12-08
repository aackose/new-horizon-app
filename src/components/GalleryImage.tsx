import Image from "next/image";
import { GALLERY_ROOT } from "@/data/site";

interface Props {
  path: string;
  alt: string;
  sizes: string;
  priority?: boolean;
  className?: string;
}

/** A gallery photo that fills its positioned parent. */
export function GalleryImage({ path, alt, sizes, priority = false, className }: Props) {
  return (
    <Image
      src={`${GALLERY_ROOT}${path}`}
      alt={alt}
      fill
      sizes={sizes}
      priority={priority}
      className={className}
      style={{ objectFit: "cover" }}
    />
  );
}
