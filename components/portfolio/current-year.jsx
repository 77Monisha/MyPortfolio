"use client";

import { useSyncExternalStore } from "react";

const subscribe = () => () => {};

// Pages are prerendered, so a year computed on the server is frozen at build
// time. The static HTML shows `fallback` (the build year); in the browser
// React swaps in the visitor's current year without a hydration mismatch.
export default function CurrentYear({ fallback }) {
  return useSyncExternalStore(
    subscribe,
    () => new Date().getFullYear(),
    () => fallback,
  );
}
