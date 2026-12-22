import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search } from 'lucide-react';
import ProductImage from './ui/ProductImage';
import { useCatalogo } from '../hooks/useCatalogo';
import { coincide, porRelevancia } from '../services/catalogo';
import { formatCLP } from '../config';

/** Buscador del encabezado. Cada instancia maneja su propio "click fuera". */
export default function SearchBox() {
  const [texto, setTexto] = useState('');
  const [abierto, setAbierto] = useState(false);
  const ref = useRef(null);
  const navigate = useNavigate();
  const { productos, cargando } = useCatalogo();

  const consulta = texto.trim();
  const resultados = consulta ? productos.filter((p) => coincide(p, consulta)).sort(porRelevancia) : [];

  useEffect(() => {
    const fuera = (e) => !ref.current?.contains(e.target) && setAbierto(false);
    document.addEventListener('mousedown', fuera);
    return () => document.removeEventListener('mousedown', fuera);
  }, []);

  const cerrar = () => {
    setTexto('');
    setAbierto(false);
  };

  const enviar = (e) => {
    e.preventDefault();
    if (!consulta) return;
    navigate(`/catalogo?q=${encodeURIComponent(consulta)}`);
    cerrar();
  };

  return (
    <form role="search" onSubmit={enviar} className="relative w-full" ref={ref}>
      <input
        type="search"
        placeholder="Buscar repuestos..."
        aria-label="Buscar repuestos automotrices"
        value={texto}
        onChange={(e) => { setTexto(e.target.value); setAbierto(true); }}
        onFocus={() => setAbierto(true)}
        onKeyDown={(e) => e.key === 'Escape' && setAbierto(false)}
        className="w-full px-4 py-2.5 pl-10 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
      />
      <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} aria-hidden="true" />

      {abierto && consulta && !cargando && (
        <div className="absolute left-0 right-0 top-full mt-2 bg-white border border-gray-200 rounded-lg shadow-xl max-h-96 overflow-y-auto z-50 text-left">
          {resultados.slice(0, 6).map((p) => (
            <Link key={p.sku} to={`/producto/${p.slug}`} onClick={cerrar} className="flex items-center gap-3 p-3 border-b border-gray-100 hover:bg-gray-50">
              <ProductImage src={p.imagenes[0]} alt="" className="w-12 h-12 object-contain bg-gray-50 rounded shrink-0" />
              <span className="min-w-0 flex-1">
                <span className="block text-sm font-semibold text-gray-900 truncate">{p.nombre}</span>
                <span className="block text-sm font-bold text-primary">{formatCLP(p.precioFinal)}</span>
              </span>
            </Link>
          ))}
          {resultados.length > 6 && (
            <button type="submit" className="w-full p-3 text-sm font-semibold text-primary hover:bg-gray-50">Ver los {resultados.length} resultados</button>
          )}
          {resultados.length === 0 && <p className="p-4 text-center text-gray-500">No se encontraron productos para "{consulta}"</p>}
        </div>
      )}
    </form>
  );
}
