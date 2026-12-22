import { useState } from 'react';
import { Link, useLocation, useParams } from 'react-router-dom';
import { CheckCircle2, ClipboardList, RotateCcw, Send, ShoppingCart, Trash2 } from 'lucide-react';
import PageBanner from '../components/PageBanner';
import PageMeta from '../components/PageMeta';
import ProductImage from '../components/ui/ProductImage';
import { useCart } from '../context/CartContext';
import { useCatalogo } from '../hooks/useCatalogo';
import { usePedidos } from '../hooks/useStore';
import { mensajePedido } from '../services/pedidos';
import { formatCLP, whatsappUrl } from '../config';

const fecha = (iso) => new Date(iso).toLocaleString('es-CL', { dateStyle: 'medium', timeStyle: 'short' });

/** Vuelve a poner los productos en el carrito, avisando lo que cambió. */
function useRepetir() {
  const { reponer, abrir } = useCart();
  const { productos, cargando } = useCatalogo();
  const [avisos, setAvisos] = useState([]);

  const repetir = (pedido) => {
    const notas = [];
    const lineas = [];
    pedido.items.forEach((item) => {
      const actual = productos.find((p) => p.sku === item.sku);
      if (!actual || actual.stock === 0) {
        notas.push(`Sin stock, no se agregó: ${item.nombre}`);
        return;
      }
      if (actual.stock < item.cantidad) notas.push(`Solo quedan ${actual.stock}: ${item.nombre}`);
      if (actual.precioFinal !== item.precio) notas.push(`Cambió de precio a ${formatCLP(actual.precioFinal)}: ${item.nombre}`);
      lineas.push({ sku: item.sku, cantidad: Math.min(item.cantidad, actual.stock) });
    });
    setAvisos(notas);
    if (lineas.length) {
      reponer(lineas);
      abrir();
    }
  };

  return { repetir, avisos, cargando };
}

function Pedido({ pedido, abierto = false }) {
  const { eliminar } = usePedidos();
  const { repetir, avisos, cargando } = useRepetir();

  return (
    <article className="rounded-xl border border-gray-200 bg-white p-4 md:p-5 animate-rise">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <div>
          <h2 className="font-bold text-gray-900">Pedido {pedido.codigo}</h2>
          <p className="text-xs text-gray-500">{fecha(pedido.fecha)} · {pedido.cliente.entrega === 'retiro' ? 'Retiro en tienda' : `Despacho a ${pedido.cliente.comuna}`}</p>
        </div>
        <strong className="text-lg text-primary">{formatCLP(pedido.total)}</strong>
      </div>

      <details open={abierto} className="my-3 group">
        <summary className="cursor-pointer text-sm font-semibold text-gray-700 hover:text-primary">
          Ver {pedido.items.length} {pedido.items.length === 1 ? 'producto' : 'productos'}
        </summary>
        <ul className="divide-y divide-gray-100 mt-2">
          {pedido.items.map((i) => (
            <li key={i.sku} className="flex items-center gap-3 py-2">
              <ProductImage src={i.imagen} alt="" className="w-12 h-12 object-contain shrink-0" />
              <Link to={`/producto/${i.slug}`} className="flex-1 min-w-0 text-sm text-gray-800 hover:text-primary line-clamp-2">{i.cantidad} × {i.nombre}</Link>
              <span className="text-sm font-semibold">{formatCLP(i.precio * i.cantidad)}</span>
            </li>
          ))}
        </ul>
      </details>

      <div className="flex flex-wrap gap-2">
        <button type="button" onClick={() => repetir(pedido)} disabled={cargando} className="btn-primary">
          <RotateCcw className="w-4 h-4" /> Repetir pedido
        </button>
        <a href={whatsappUrl(mensajePedido(pedido))} target="_blank" rel="noopener noreferrer" className="btn-outline">
          <Send className="w-4 h-4" /> Reenviar
        </a>
        <button type="button" onClick={() => window.confirm(`¿Eliminar el pedido ${pedido.codigo} del historial?`) && eliminar(pedido.codigo)} aria-label="Eliminar del historial" className="btn-outline ml-auto px-3">
          <Trash2 className="w-4 h-4" />
        </button>
      </div>
      {avisos.length > 0 && (
        <ul role="status" className="mt-3 rounded-lg bg-amber-50 text-amber-800 text-sm p-3 space-y-1">
          {avisos.map((a) => <li key={a}>{a}</li>)}
        </ul>
      )}
    </article>
  );
}

