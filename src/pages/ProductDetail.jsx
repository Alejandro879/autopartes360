import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ShoppingCart, MessageCircle, Minus, Plus, Share2, ArrowRight } from 'lucide-react';
import PageBanner from '../components/PageBanner';
import PageMeta from '../components/PageMeta';
import ProductCard from '../components/catalog/ProductCard';
import ProductImage from '../components/ui/ProductImage';
import { useCatalogo } from '../hooks/useCatalogo';
import { useCart } from '../context/CartContext';
import { getRelacionados } from '../services/catalogo';
import { formatCLP, whatsappUrl } from '../config';

function Detalle({ producto, relacionados }) {
  const { agregar, items } = useCart();
  const [imagen, setImagen] = useState(0);
  const [cantidad, setCantidad] = useState(1);
  const [pestana, setPestana] = useState('descripcion');
  const [aviso, setAviso] = useState('');

  const { sku, nombre, precio, precioFinal, descuento, stock, imagenes, categoria, marca, medida, descripcion, compatibilidades, vehiculos } = producto;
  const enCarrito = items.find((i) => i.producto.sku === sku)?.cantidad ?? 0;
  const disponible = Math.max(0, stock - enCarrito);
  const elegida = Math.min(cantidad, Math.max(1, disponible));

  const handleAgregar = () => {
    agregar(producto, elegida);
    setCantidad(1);
    setAviso('Agregado al carrito.');
  };

  const compartir = async () => {
    const url = window.location.href;
    try {
      if (navigator.share) await navigator.share({ title: nombre, url });
      else {
        await navigator.clipboard.writeText(url);
        setAviso('Enlace copiado.');
      }
    } catch {
      // El usuario cerró el menú de compartir
    }
  };

  const datos = [
    ['Categoría', categoria],
    ['Marca del repuesto', marca],
    ['Medida', medida],
    ['Vehículos', vehiculos.join(', ')],
  ].filter(([, valor]) => valor);

  const tab = (id, texto) => (
    <button type="button" role="tab" aria-selected={pestana === id} onClick={() => setPestana(id)}
      className={`px-6 py-3 text-sm font-semibold uppercase border transition-colors ${pestana === id ? 'bg-primary border-primary text-white' : 'bg-white border-gray-200 text-gray-800 hover:border-primary'}`}>
      {texto}
    </button>
  );

  return (
    <div className="max-w-6xl mx-auto px-4 py-10 md:py-16">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
        <div className="min-w-0">
          <div className="aspect-square border border-gray-200">
            <ProductImage src={imagenes[imagen]} alt={nombre} loading="eager" className="w-full h-full object-contain p-4" />
          </div>
          {imagenes.length > 1 && (
            <div className="flex flex-wrap gap-3 mt-3">
              {imagenes.map((src, i) => (
                <button key={src} type="button" onClick={() => setImagen(i)} aria-label={`Ver imagen ${i + 1}`}
                  className={`w-20 h-20 border ${i === imagen ? 'border-primary' : 'border-gray-200'}`}>
                  <ProductImage src={src} alt="" className="w-full h-full object-contain p-1" />
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="min-w-0">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-3 break-words">{nombre}</h2>
          <p className="flex flex-wrap items-baseline gap-3 pb-5 border-b border-gray-200">
            <span className="text-3xl font-bold text-primary">{formatCLP(precioFinal)}</span>
            {descuento > 0 && (
              <>
                <span className="text-gray-400 line-through">{formatCLP(precio)}</span>
                <span className="bg-primary text-white text-xs font-bold px-2 py-1 rounded">-{descuento}%</span>
              </>
            )}
            <span className="text-xs text-gray-500">IVA incluido</span>
          </p>

          <div className="py-5 space-y-1 text-gray-600">
            <p><strong className="text-gray-900">SKU:</strong> {sku}</p>
            <p className={stock > 0 ? 'text-green-700' : 'text-primary'}>
              {stock > 0 ? `Disponible: ${stock} ${stock === 1 ? 'unidad' : 'unidades'}` : 'Sin stock: consulta disponibilidad'}
            </p>
            {enCarrito > 0 && <p>Ya tienes {enCarrito} en el <Link to="/carrito" className="text-primary underline">carrito</Link>.</p>}
          </div>

          {stock > 0 && (
            <div className="flex items-center gap-4 mb-5">
              <span className="font-semibold text-gray-900">Cantidad</span>
              <div className="flex items-center border border-gray-200 rounded">
                <button type="button" aria-label="Restar uno" onClick={() => setCantidad(elegida - 1)} disabled={elegida <= 1} className="p-3 disabled:opacity-30"><Minus className="w-4 h-4" /></button>
                <span className="w-10 text-center font-semibold text-primary">{elegida}</span>
                <button type="button" aria-label="Sumar uno" onClick={() => setCantidad(elegida + 1)} disabled={elegida >= disponible} className="p-3 disabled:opacity-30"><Plus className="w-4 h-4" /></button>
              </div>
            </div>
          )}

          <div className="flex flex-wrap gap-3">
            {stock > 0 && (
              <button type="button" onClick={handleAgregar} disabled={disponible === 0}
                className="inline-flex items-center gap-2 bg-primary hover:bg-black text-white px-6 py-3 rounded font-semibold uppercase text-sm transition-colors disabled:opacity-50">
                <ShoppingCart className="w-4 h-4" /> Agregar al carrito
              </button>
            )}
            <a href={whatsappUrl(`Hola, quiero consultar por: ${nombre} (SKU ${sku})`)} target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-black hover:bg-primary text-white px-6 py-3 rounded font-semibold uppercase text-sm transition-colors">
              <MessageCircle className="w-4 h-4" /> Consultar
            </a>
            <button type="button" onClick={compartir} className="inline-flex items-center gap-2 border border-gray-300 hover:border-primary px-4 py-3 rounded text-sm font-semibold">
              <Share2 className="w-4 h-4" /> Compartir
            </button>
          </div>
          <p role="status" className="text-sm text-green-700 mt-3 min-h-[1.25rem]">{aviso}</p>
        </div>
      </div>

      <div role="tablist" className="flex justify-center gap-3 mt-12 mb-8">
        {tab('descripcion', 'Descripción')}
        {tab('compatibilidad', 'Compatibilidad')}
      </div>

      {pestana === 'descripcion' ? (
        <div className="text-gray-700 space-y-4">
          <p>{descripcion || nombre}</p>
          <ul className="space-y-2">
            {datos.map(([etiqueta, valor]) => (
              <li key={etiqueta} className="flex items-start gap-2">
                <ArrowRight className="w-4 h-4 mt-1 text-primary shrink-0" />
                <span><strong>{etiqueta}:</strong> {valor}</span>
              </li>
            ))}
          </ul>
        </div>
      ) : compatibilidades.length > 0 ? (
        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-gray-700">
          {compatibilidades.map((c, i) => (
            <li key={`${c.texto}-${i}`} className="flex items-start gap-2">
              <ArrowRight className="w-4 h-4 mt-1 text-primary shrink-0" /> {c.texto}
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-center text-gray-600">Sin detalle de compatibilidad. Confírmala por WhatsApp antes de comprar.</p>
      )}

      {relacionados.length > 0 && (
        <section className="mt-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Productos relacionados</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {relacionados.map((p) => <ProductCard key={p.sku} product={p} />)}
          </div>
        </section>
      )}
    </div>
  );
}

export default function ProductDetail() {
  const { slug } = useParams();
  const { productos, cargando, error } = useCatalogo();
  const producto = productos.find((p) => p.slug === slug);

  if (!producto) {
    return (
      <div className="py-24 px-4 text-center">
        <p className="text-gray-600 mb-4">
          {cargando ? 'Cargando producto…' : error ? 'No pudimos cargar el producto. Recarga la página.' : 'Este producto no existe o ya no está disponible.'}
        </p>
        {!cargando && <Link to="/catalogo" className="text-primary font-semibold underline">Ir al catálogo</Link>}
      </div>
    );
  }

  return (
    <>
      <PageMeta titulo={producto.nombre} descripcion={`${producto.nombre}. SKU ${producto.sku}. ${formatCLP(producto.precioFinal)}.`} />
      <PageBanner titulo="Detalle del producto" migas={[{ texto: 'Catálogo', to: '/catalogo' }, { texto: producto.sku }]} />
      <Detalle key={producto.sku} producto={producto} relacionados={getRelacionados(productos, producto)} />
    </>
  );
}
