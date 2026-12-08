"use client";

import { useEffect, useState } from "react";

/** A greeting that matches the visitor's local time of day. */
export function Greeting() {
  const [part, setPart] = useState("Hello");
  useEffect(() => {
    const hour = new Date().getHours();
    setPart(hour < 5 ? "Hello, night owl" : hour < 12 ? "Good morning" : hour < 18 ? "Good afternoon" : "Good evening");
  }, []);
  return <>{part}. Welcome home.</>;
}
