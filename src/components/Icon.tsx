import type { SVGProps } from "react";

const PATHS = {
  home: <path d="M4 11l8-7 8 7v9h-5v-6H9v6H4v-9z" />,
  cube: <path d="M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3zM4 7.5l8 4.5 8-4.5M12 12v9" />,
  mark: <path d="M7 4h10v16l-5-4-5 4V4z" />,
  cal: <><rect x="4" y="5" width="16" height="15" rx="2" /><path d="M4 10h16M8 3v4M16 3v4" /></>,
  help: <><circle cx="12" cy="12" r="9" /><path d="M9.5 9.5a2.5 2.5 0 1 1 3.6 2.3c-.7.4-1.1 1-1.100 1.700M12 17h.01" /></>,
  user: <><circle cx="12" cy="8" r="4" /><path d="M4 20c1.500-4 5-5.500 8-5.500s6.500 1.500 8 5.500" /></>,
  key: <><circle cx="8" cy="15" r="4" /><path d="M11 12l8-8M15.5 7.5L18 10" /></>,
  building: <path d="M5 21V4h9v17M14 9h5v12M3 21h18M8 8h3M8 12h3M8 16h3" />,
  phone: <path d="M6 3h4l1.5 5L9 9.500a12 12 0 0 0 5.500 5.500L16 12.500l5 1.500v4a2 2 0 0 1-2 2A16 16 0 0 1 4 5a2 2 0 0 1 2-2z" />,
  doc: <path d="M7 3h7l4 4v14H7V3zM14 3v4h4M10 12h5M10 16h5" />,
  pin: <><path d="M12 21s7-6.200 7-11a7 7 0 0 0-14 0c0 4.800 7 11 7 11z" /><circle cx="12" cy="10" r="2.500" /></>,
  map: <path d="M9 4L3 6.500V20l6-2.500 6 2.500 6-2.500V4l-6 2.500L9 4zM9 4v13.500M15 6.500V20" />,
  bed: <path d="M3 19V6M3 13h18v6M21 13v-1a3 3 0 0 0-3-3h-6v4M7.500 10.500h.01" />,
  bath: <path d="M3 12h18v2a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5v-2zM6 12V6.500a2.500 2.500 0 0 1 5 0M7 19l-1 2M17 19l1 2" />,
  area: <><rect x="4" y="4" width="16" height="16" rx="1" /><path d="M4 9h3M4 14h3M10 20v-3M15 20v-3" /></>,
  spark: <path d="M11 3l1.900 5.100L18 10l-5.100 1.900L11 17l-1.900-5.100L4 10l5.100-1.900L11 3zM18.500 15l.8 2.200 2.200.8-2.200.8-.8 2.200-.8-2.200-2.200-.8 2.200-.8.8-2.200z" />,
  list: <path d="M9 6h11M9 12h11M9 18h11M4.500 6h.01M4.500 12h.01M4.500 18h.01" />,
  plus: <path d="M12 5v14M5 12h14" />,
  minus: <path d="M5 12h14" />,
  close: <path d="M6 6l12 12M18 6L6 18" />,
  chev: <path d="M9 5l7 7-7 7" />,
  prev: <path d="M15 5l-7 7 7 7" />,
  external: <path d="M14 5h5v5M19 5l-8 8M11 7H6.5A1.5 1.5 0 0 0 5 8.500v9A1.500 1.500 0 0 0 6.500 19h9a1.500 1.500 0 0 0 1.500-1.500V13" />,
  arrow: <path d="M5 12h14M13 6l6 6-6 6" />,
  down: <path d="M6 9l6 6 6-6" />,
  check: <path d="M5 12.500l4.500 4.500L19 7.500" />,
  car: <path d="M4 16v-4l2-5h12l2 5v4M4 16h16M4 16v2M20 16v2M7 13h.01M17 13h.01" />,
  bus: <><rect x="5" y="4" width="14" height="13" rx="2" /><path d="M5 11h14M8 17v2.500M16 17v2.500M8.500 14h.01M15.500 14h.01" /></>,
  walk: <><circle cx="13" cy="4.500" r="1.500" /><path d="M13 8l-3 2v4M13 8l1 5 3 2M13 13l-1 4-3 4M14 16l2 5" /></>,
  access: <><circle cx="11" cy="4.500" r="1.500" /><path d="M11 8v6h5l2.500 5M11 10.500h4.500M8.500 11.500a5 5 0 1 0 6.500 6.500" /></>,
  stairs: <path d="M4 20h4v-4h4v-4h4V8h4" />,
  pool: <path d="M3 16c2 0 2-1.500 4.500-1.500S10 16 12 16s2-1.500 4.500-1.500S19 16 21 16M3 20c2 0 2-1.500 4.500-1.500S10 20 12 20s2-1.500 4.500-1.500S19 20 21 20M8 12V5.500a2 2 0 0 1 4 0M14 12V5.500a2 2 0 0 1 4 0M8 9h6" />,
  play: <path d="M5 20L10 5h4l5 15M8 12h8M12 5v15" />,
  lock: <><rect x="5" y="11" width="14" height="9" rx="2" /><path d="M8 11V8a4 4 0 0 1 8 0v3" /></>,
  wash: <><rect x="5" y="3" width="14" height="18" rx="2" /><circle cx="12" cy="13" r="4" /><path d="M8 6h.01M11 6h.01" /></>,
  box: <path d="M4 8l8-4 8 4v9l-8 4-8-4V8zM4 8l8 4 8-4M12 12v9" />,
  tool: <path d="M14.500 6a4 4 0 0 0 5 5L11 19.500a2.100 2.100 0 0 1-3-3L16.500 8" />,
  paw: <><circle cx="7" cy="10" r="1.800" /><circle cx="11" cy="6.500" r="1.800" /><circle cx="16" cy="8" r="1.800" /><circle cx="18.500" cy="12.500" r="1.800" /><path d="M8 17c0-2.500 2-4.500 4.500-4.500S16 15 16 17s-1.500 3-4 3-4-1-4-3z" /></>,
  snow: <path d="M12 3v18M4.200 7.500l15.600 9M19.800 7.500l-15.600 9" />,
  fan: <><circle cx="12" cy="12" r="1.500" /><path d="M12 10.500C12 7 10 4 7.500 5.500S9 10 12 10.500zM13.300 12.800c3 1.700 6.600 1.500 6.600-1.500s-4-2.500-6.600 0M10.700 12.800c-3 1.700-4.600 5-2 6.400s3.500-2.500 2-6.400" /></>,
  rotl: <path d="M4 12a8 8 0 1 0 2.5-5.8M4 5v4.2h4.2" />,
  rotr: <path d="M20 12a8 8 0 1 1-2.5-5.8M20 5v4.2h-4.2" />,
  pause: <path d="M9 6v12M15 6v12" />,
  motion: <path d="M8 5l11 7-11 7V5z" />,
  mail: <path d="M4 6h16v12H4V6zM4 7l8 6 8-6" />,
  msg: <path d="M4 5h16v11H9l-5 4V5z" />,
  copy: <><rect x="9" y="9" width="11" height="11" rx="2" /><path d="M5 15V6a2 2 0 0 1 2-2h8" /></>,
  print: <><path d="M7 9V4h10v5M7 17H5a1 1 0 0 1-1-1v-5a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v5a1 1 0 0 1-1 1h-2" /><rect x="7" y="14" width="10" height="6" /></>,
  share: <path d="M12 15V4M8 7.5L12 4l4 3.5M6 12v7h12v-7" />,
  shield: <path d="M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.500-7-4.500-7-9V6l7-3z" />,
  search: <><circle cx="11" cy="11" r="7" /><path d="M20 20l-3.600-3.600" /></>,
  book: <path d="M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3V4zM5 17a3 3 0 0 1 3-3h11" />,
  tag: <><path d="M4 4h8l8 8-8 8-8-8V4z" /><circle cx="8.500" cy="8.500" r="1.200" /></>,
  wifi: <><path d="M3.500 10a12.500 12.500 0 0 1 17 0M7 13.500a7.500 7.500 0 0 1 10 0" /><circle cx="12" cy="17.500" r="1" /></>,
} as const;

export type IconName = keyof typeof PATHS;

interface IconProps extends Omit<SVGProps<SVGSVGElement>, "name"> {
  name: IconName;
  size?: number;
}

/** Decorative by default. Pass aria-label for a meaningful icon. */
export function Icon({ name, size = 22, ...rest }: IconProps) {
  const labelled = Boolean(rest["aria-label"]);
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.9}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden={labelled ? undefined : true}
      role={labelled ? "img" : undefined}
      focusable="false"
      {...rest}
    >
      {PATHS[name]}
    </svg>
  );
}
