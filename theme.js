import { useSyncExternalStore } from "react";

const KEY = "finjali:theme";

let theme = "light";
const listeners = new Set();

const stored = () => {
  try {
    return window.localStorage.getItem(KEY) === "dark" ? "dark" : "light";
  } catch {
    return "light";
  }
};

function apply() {
  document.documentElement.classList.toggle("dark", theme === "dark");
}

export function initTheme() {
  theme = stored();
  apply();
}

export function setTheme(next) {
  theme = next === "dark" ? "dark" : "light";
  try {
    window.localStorage.setItem(KEY, theme);
  } catch {
    /* ignore */
  }
  apply();
  listeners.forEach((fn) => fn());
}

const subscribe = (fn) => {
  listeners.add(fn);
  return () => listeners.delete(fn);
};

export function useTheme() {
  const current = useSyncExternalStore(subscribe, () => theme, () => "light");
  return { theme: current, setTheme, toggle: () => setTheme(current === "dark" ? "light" : "dark") };
}