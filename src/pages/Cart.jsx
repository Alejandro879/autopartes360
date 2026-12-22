import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Send, ShoppingCart } from 'lucide-react';
import PageBanner from '../components/PageBanner';
import PageMeta from '../components/PageMeta';
import CartLines from '../components/cart/CartLines';
import { useCart } from '../context/CartContext';
import { useCliente, usePedidos } from '../hooks/useStore';
import { mensajePedido, nuevoCodigo } from '../services/pedidos';
import { formatCLP, whatsappUrl, DIRECCION } from '../config';

export default function Cart() {
  const { items, total, cargando, vaciar } = useCart();
  const { cliente, setCliente } = useCliente();
  const { agregar } = usePedidos();
  const navigate = useNavigate();
  const [datos, setDatos] = useState(cliente);
  const [comentario, setComentario] = useState('');
  const [recordar, setRecordar] = useState(true);
  const set = (key) => (e) => setDatos((previo) => ({ ...previo, [key]: e.target.value }));
  const haySalvados = Boolean(cliente.nombre);

  const olvidar = () => {
    const limpio = { nombre: '', entrega: 'retiro', comuna: '', direccion: '' };
    setCliente(limpio);
    setDatos(limpio);
    setRecordar(false);
  };

  const enviar = (e) => {
    e.preventDefault();
    const limpio = {
      nombre: datos.nombre.trim(),
      entrega: datos.entrega,
      comuna: datos.comuna.trim(),
      direccion: datos.direccion.trim(),
    };
    const pedido = {
      codigo: nuevoCodigo(),
      fecha: new Date().toISOString(),
      cliente: limpio,
      comentario: comentario.trim(),
      total,
      items: items.map(({ producto, cantidad }) => ({
        sku: producto.sku,
        slug: producto.slug,
        nombre: producto.nombre,
        imagen: producto.imagenes[0] ?? '',
        precio: producto.precioFinal,
        cantidad,
      })),
    };
    window.open(whatsappUrl(mensajePedido(pedido)), '_blank', 'noopener,noreferrer');
    agregar(pedido);
    if (recordar) setCliente(limpio);
    vaciar();
    navigate(`/pedido/${pedido.codigo}`, { state: { nuevo: true } });
  };

  return (
    <>
      <PageMeta titulo="Carrito" />
      <PageBanner titulo="Tu carrito" migas={[{ texto: 'Catálogo', to: '/catalogo' }, { texto: 'Carrito' }]} />
      <div className="max-w-6xl mx-auto px-4 py-6 md:py-8">
        {items.length === 0 ? (
          <div className="text-center py-16 animate-rise">
            <ShoppingCart className="w-16 h-16 mx-auto mb-4 text-gray-300" />
            <p className="text-gray-600 mb-5">{cargando ? 'Cargando tu carrito…' : 'Tu carrito está vacío.'}</p>
            <div className="flex flex-wrap justify-center gap-3">
              <Link to="/catalogo" className="btn-primary">Ver catálogo</Link>
              <Link to="/pedidos" className="btn-outline">Mis pedidos</Link>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 items-start">
            <div className="lg:col-span-3 min-w-0 rounded-xl border border-gray-200 px-4">
              <CartLines />
              <div className="flex justify-between py-3 border-t border-gray-100 text-sm">
                <Link to="/catalogo" className="text-primary font-semibold hover:underline">Seguir comprando</Link>
                <button type="button" onClick={() => window.confirm('¿Vaciar el carrito?') && vaciar()} className="text-gray-500 hover:text-primary">Vaciar carrito</button>
              </div>
            </div>

            <form onSubmit={enviar} className="lg:col-span-2 bg-gray-50 border border-gray-200 rounded-xl p-5 space-y-4">
              <h2 className="text-lg font-bold text-gray-900">Datos del pedido</h2>
              <label className="block text-sm font-medium text-gray-700">Nombre
                <input required pattern=".*\S.*" value={datos.nombre} onChange={set('nombre')} autoComplete="name" className="field mt-1" />
              </label>
              <fieldset>
                <legend className="text-sm font-medium text-gray-700 mb-1">Entrega</legend>
                <div className="grid grid-cols-2 gap-2">
                  {[['retiro', 'Retiro en tienda'], ['despacho', 'Despacho']].map(([valor, texto]) => (
                    <label key={valor} className={`cursor-pointer rounded-lg border px-3 py-2.5 text-center text-sm font-semibold transition has-[:focus-visible]:ring-2 ${datos.entrega === valor ? 'border-primary bg-red-50 text-primary' : 'border-gray-300 bg-white text-gray-600'}`}>
                      <input type="radio" name="entrega" value={valor} checked={datos.entrega === valor} onChange={set('entrega')} className="sr-only" />
                      {texto}
                    </label>
                  ))}
                </div>
              </fieldset>
              {datos.entrega === 'retiro' ? (
                <p className="text-xs text-gray-500">{DIRECCION}</p>
              ) : (
                <div className="space-y-4 animate-rise">
                  <label className="block text-sm font-medium text-gray-700">Comuna
                    <input required pattern=".*\S.*" value={datos.comuna} onChange={set('comuna')} autoComplete="address-level2" className="field mt-1" />
                  </label>
                  <label className="block text-sm font-medium text-gray-700">Dirección
                    <input required pattern=".*\S.*" value={datos.direccion} onChange={set('direccion')} autoComplete="street-address" className="field mt-1" />
                  </label>
                </div>
              )}
              <label className="block text-sm font-medium text-gray-700">Comentario (opcional)
                <textarea rows="2" value={comentario} onChange={(e) => setComentario(e.target.value)} className="field mt-1" />
              </label>
              <div className="flex items-center justify-between gap-3 text-sm">
                <label className="flex items-center gap-2 text-gray-700">
                  <input type="checkbox" checked={recordar} onChange={(e) => setRecordar(e.target.checked)} className="w-4 h-4 accent-red-600" />
                  Recordar mis datos
                </label>
                {haySalvados && <button type="button" onClick={olvidar} className="text-gray-500 underline hover:text-primary">Borrar mis datos</button>}
              </div>
              <p className="flex justify-between items-baseline border-t border-gray-200 pt-3"><span>Total</span><strong className="text-2xl text-primary">{formatCLP(total)}</strong></p>
              <button type="submit" className="btn-primary w-full py-3">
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
