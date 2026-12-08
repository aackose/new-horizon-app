"use client";

import { useSyncExternalStore } from "react";

const subscribe = () => () => {};

function greeting(): string {
  const hour = new Date().getHours();
  return hour < 5 ? "Hello, night owl" : hour < 12 ? "Good morning" : hour < 18 ? "Good afternoon" : "Good evening";
}

/** A greeting that matches the visitor's local time of day. The server renders a neutral one. */
export function Greeting() {
  const part = useSyncExternalStore(subscribe, greeting, () => "Hello");
  return <>{part}. Welcome home.</>;
}
