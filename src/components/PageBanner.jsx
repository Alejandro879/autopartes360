import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

/** Franja clara y baja: título y migas de pan. */
export default function PageBanner({ titulo, migas = [] }) {
  return (
    <div className="bg-gradient-to-r from-red-50 via-gray-50 to-white border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 md:py-4 flex flex-wrap items-center justify-between gap-x-6 gap-y-1">
        {titulo && (
          <h1 className="text-xl md:text-2xl font-bold text-gray-900 border-l-4 border-primary pl-3 animate-rise">{titulo}</h1>
        )}
        <nav aria-label="Ruta de navegación" className="flex flex-wrap items-center gap-1.5 text-sm text-gray-500">
          <Link to="/" className="hover:text-primary">Inicio</Link>
          {migas.map((miga) => (
            <span key={miga.texto} className="flex items-center gap-1.5">
              <ChevronRight className="w-4 h-4 text-gray-300" aria-hidden="true" />
              {miga.to ? <Link to={miga.to} className="hover:text-primary">{miga.texto}</Link> : <span className="text-gray-900 font-medium">{miga.texto}</span>}
            </span>
          ))}
        </nav>
      </div>
    </div>
  );
}
