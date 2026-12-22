import { useCallback } from 'react';
import { useLocalStorage } from './useLocalStorage';

const LISTA = [];
const CLIENTE = { nombre: '', entrega: 'retiro', comuna: '', direccion: '' };
const lista = (valor) => (Array.isArray(valor) ? valor : LISTA);

export function useFavoritos() {
  const [guardado, set] = useLocalStorage('autopartes360-favoritos', LISTA);
  const favoritos = lista(guardado);
  const alternar = useCallback((sku) => set((actual) => {
    const previos = lista(actual);
    return previos.includes(sku) ? previos.filter((s) => s !== sku) : [sku, ...previos];
  }), [set]);
  return { favoritos, alternar };
}

export function useVistos() {
  const [guardado, set] = useLocalStorage('autopartes360-vistos', LISTA);
  const registrar = useCallback((sku) => {
    set((actual) => [sku, ...lista(actual).filter((s) => s !== sku)].slice(0, 9));
  }, [set]);
  return { vistos: lista(guardado), registrar };
}

export function usePedidos() {
  const [guardado, set] = useLocalStorage('autopartes360-pedidos', LISTA);
  const agregar = useCallback((pedido) => set((actual) => [pedido, ...lista(actual)].slice(0, 20)), [set]);
  const eliminar = useCallback((codigo) => set((actual) => lista(actual).filter((p) => p.codigo !== codigo)), [set]);
  return { pedidos: lista(guardado), agregar, eliminar };
}

export function useCliente() {
  const [guardado, setCliente] = useLocalStorage('autopartes360-cliente', CLIENTE);
  return { cliente: { ...CLIENTE, ...guardado }, setCliente };
}
