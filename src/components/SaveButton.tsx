"use client";

import { SAVED_KEY, useStoredList } from "@/lib/storage";
import { Icon } from "./Icon";

export function SaveButton({ slug, name }: { slug: string; name: string }) {
  const [saved, setSaved] = useStoredList<string>(SAVED_KEY);
  const on = saved.includes(slug);
  return (
    <button
      type="button"
      className="save"
      aria-pressed={on}
      aria-label={on ? `Remove ${name} from saved plans` : `Save ${name}`}
      onClick={() => setSaved(on ? saved.filter((s) => s !== slug) : [...saved, slug])}
    >
      <Icon name="mark" />
    </button>
  );
}
