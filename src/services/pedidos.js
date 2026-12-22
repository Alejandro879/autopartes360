import { formatCLP } from '../config';

export function nuevoCodigo(fecha = new Date()) {
  const dia = [fecha.getFullYear() % 100, fecha.getMonth() + 1, fecha.getDate()]
    .map((n) => String(n).padStart(2, '0'))
    .join('');
  const azar = Math.random().toString(36).slice(2, 6).toUpperCase().padEnd(4, '0');
  return `AP-${dia}-${azar}`;
}

export function mensajePedido({ codigo, cliente, comentario, items, total }) {
  const entrega = cliente.entrega === 'retiro'
    ? 'Retiro en tienda'
    : `Despacho a ${cliente.direccion}, ${cliente.comuna}`;
  return [
    `Hola, quiero hacer este pedido (${codigo}):`,
    '',
    ...items.map((i) => `• ${i.cantidad} x ${i.nombre} (SKU ${i.sku}) - ${formatCLP(i.precio * i.cantidad)}`),
    '',
    `Total: ${formatCLP(total)} (IVA incluido, sin despacho)`,
    `Nombre: ${cliente.nombre}`,
    `Entrega: ${entrega}`,
    ...(comentario ? [`Comentario: ${comentario}`] : []),
  ].join('\n');
}
