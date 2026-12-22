import { useCallback, useSyncExternalStore } from 'react';

// Todas las instancias que usan la misma clave se actualizan juntas
const oyentes = new Set();
const cache = new Map();

const leerCrudo = (key) => {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
};

function leer(key, inicial) {
  const crudo = leerCrudo(key);
  const guardado = cache.get(key);
  if (guardado && guardado.crudo === crudo) return guardado.valor;

  let valor = inicial;
  if (crudo !== null) {
    try {
      valor = JSON.parse(crudo);
    } catch {
      valor = inicial;
    }
  }
  cache.set(key, { crudo, valor });
  return valor;
}

function suscribir(oyente) {
  oyentes.add(oyente);
  window.addEventListener('storage', oyente); // cambios desde otra pestaña
  return () => {
    oyentes.delete(oyente);
    window.removeEventListener('storage', oyente);
  };
}

/**
 * Estado persistido en localStorage, con la misma API que useState.
 * initialValue debe ser una constante (no crear el objeto en cada render).
 */
export function useLocalStorage(key, initialValue) {
  const valor = useSyncExternalStore(suscribir, () => leer(key, initialValue));

  const setValue = useCallback((siguiente) => {
    const nuevo = siguiente instanceof Function ? siguiente(leer(key, initialValue)) : siguiente;
    try {
      window.localStorage.setItem(key, JSON.stringify(nuevo));
    } catch (error) {
      console.error(`No se pudo guardar "${key}":`, error);
    }
    // Si no se pudo escribir (modo privado), el valor vive en memoria
    cache.set(key, { crudo: leerCrudo(key), valor: nuevo });
    oyentes.forEach((oyente) => oyente());
  }, [key, initialValue]);

  return [valor, setValue];
}

export default useLocalStorage;
