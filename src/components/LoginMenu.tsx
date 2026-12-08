"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import { Icon } from "./Icon";

/** One login button in the header that opens a choice of resident or property management. */
export function LoginMenu() {
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const id = useId();

  useEffect(() => {
    if (!open) return;
    const onPointer = (e: PointerEvent) => {
      if (root.current && !root.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        button.current?.focus();
      }
    };
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div className="login-menu" ref={root}>
      <button ref={button} type="button" className="icon-btn" aria-label="Log in" aria-expanded={open} aria-controls={id} onClick={() => setOpen(!open)}>
        <Icon name="user" />
      </button>
      <div id={id} className="login-pop" hidden={!open}>
        <p className="login-pop-title">Log in as</p>
        <ul>
          <li>
            <Link href="/login/resident" onClick={() => setOpen(false)}>
              <Icon name="key" /><span>Resident<small>Pay rent, request maintenance</small></span>
            </Link>
          </li>
          <li>
            <Link href="/login/management" onClick={() => setOpen(false)}>
              <Icon name="building" /><span>Property management<small>Staff sign-in</small></span>
            </Link>
          </li>
        </ul>
      </div>
    </div>
  );
}
