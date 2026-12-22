import { useEffect, useState } from 'react';

export function useLocalStorage<T>(key: string, initialValue: T) {
  const [value, setValue] = useState<T>(() => {
    try {
      const saved = window.localStorage.getItem(key);
      if (saved) {
        return JSON.parse(saved) as T;
      }
    } catch {
      // Ignore storage read errors
    }
    return initialValue;
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Ignore quota/storage errors
    }
  }, [key, value]);

  return [value, setValue] as const;
}
