"use client";

import { useCallback, useRef, useState } from "react";
import type { Photo } from "@/lib/types";
import { GalleryImage } from "./GalleryImage";
import { Icon } from "./Icon";

interface Props {
  photos: Photo[];
  /** What the photos show, e.g. "The Elm". Used in labels and alt text. */
  subject: string;
  sizes: string;
  priority?: boolean;
}

/**
 * Swipeable photos with previous and next buttons, dot navigation and a caption for the current photo.
 * Follows the WAI-ARIA carousel pattern; it never moves on its own.
 */
export function PhotoCarousel({ photos, subject, sizes, priority = false }: Props) {
  const track = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const last = photos.length - 1;

  const go = useCallback(
    (next: number) => {
      const el = track.current;
      if (!el) return;
      const target = Math.max(0, Math.min(last, next));
      const smooth = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const left = target * el.clientWidth;
      const start = el.scrollLeft;
      el.scrollTo({ left, behavior: smooth ? "smooth" : "auto" });
      setIndex(target);
      // Some browsers pause smooth scrolling (background tabs, battery saver). Make sure the photo still changes.
      if (smooth) {
        window.setTimeout(() => {
          if (el.scrollLeft === start && left !== start) el.scrollTo({ left, behavior: "auto" });
        }, 350);
      }
    },
    [last],
  );

  const onScroll = () => {
    const el = track.current;
    if (el && el.clientWidth) setIndex(Math.round(el.scrollLeft / el.clientWidth));
  };

  return (
    <div className="carousel" role="group" aria-roledescription="carousel" aria-label={`${subject} photos`}>
      <div className="track" ref={track} onScroll={onScroll} tabIndex={0}>
        {photos.map((photo, i) => (
          <div key={photo.path} className="slide" role="group" aria-roledescription="slide" aria-label={`${i + 1} of ${photos.length}: ${photo.caption}`}>
            <GalleryImage path={photo.path} alt={`${photo.caption}, ${subject}`} sizes={sizes} priority={priority && i === 0} />
          </div>
        ))}
      </div>
      <p className="note" aria-live="polite">{photos[index]?.caption}</p>
      {photos.length > 1 && (
        <>
          <button type="button" className="nav prev" aria-label="Previous photo" disabled={index === 0} onClick={() => go(index - 1)}><Icon name="prev" size={18} /></button>
          <button type="button" className="nav next" aria-label="Next photo" disabled={index === last} onClick={() => go(index + 1)}><Icon name="chev" size={18} /></button>
          <div className="dots" role="group" aria-label="Choose a photo">
            {photos.map((photo, i) => (
              <button key={photo.path} type="button" aria-label={`Photo ${i + 1}: ${photo.caption}`} aria-current={i === index ? "true" : undefined} onClick={() => go(i)}><span /></button>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
