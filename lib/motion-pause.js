import { useSyncExternalStore } from "react";

// Site-wide "pause animations" switch (WCAG 2.2.2 Pause, Stop, Hide).
// The state lives on <html data-motion="paused"> so CSS animations can key
// off it, and in localStorage so the choice survives a reload. JS-driven
// animations subscribe with onMotionChange / useMotionPaused.
const STORAGE_KEY = "pf-motion-paused";
const EVENT = "pf-motion-change";

export function isMotionPaused() {
  return (
    typeof document !== "undefined" &&
    document.documentElement.dataset.motion === "paused"
  );
}

export function setMotionPaused(paused) {
  const root = document.documentElement;
  if (paused) root.dataset.motion = "paused";
  else delete root.dataset.motion;
  try {
    localStorage.setItem(STORAGE_KEY, paused ? "1" : "0");
  } catch {
    // Storage blocked: the switch still works for this page view.
  }
  window.dispatchEvent(new Event(EVENT));
}

/** Applies a choice saved on an earlier visit. */
export function restoreMotionPaused() {
  try {
    if (localStorage.getItem(STORAGE_KEY) === "1") setMotionPaused(true);
  } catch {
    // Storage blocked: nothing saved to restore.
  }
}

export function onMotionChange(callback) {
  window.addEventListener(EVENT, callback);
  return () => window.removeEventListener(EVENT, callback);
}

export function useMotionPaused() {
  return useSyncExternalStore(onMotionChange, isMotionPaused, () => false);
}
