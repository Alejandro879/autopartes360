import { Link } from 'react-router-dom';
import { ShoppingCart, MessageCircle, Check } from 'lucide-react';
import { useState } from 'react';
import ProductImage from '../ui/ProductImage';
import { useCart } from '../../context/CartContext';
import { formatCLP, whatsappUrl } from '../../config';

export default function ProductCard({ product }) {
  const { agregar } = useCart();
  const [agregado, setAgregado] = useState(false);
  const { slug, sku, nombre, precio, precioFinal, descuento, stock, imagenes } = product;
  const ruta = `/producto/${slug}`;

  const handleAgregar = () => {
    agregar(product);
    setAgregado(true);
    setTimeout(() => setAgregado(false), 1500);
  };

  const boton = 'w-full inline-flex items-center justify-center gap-2 py-2.5 text-xs md:text-sm font-semibold uppercase rounded transition-colors';

  return (
    <article className="group flex flex-col text-center bg-white">
      <Link to={ruta} className="relative block aspect-square border border-gray-100 group-hover:border-primary transition-colors overflow-hidden">
        <ProductImage src={imagenes[0]} alt={nombre} className="w-full h-full object-contain p-3 transition-transform duration-300 group-hover:scale-105" />
        {descuento > 0 && (
          <span className="absolute top-2 left-2 bg-primary text-white text-xs font-bold px-2 py-1 rounded">-{descuento}%</span>
        )}
      </Link>
      <h3 className="mt-3 text-sm font-semibold text-gray-900 line-clamp-2 min-h-[2.5rem]">
        <Link to={ruta} className="hover:text-primary">{nombre}</Link>
      </h3>
      <p className="text-xs text-gray-400 mt-1 truncate">SKU: {sku}</p>
      <p className="mt-1 mb-3">
        {descuento > 0 && <span className="text-sm text-gray-400 line-through mr-2">{formatCLP(precio)}</span>}
        <span className="text-lg font-bold text-primary">{formatCLP(precioFinal)}</span>
      </p>
      <div className="mt-auto">
        {stock > 0 ? (
          <button type="button" onClick={handleAgregar} className={`${boton} bg-black text-white hover:bg-primary`}>
            {agregado ? <Check className="w-4 h-4" /> : <ShoppingCart className="w-4 h-4" />}
            {agregado ? 'Agregado' : 'Agregar'}
          </button>
        ) : (
          <a href={whatsappUrl(`Hola, quiero consultar disponibilidad de: ${nombre} (SKU ${sku})`)} target="_blank" rel="noopener noreferrer" className={`${boton} border-2 border-primary text-primary hover:bg-primary hover:text-white`}>
            <MessageCircle className="w-4 h-4" />
            Consultar
          </a>
        )}
      </div>
    </article>
  );
}
