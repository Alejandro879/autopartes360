import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Minus, Plus, Trash2, Send } from 'lucide-react';
import PageBanner from '../components/PageBanner';
import PageMeta from '../components/PageMeta';
import ProductImage from '../components/ui/ProductImage';
import { useCart } from '../context/CartContext';
import { formatCLP, whatsappUrl, DIRECCION } from '../config';

const campo = 'w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-primary';

export default function Cart() {
  const { items, total, cargando, cambiar, quitar, vaciar } = useCart();
  const [pedido, setPedido] = useState({ nombre: '', entrega: 'retiro', comuna: '', direccion: '', comentario: '' });
  const set = (key) => (e) => setPedido((previo) => ({ ...previo, [key]: e.target.value }));

  const enviar = (e) => {
    e.preventDefault();
    const lineas = items.map(({ producto, cantidad }) =>
      `• ${cantidad} x ${producto.nombre} (SKU ${producto.sku}) - ${formatCLP(producto.precioFinal * cantidad)}`);
    const entrega = pedido.entrega === 'retiro'
      ? 'Retiro en tienda'
      : `Despacho a ${pedido.direccion.trim()}, ${pedido.comuna.trim()}`;
    const mensaje = [
      'Hola, quiero hacer este pedido:',
      '',
      ...lineas,
      '',
      `Total: ${formatCLP(total)} (IVA incluido, sin despacho)`,
      `Nombre: ${pedido.nombre.trim()}`,
      `Entrega: ${entrega}`,
      pedido.comentario.trim() && `Comentario: ${pedido.comentario.trim()}`,
    ].filter((linea) => linea || linea === '').join('\n');
    window.open(whatsappUrl(mensaje), '_blank', 'noopener,noreferrer');
  };

  return (
    <>
      <PageMeta titulo="Carrito" />
      <PageBanner titulo="Tu carrito" migas={[{ texto: 'Catálogo', to: '/catalogo' }, { texto: 'Carrito' }]} />
      <div className="max-w-6xl mx-auto px-4 py-10">
        {items.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-600 mb-4">{cargando ? 'Cargando tu carrito…' : 'Tu carrito está vacío.'}</p>
            <Link to="/catalogo" className="inline-block bg-primary text-white px-6 py-3 rounded font-semibold">Ver catálogo</Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
            <div className="lg:col-span-2">
              <ul className="divide-y divide-gray-200 border-y border-gray-200">
                {items.map(({ producto, cantidad }) => (
                  <li key={producto.sku} className="flex gap-4 py-4">
                    <Link to={`/producto/${producto.slug}`} className="w-20 h-20 shrink-0 border border-gray-100">
                      <ProductImage src={producto.imagenes[0]} alt={producto.nombre} className="w-full h-full object-contain p-1" />
                    </Link>
                    <div className="flex-1 min-w-0">
                      <Link to={`/producto/${producto.slug}`} className="font-semibold text-gray-900 hover:text-primary break-words">{producto.nombre}</Link>
                      <p className="text-xs text-gray-500">SKU: {producto.sku} · {formatCLP(producto.precioFinal)} c/u</p>
                      <div className="flex flex-wrap items-center gap-3 mt-2">
                        <div className="flex items-center border border-gray-200 rounded">
                          <button type="button" aria-label="Restar uno" onClick={() => cambiar(producto.sku, cantidad - 1)} disabled={cantidad <= 1} className="p-2 disabled:opacity-30"><Minus className="w-4 h-4" /></button>
                          <span className="w-8 text-center font-semibold">{cantidad}</span>
                          <button type="button" aria-label="Sumar uno" onClick={() => cambiar(producto.sku, cantidad + 1)} disabled={cantidad >= producto.stock} className="p-2 disabled:opacity-30"><Plus className="w-4 h-4" /></button>
                        </div>
                        <button type="button" onClick={() => quitar(producto.sku)} className="inline-flex items-center gap-1 text-sm text-gray-500 hover:text-primary"><Trash2 className="w-4 h-4" /> Quitar</button>
                        <span className="ml-auto font-bold text-primary">{formatCLP(producto.precioFinal * cantidad)}</span>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
              <button type="button" onClick={() => window.confirm('¿Vaciar el carrito?') && vaciar()} className="mt-4 text-sm text-gray-500 hover:text-primary underline">Vaciar carrito</button>
            </div>

            <form onSubmit={enviar} className="bg-gray-50 border border-gray-200 rounded-xl p-6 space-y-4">
              <h2 className="text-xl font-bold text-gray-900">Tu pedido</h2>
              <p className="flex justify-between text-lg"><span>Total</span><strong className="text-primary">{formatCLP(total)}</strong></p>
              <label className="block text-sm font-medium text-gray-700">Nombre
                <input required pattern=".*\S.*" value={pedido.nombre} onChange={set('nombre')} autoComplete="name" className={`${campo} mt-1`} />
              </label>
              <label className="block text-sm font-medium text-gray-700">Entrega
                <select value={pedido.entrega} onChange={set('entrega')} className={`${campo} mt-1 bg-white`}>
                  <option value="retiro">Retiro en tienda</option>
                  <option value="despacho">Despacho</option>
                </select>
              </label>
              {pedido.entrega === 'retiro' ? (
                <p className="text-xs text-gray-500">{DIRECCION}</p>
              ) : (
                <>
                  <label className="block text-sm font-medium text-gray-700">Comuna
                    <input required pattern=".*\S.*" value={pedido.comuna} onChange={set('comuna')} autoComplete="address-level2" className={`${campo} mt-1`} />
                  </label>
                  <label className="block text-sm font-medium text-gray-700">Dirección
                    <input required pattern=".*\S.*" value={pedido.direccion} onChange={set('direccion')} autoComplete="street-address" className={`${campo} mt-1`} />
                  </label>
                </>
              )}
              <label className="block text-sm font-medium text-gray-700">Comentario (opcional)
                <textarea rows="3" value={pedido.comentario} onChange={set('comentario')} className={`${campo} mt-1`} />
              </label>
              <button type="submit" className="w-full inline-flex items-center justify-center gap-2 bg-primary hover:bg-black text-white py-3 rounded-lg font-semibold transition-colors">
                <Send className="w-4 h-4" /> Enviar pedido por WhatsApp
              </button>
              <p className="text-xs text-gray-500">Se abrirá WhatsApp con el mensaje listo. Stock, despacho y pago se confirman por ese medio.</p>
            </form>
          </div>
        )}
      </div>
    </>
  );
}
