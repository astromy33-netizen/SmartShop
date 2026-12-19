import { useEffect, useState } from "react";

// Keep server HTML and the first client render identical, then restore this browser's cart.
export function useStored<T>(key: string, initial: T, parse: (raw: unknown) => T) {
  const [value, setValue] = useState(initial);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    try {
      const raw = localStorage.getItem("okurmen_" + key);
      if (raw) setValue(parse(JSON.parse(raw)));
    } catch { /* Storage can be disabled. */ }
    setReady(true);
  }, [key, parse]);
  useEffect(() => {
    if (!ready) return;
    try { localStorage.setItem("okurmen_" + key, JSON.stringify(value)); } catch { /* In-memory only. */ }
  }, [ready, key, value]);
  return [value, setValue] as const;
}
