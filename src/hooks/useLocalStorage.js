import { useCallback, useState } from 'react';

/**
 * Estado persistido en localStorage, con la misma API que useState.
 * @param {string} key
 * @param {any} initialValue
 */
export function useLocalStorage(key, initialValue) {
  const [storedValue, setStoredValue] = useState(() => {
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      console.error(`Error reading localStorage key "${key}":`, error);
      return initialValue;
    }
  });

  const setValue = useCallback((value) => {
    setStoredValue((previous) => {
      const next = value instanceof Function ? value(previous) : value;
      try {
        window.localStorage.setItem(key, JSON.stringify(next));
      } catch (error) {
        console.error(`Error setting localStorage key "${key}":`, error);
      }
      return next;
    });
  }, [key]);

  return [storedValue, setValue];
}

export default useLocalStorage;
