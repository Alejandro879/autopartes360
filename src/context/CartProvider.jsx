import { useCallback, useEffect, useMemo, useState } from 'react';
import { CartContext } from './CartContext';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { useCatalogo } from '../hooks/useCatalogo';

const VACIO = [];
const limitar = (cantidad, stock) => Math.min(Math.max(1, cantidad), stock);

export default function CartProvider({ children }) {
  // Solo se guarda SKU y cantidad: precio y stock salen siempre del catálogo actual
  const [guardado, setGuardado] = useLocalStorage('autopartes360-carrito', VACIO);
  const [abierto, setAbierto] = useState(false);
  const { productos, cargando, error } = useCatalogo();

  const items = useMemo(() => {
    const porSku = new Map(productos.map((p) => [p.sku, p]));
    return (Array.isArray(guardado) ? guardado : VACIO)
      .map((item) => ({ producto: porSku.get(item.sku), cantidad: item.cantidad }))
      .filter((item) => item.producto && item.producto.stock > 0)
      .map((item) => ({ ...item, cantidad: limitar(item.cantidad, item.producto.stock) }));
  }, [guardado, productos]);

  // Si el catálogo cambió, se descartan del guardado los productos que ya no están
  useEffect(() => {
    if (cargando || error || !Array.isArray(guardado) || guardado.length === items.length) return;
    setGuardado(items.map((i) => ({ sku: i.producto.sku, cantidad: i.cantidad })));
  }, [cargando, error, guardado, items, setGuardado]);

  const agregar = useCallback((producto, cantidad = 1) => {
    setGuardado((actual) => {
      const previo = actual.find((i) => i.sku === producto.sku);
      const total = limitar((previo?.cantidad ?? 0) + cantidad, producto.stock);
      return previo
        ? actual.map((i) => (i.sku === producto.sku ? { ...i, cantidad: total } : i))
        : [...actual, { sku: producto.sku, cantidad: total }];
    });
    setAbierto(true);
  }, [setGuardado]);

  // Repetir o recuperar un pedido: no duplica si se pulsa dos veces
  const reponer = useCallback((lineas) => {
    setGuardado((actual) => {
      const porSku = new Map(actual.map((i) => [i.sku, i.cantidad]));
      lineas.forEach((l) => porSku.set(l.sku, Math.max(porSku.get(l.sku) ?? 0, l.cantidad)));
      return [...porSku].map(([sku, cantidad]) => ({ sku, cantidad }));
    });
  }, [setGuardado]);

  const cambiar = (sku, cantidad) =>
    setGuardado((actual) => actual.map((i) => (i.sku === sku ? { ...i, cantidad } : i)));
  const quitar = (sku) => setGuardado((actual) => actual.filter((i) => i.sku !== sku));
  const vaciar = () => setGuardado(VACIO);
  const cerrar = useCallback(() => setAbierto(false), []);
  const abrir = useCallback(() => setAbierto(true), []);

  const unidades = items.reduce((suma, i) => suma + i.cantidad, 0);
  const total = items.reduce((suma, i) => suma + i.cantidad * i.producto.precioFinal, 0);

  return (
    <CartContext.Provider value={{ items, unidades, total, cargando, abierto, abrir, cerrar, agregar, reponer, cambiar, quitar, vaciar }}>
      {children}
    </CartContext.Provider>
  );
}
