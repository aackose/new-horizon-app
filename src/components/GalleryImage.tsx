import Image from "next/image";
import { GALLERY_ROOT } from "@/data/site";

interface Props {
  path: string;
  alt: string;
  sizes: string;
  priority?: boolean;
  className?: string;
}

/** A photo that fills its positioned parent. Paths starting with "/" are files in `public/`; others are under the gallery root. */
export function GalleryImage({ path, alt, sizes, priority = false, className }: Props) {
  return (
    <Image
      src={path.startsWith("/") ? path : `${GALLERY_ROOT}${path}`}
      alt={alt}
      fill
      sizes={sizes}
      priority={priority}
      className={className}
      style={{ objectFit: "cover" }}
    />
  );
}
