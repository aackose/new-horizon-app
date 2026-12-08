---
name: a11y-check
description: Keep the site at WCAG 2.2 Level AA. Use for any change to components, styles, forms, motion, embeds or the 3D map, and before merging UI work.
---

# Accessibility check (WCAG 2.2 AA)

Work through this for every UI change. Do not change the look to pass a check when a
smaller fix exists (a slightly darker shade, an added label, an extra button).

**Perceivable**
- [ ] Text contrast is at least 4.5:1 (3:1 for text 24px+, or 19px+ bold). White text goes on
      `--ink` or `--go`, never on a lighter green. Field borders use `--field` (3:1).
- [ ] Status is never shown by colour alone. A green or amber dot always sits beside words.
- [ ] Images use `GalleryImage` with alt text that describes the photo; decorative ones use `alt=""`.
- [ ] Content works at 200% zoom and at 320px wide without sideways scrolling of the page.

**Operable**
- [ ] Everything works with the keyboard, in a sensible order, with the focus ring visible.
- [ ] Sticky and fixed bars never hide the focused element (`scroll-padding` in `globals.css`
      covers the header, tab bar and consent banner; keep it in step if their sizes change).
- [ ] Targets are at least 24 by 24 CSS pixels.
- [ ] Nothing needs dragging. The 3D map keeps its turn and zoom buttons, and every home
      stays reachable from the chip row and the List view.
- [ ] Anything that moves on its own for more than five seconds can be paused
      (`MotionToggle` / `useMotionPaused`) and stops under `prefers-reduced-motion`.
- [ ] Scrollable regions without focusable children have `tabIndex={0}`, a role and a label.

**Understandable**
- [ ] Inputs have visible labels and `autoComplete` where a purpose applies.
- [ ] Errors say what to fix in words, use `role="alert"`, and are tied to the field with
      `aria-invalid` and `aria-describedby`.
- [ ] Links that open a new tab say so.
- [ ] Help (phone number and the Help link) stays in the same place on every page.

**Robust**
- [ ] Toggles are real buttons with `aria-pressed`; groups have `role="group"` and a label.
- [ ] One `<h1>` per page, headings in order, landmarks labelled when there is more than one.
- [ ] Changing results are announced with `aria-live="polite"` or `role="status"`.

Third-party embeds go through `ConsentEmbed`, which also gives a plain link as an alternative.

Verify on the preview with the keyboard alone, with a screen reader on at least one page you
changed, and with an automated checker (axe or Lighthouse). Update `/accessibility` if a known
limit is added or removed.