export function Orders() {
  const { pedidos } = usePedidos();

  return (
    <>
      <PageMeta titulo="Mis pedidos" />
      <PageBanner titulo="Mis pedidos" migas={[{ texto: 'Mis pedidos' }]} />
      <div className="max-w-3xl mx-auto px-4 py-6 md:py-8 space-y-4">
        {pedidos.length === 0 ? (
          <div className="text-center py-16">
            <ClipboardList className="w-16 h-16 mx-auto mb-4 text-gray-300" />
            <p className="text-gray-600 mb-5">Todavía no has enviado pedidos desde este navegador.</p>
            <Link to="/catalogo" className="btn-primary">Ver catálogo</Link>
          </div>
        ) : (
          <>
            <p className="text-sm text-gray-500">El historial se guarda solo en este navegador.</p>
            {pedidos.map((p) => <Pedido key={p.codigo} pedido={p} />)}
          </>
        )}
      </div>
    </>
  );
}

export function OrderDetail() {
  const { codigo } = useParams();
  const { state } = useLocation();
  const { pedidos } = usePedidos();
  const { reponer } = useCart();
  const [recuperado, setRecuperado] = useState(false);
  const pedido = pedidos.find((p) => p.codigo === codigo);

  const recuperar = () => {
    reponer(pedido.items.map(({ sku, cantidad }) => ({ sku, cantidad })));
    setRecuperado(true);
  };

  return (
    <>
      <PageMeta titulo={`Pedido ${codigo}`} />
      <PageBanner titulo={state?.nuevo ? 'Pedido preparado' : 'Detalle del pedido'} migas={[{ texto: 'Mis pedidos', to: '/pedidos' }, { texto: codigo }]} />
      <div className="max-w-3xl mx-auto px-4 py-6 md:py-8 space-y-5">
        {!pedido ? (
          <p className="text-center py-12 text-gray-600">No encontramos ese pedido en este navegador.</p>
        ) : (
          <>
            {state?.nuevo && (
              <div className="rounded-xl border border-green-200 bg-green-50 p-5 text-center animate-pop">
                <CheckCircle2 className="w-14 h-14 mx-auto text-green-600 animate-bump" />
                <h2 className="text-xl font-bold text-gray-900 mt-3">¡Listo! Presiona enviar en WhatsApp</h2>
                <p className="text-gray-600 text-sm mt-1">El pedido se confirma cuando recibimos tu mensaje. Tu carrito quedó vacío.</p>
                <div className="flex flex-wrap justify-center gap-3 mt-4">
                  <a href={whatsappUrl(mensajePedido(pedido))} target="_blank" rel="noopener noreferrer" className="btn-primary">
                    <Send className="w-4 h-4" /> Abrir WhatsApp otra vez
                  </a>
                  <button type="button" onClick={recuperar} disabled={recuperado} className="btn-outline">
                    <ShoppingCart className="w-4 h-4" /> {recuperado ? 'Carrito recuperado' : 'No se envió: recuperar carrito'}
                  </button>
                </div>
                {recuperado && <Link to="/carrito" className="inline-block mt-3 text-sm font-semibold text-primary underline">Ir al carrito</Link>}
              </div>
            )}
            <Pedido pedido={pedido} abierto />
            <div className="text-center"><Link to="/catalogo" className="btn-outline">Seguir comprando</Link></div>
          </>
        )}
      </div>
    </>
  );
}
