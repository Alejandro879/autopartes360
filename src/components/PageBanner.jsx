import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

/** Cabecera oscura con título y migas de pan. */
export default function PageBanner({ titulo, migas = [], children }) {
  return (
    <div className="bg-gradient-to-br from-black via-neutral-900 to-[#5c0a0d] text-white text-center py-12 md:py-20 px-4">
      <h1 className="text-3xl md:text-5xl font-bold mb-4 break-words">{titulo}</h1>
      <nav aria-label="Ruta de navegación" className="flex flex-wrap items-center justify-center gap-2 text-sm">
        <Link to="/" className="text-primary hover:underline">Inicio</Link>
        {migas.map((miga) => (
          <span key={miga.texto} className="flex items-center gap-2">
            <ChevronRight className="w-4 h-4 text-gray-400" aria-hidden="true" />
            {miga.to ? <Link to={miga.to} className="text-primary hover:underline">{miga.texto}</Link> : <span>{miga.texto}</span>}
          </span>
        ))}
      </nav>
      {children}
    </div>
  );
}
