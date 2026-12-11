import { useEffect, useState } from 'react';
import { load, save } from '../utils/storage.js';

/* useState that persists to localStorage. "sanitize" can clean stored data. */
export default function useLocalStorage(key, fallback, sanitize) {
  const [value, setValue] = useState(() => {
    const stored = load(key);
    const initial = stored === null || stored === undefined ? fallback : stored;
    return sanitize ? sanitize(initial) : initial;
  });

  useEffect(() => {
    save(key, value);
  }, [key, value]);

  return [value, setValue];
}
