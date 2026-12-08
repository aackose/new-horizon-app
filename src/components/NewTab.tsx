import { Icon } from "./Icon";

/** Marks a link that opens in a new tab: an icon for sighted visitors and words for screen readers. */
export function NewTab({ size = 15 }: { size?: number }) {
  return (
    <>
      <Icon name="external" size={size} className="ext" />
      <span className="sr-only"> (opens in a new tab)</span>
    </>
  );
}
