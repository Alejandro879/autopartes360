// Única puerta de acceso a los productos. Hoy lee el JSON generado desde el Excel;
// para conectar el backend basta con cambiar cargar() sin tocar las páginas.
import { IMAGENES_URL } from '../config';

let cache;
let resueltos;

export const productosCargados = () => resueltos;

async function cargar() {
  const { default: datos } = await import('../data/products.json');
  resueltos = datos.map((p) => ({ ...p, imagenes: p.imagenes.map((ruta) => `${IMAGENES_URL}${ruta}`) }));
  return resueltos;
}

export function getProductos() {
  cache ??= cargar().catch((error) => {
    cache = undefined; // permite reintentar
    throw error;
  });
  return cache;
}

/** Primero los que tienen foto y stock. */
export const porRelevancia = (a, b) =>
  (b.imagenes.length > 0) - (a.imagenes.length > 0) ||
  (b.stock > 0) - (a.stock > 0) ||
  b.descuento - a.descuento;

export function getRelacionados(productos, producto, cantidad = 4) {
  const puntos = (p) =>
    (p.categoria === producto.categoria ? 2 : 0) +
    (p.vehiculos.some((v) => producto.vehiculos.includes(v)) ? 1 : 0);
  return productos
    .filter((p) => p.sku !== producto.sku && puntos(p) > 1)
    .sort((a, b) => puntos(b) - puntos(a) || porRelevancia(a, b))
    .slice(0, cantidad);
}

const normalizar = (texto) => texto.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
const textos = new WeakMap();

/** Todas las palabras buscadas deben aparecer, sin importar tildes ni orden. */
export function coincide(producto, consulta) {
  let contenido = textos.get(producto);
  if (!contenido) {
    contenido = normalizar(
      [producto.nombre, producto.sku, producto.marca, producto.categoria, producto.modelo,
        ...producto.compatibilidades.map((c) => c.texto)].join(' '),
    );
    textos.set(producto, contenido);
  }
  return normalizar(consulta).split(/\s+/).filter(Boolean).every((palabra) => contenido.includes(palabra));
}
