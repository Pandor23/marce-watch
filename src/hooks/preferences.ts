import { useEffect, useState } from "react";
export function usePreference(key: string, initial: boolean) {
  const [value, setValue] = useState(() => {
    try {
      const saved = localStorage.getItem("marce-watch:" + key);
      return saved === null ? initial : saved === "true";
    } catch {
      return initial;
    }
  });
  useEffect(() => {
    try {
      localStorage.setItem("marce-watch:" + key, String(value));
    } catch {
      /* La app sigue funcionando sin almacenamiento. */
    }
  }, [key, value]);
  return [value, setValue] as const;
}
export function useReducedMotion() {
  const [reduced, setReduced] = useState(
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  useEffect(() => {
    const m = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(m.matches);
    m.addEventListener("change", update);
    return () => m.removeEventListener("change", update);
  }, []);
  return reduced;
}
