import { Link } from 'react-router-dom';
import { MessageCircle, ShoppingCart } from 'lucide-react';
import ProductImage from '../ui/ProductImage';
import FavoriteButton from '../FavoriteButton';
import { useCart } from '../../context/CartContext';
import { formatCLP, whatsappUrl } from '../../config';

export default function ProductCard({ product, index = 0 }) {
  const { agregar } = useCart();
  const { slug, sku, nombre, precio, precioFinal, descuento, stock, imagenes } = product;
  const ruta = `/producto/${slug}`;

  return (
    <article style={{ animationDelay: `${Math.min(index, 8) * 40}ms` }}
      className="animate-rise group flex flex-col h-full rounded-xl border border-gray-200 bg-white p-2 md:p-3 transition duration-300 hover:-translate-y-1 hover:shadow-lg hover:border-red-200">
      <div className="relative">
        <Link to={ruta} className="block aspect-square overflow-hidden rounded-lg">
          <ProductImage src={imagenes[0]} alt={nombre} className="w-full h-full object-contain p-2 transition-transform duration-300 group-hover:scale-105" />
        </Link>
        {descuento > 0 && (
          <span className="absolute top-1 left-1 bg-primary text-white text-xs font-bold px-2 py-0.5 rounded-md">-{descuento}%</span>
        )}
        <FavoriteButton sku={sku} className="absolute top-1 right-1" />
      </div>
      <h3 className="mt-2 text-sm font-semibold leading-snug text-gray-900 line-clamp-2 min-h-[2.5rem]">
        <Link to={ruta} className="hover:text-primary">{nombre}</Link>
      </h3>
      <p className="text-xs text-gray-400 mt-1 truncate">SKU {sku}</p>
      <p className="mt-1 mb-3 flex flex-wrap items-baseline gap-x-2">
        <span className="text-lg font-bold text-primary">{formatCLP(precioFinal)}</span>
        {descuento > 0 && <span className="text-xs text-gray-400 line-through">{formatCLP(precio)}</span>}
      </p>
      <div className="mt-auto">
        {stock > 0 ? (
          <button type="button" onClick={() => agregar(product)} className="btn-dark w-full px-2">
            <ShoppingCart className="w-4 h-4" /> Agregar
          </button>
        ) : (
          <a href={whatsappUrl(`Hola, quiero consultar disponibilidad de: ${nombre} (SKU ${sku})`)} target="_blank" rel="noopener noreferrer" className="btn-outline w-full px-2">
            <MessageCircle className="w-4 h-4" /> Consultar
          </a>
        )}
      </div>
    </article>
  );
}
