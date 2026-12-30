import {useSyncExternalStore} from "react";
import {flushSync} from "react-dom";

// Light is the site as designed: dark and light sections in turn. Dark re-colours
// the light sections (see src/styles/dark.css). The choice lives on <html> as
// data-theme, set before first paint by the script in index.html, and is kept
// in localStorage.
const KEY = "theme";
const root = document.documentElement;
const listeners = new Set();

const read = () => (root.dataset.theme === "dark" ? "dark" : "light");

function write(mode) {
  root.dataset.theme = mode;
  try {
    localStorage.setItem(KEY, mode);
  } catch {
    // private mode: the choice just lasts for this visit
  }
  flushSync(() => listeners.forEach(fn => fn()));
}

/**
 * Switch theme. Given the point that was pressed, the new theme opens out from
 * it in a circle (where the browser supports view transitions).
 */
export function toggleTheme(origin) {
  const next = read() === "dark" ? "light" : "dark";
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!origin || still || !document.startViewTransition) {
    write(next);
    return;
  }
  const {x, y} = origin;
  const reach = Math.hypot(
    Math.max(x, innerWidth - x),
    Math.max(y, innerHeight - y)
  );
  root.classList.add("theme-wipe");
  const wipe = document.startViewTransition(() => write(next));
  wipe.ready
    .then(() =>
      root.animate(
        {
          clipPath: [
            `circle(0px at ${x}px ${y}px)`,
            `circle(${reach}px at ${x}px ${y}px)`
          ]
        },
        {
          duration: 750,
          easing: "cubic-bezier(0.22, 1, 0.36, 1)",
          pseudoElement: "::view-transition-new(root)"
        }
      )
    )
    .catch(() => {});
  wipe.finished.finally(() => root.classList.remove("theme-wipe"));
}

const subscribe = fn => {
  listeners.add(fn);
  return () => listeners.delete(fn);
};

/** "light" or "dark", re-rendering when it changes. */
export const useTheme = () => useSyncExternalStore(subscribe, read);
