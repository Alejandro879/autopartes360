import { Link } from 'react-router-dom';
import { Minus, Plus, Trash2 } from 'lucide-react';
import ProductImage from '../ui/ProductImage';
import { useCart } from '../../context/CartContext';
import { formatCLP } from '../../config';

export default function CartLines({ onNavigate }) {
  const { items, cambiar, quitar } = useCart();

  return (
    <ul className="divide-y divide-gray-100">
      {items.map(({ producto, cantidad }) => (
        <li key={producto.sku} className="flex gap-3 py-4 animate-rise">
          <Link to={`/producto/${producto.slug}`} onClick={onNavigate} className="w-20 h-20 shrink-0 rounded-lg border border-gray-100">
            <ProductImage src={producto.imagenes[0]} alt={producto.nombre} className="w-full h-full object-contain p-1" />
          </Link>
          <div className="flex-1 min-w-0">
            <Link to={`/producto/${producto.slug}`} onClick={onNavigate} className="text-sm font-semibold text-gray-900 hover:text-primary line-clamp-2">{producto.nombre}</Link>
            <p className="text-xs text-gray-500 mt-0.5">{formatCLP(producto.precioFinal)} c/u · SKU {producto.sku}</p>
            <div className="flex items-center gap-3 mt-2">
              <div className="flex items-center rounded-lg border border-gray-200">
                <button type="button" aria-label="Restar uno" onClick={() => cambiar(producto.sku, cantidad - 1)} disabled={cantidad <= 1} className="p-1.5 disabled:opacity-30"><Minus className="w-4 h-4" /></button>
                <span className="w-8 text-center text-sm font-semibold">{cantidad}</span>
                <button type="button" aria-label="Sumar uno" onClick={() => cambiar(producto.sku, cantidad + 1)} disabled={cantidad >= producto.stock} className="p-1.5 disabled:opacity-30"><Plus className="w-4 h-4" /></button>
              </div>
              <button type="button" aria-label={`Quitar ${producto.nombre}`} onClick={() => quitar(producto.sku)} className="p-1.5 text-gray-400 hover:text-primary"><Trash2 className="w-4 h-4" /></button>
              <span className="ml-auto text-sm font-bold text-primary">{formatCLP(producto.precioFinal * cantidad)}</span>
            </div>
          </div>
        </li>
      ))}
    </ul>
  );
}
