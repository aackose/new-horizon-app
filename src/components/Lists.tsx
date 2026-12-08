import type { IconName as ContentIcon } from "@/data/content";
import { GalleryImage } from "./GalleryImage";
import { Icon } from "./Icon";
import type { Photo } from "@/lib/types";

export function Tiles({ items }: { items: ReadonlyArray<readonly [ContentIcon, string, string]> }) {
  return (
    <ul className="tiles">
      {items.map(([icon, title, detail]) => (
        <li key={title} className="tile">
          <Icon name={icon} />
          <span>{title}{detail && <small>{detail}</small>}</span>
        </li>
      ))}
    </ul>
  );
}

export function CheckList({ items }: { items: ReadonlyArray<readonly [ContentIcon, string, string]> }) {
  return (
    <ul className="al">
      {items.map(([icon, title, detail]) => (
        <li key={title}>
          <Icon name={icon} />
          <span>{title}{detail && <small>{detail}</small>}</span>
        </li>
      ))}
    </ul>
  );
}

export function PhotoFigure({ photo, sizes }: { photo: Photo; sizes: string }) {
  return (
    <figure className="ph">
      <div className="im"><GalleryImage path={photo.path} alt={`${photo.caption} at The New Horizon`} sizes={sizes} /></div>
      <figcaption>{photo.caption}</figcaption>
    </figure>
  );
}
