import { Link } from 'react-router-dom';
import { MARCAS } from '../config';

export default function BrandStrip() {
  return (
    <section aria-label="Nuestras marcas" className="bg-gray-50 border-b border-gray-200">
      <div className="container mx-auto px-4 py-4 md:py-5">
        <p className="text-center text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">Nuestras Marcas</p>
        <div className="grid grid-cols-3 md:grid-cols-6 gap-2 md:gap-3 max-w-5xl mx-auto">
          {MARCAS.map((m, i) => (
            <Link key={m.nombre} to={`/marcas/${m.nombre.toLowerCase()}`} style={{ animationDelay: `${i * 50}ms` }}
              className="animate-rise bg-white border border-gray-200 rounded-lg py-2 md:py-3 px-2 transition hover:border-primary hover:shadow-md">
              <img src={m.logo} alt={m.nombre} className="w-full h-12 md:h-20 object-contain" />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
