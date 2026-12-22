import { Heart } from 'lucide-react';
import { useFavoritos } from '../hooks/useStore';

export default function FavoriteButton({ sku, className = '' }) {
  const { favoritos, alternar } = useFavoritos();
  const activo = favoritos.includes(sku);

  return (
    <button
      type="button"
      onClick={() => alternar(sku)}
      aria-pressed={activo}
      aria-label={activo ? 'Quitar de favoritos' : 'Guardar en favoritos'}
      className={`rounded-full bg-white/95 border border-gray-200 p-2 shadow-sm transition hover:scale-110 ${activo ? 'text-primary' : 'text-gray-400 hover:text-primary'} ${className}`}
    >
      <Heart key={String(activo)} className={`w-4 h-4 ${activo ? 'fill-current animate-bump' : ''}`} />
    </button>
  );
}
