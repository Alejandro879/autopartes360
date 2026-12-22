import { Link } from 'react-router-dom';
import { Heart } from 'lucide-react';
import PageBanner from '../components/PageBanner';
import PageMeta from '../components/PageMeta';
import ProductCard from '../components/catalog/ProductCard';
import { useCatalogo } from '../hooks/useCatalogo';
import { useFavoritos } from '../hooks/useStore';

export default function Favorites() {
  const { productos, cargando } = useCatalogo();
  const { favoritos } = useFavoritos();
  const lista = favoritos.map((sku) => productos.find((p) => p.sku === sku)).filter(Boolean);

  return (
    <>
      <PageMeta titulo="Favoritos" />
      <PageBanner titulo="Favoritos" migas={[{ texto: 'Favoritos' }]} />
      <div className="max-w-7xl mx-auto px-4 py-6 md:py-8">
        {lista.length === 0 ? (
          <div className="text-center py-16">
            <Heart className="w-16 h-16 mx-auto mb-4 text-gray-300" />
            <p className="text-gray-600 mb-5">{cargando ? 'Cargando…' : 'Aún no guardas productos. Toca el corazón en cualquiera de ellos.'}</p>
            <Link to="/catalogo" className="btn-primary">Ver catálogo</Link>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 md:gap-5">
            {lista.map((p, i) => <ProductCard key={p.sku} product={p} index={i} />)}
          </div>
        )}
      </div>
    </>
  );
}
