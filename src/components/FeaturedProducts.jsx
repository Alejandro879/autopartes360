import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import ProductCard from './catalog/ProductCard';
import { useCatalogo } from '../hooks/useCatalogo';
import { porRelevancia } from '../services/catalogo';
import { MARCAS } from '../config';

const FeaturedProducts = () => {
  const [marca, setMarca] = useState('');
  const { productos } = useCatalogo();

  const destacados = useMemo(() => productos
    .filter((p) => p.imagenes.length > 0 && p.stock > 0 && (!marca || p.vehiculos.includes(marca)))
    .sort(porRelevancia)
    .slice(0, 8), [productos, marca]);

  return (
    <section className="bg-gray-50 py-12 md:py-16 px-4">
      <div className="container mx-auto">
        <div className="text-center mb-8 md:mb-12">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2 md:mb-3">Productos Destacados</h2>
          <p className="text-gray-600 mb-6 md:mb-8 text-sm md:text-base">Los mejores repuestos para tu vehículo</p>
          <div className="flex flex-wrap justify-center gap-2 md:gap-3">
            {['', ...MARCAS.map((m) => m.nombre)].map((nombre) => (
              <button key={nombre} type="button" onClick={() => setMarca(nombre)}
                className={`px-4 md:px-6 py-2 rounded-full font-medium transition-all text-sm md:text-base ${marca === nombre ? 'bg-primary text-white shadow-md' : 'bg-white text-gray-700 hover:bg-gray-100'}`}>
                {nombre || 'Todos'}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6">
          {destacados.map((product) => (
            <div key={product.sku} className="bg-white rounded-xl p-3 shadow-sm hover:shadow-xl transition-shadow flex flex-col">
              <ProductCard product={product} />
            </div>
          ))}
        </div>

        <div className="text-center mt-10">
          <Link to={marca ? `/marcas/${marca.toLowerCase()}` : '/catalogo'} className="inline-block bg-black hover:bg-primary text-white px-8 py-3 rounded-lg font-semibold transition-colors">
            Ver más productos
          </Link>
        </div>
      </div>
    </section>
  );
};

export default FeaturedProducts;
