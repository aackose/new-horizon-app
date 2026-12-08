"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Icon, type IconName } from "./Icon";

const TABS: ReadonlyArray<readonly [string, IconName, string]> = [
  ["/", "home", "Home"],
  ["/availability", "list", "Homes"],
  ["/map", "cube", "Map"],
  ["/saved", "mark", "Saved"],
  ["/visit", "cal", "Visit"],
];

/** Bottom navigation for phones. Desktop uses the header links. */
export function TabBar() {
  const pathname = usePathname();
  return (
    <nav className="tabbar" aria-label="Quick navigation">
      {TABS.map(([href, icon, label]) => {
        const active = href === "/" ? pathname === "/" : pathname.startsWith(href);
        return (
          <Link key={href} href={href} className="tab" aria-current={active ? "page" : undefined}>
            <Icon name={icon} />
            {label}
          </Link>
        );
      })}
    </nav>
  );
}
