"use client";

import { useEffect, useState } from "react";

/**
 * Loads `key` from localStorage once on mount, then persists on every
 * change via a separate effect. Kept as two effects (not a side effect
 * inside a setState updater) because React can invoke updater functions
 * more than once per commit — see ExpenseContext for the bug that pattern
 * caused previously.
 */
export function useLocalStorageState<T>(key: string, initial: T) {
  const [value, setValue] = useState<T>(initial);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(key);
      if (raw) setValue(JSON.parse(raw) as T);
    } catch {
      // localStorage unavailable — fall back to in-memory state.
    } finally {
      setIsLoaded(true);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);

  useEffect(() => {
    if (!isLoaded) return;
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Ignore quota/availability errors; state still updates in-memory.
    }
  }, [key, value, isLoaded]);

  return [value, setValue] as const;
}
