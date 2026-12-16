import { useEffect, useState } from 'react';

// Resolved values by service function, so revisiting a component renders data immediately.
const cache = new Map();

/**
 * Calls a zero-arg service function returning a Promise and returns its value (undefined while loading).
 * `fn` must be stable (module-level), e.g. `useService(getMenu)`.
 */
export default function useService(fn) {
  const [data, setData] = useState(() => cache.get(fn));

  useEffect(() => {
    let alive = true;
    fn()
      .then((value) => {
        cache.set(fn, value);
        if (alive) setData(value);
      })
      .catch(() => {
        /* keep previous data; UI renders its empty state */
      });
    return () => {
      alive = false;
    };
  }, [fn]);

  return data;
}
