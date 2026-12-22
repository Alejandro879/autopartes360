import { Link } from 'react-router-dom';
import { MARCAS } from '../config';

export default function BrandStrip() {
  return (
    <section aria-label="Nuestras marcas" className="bg-white border-b border-gray-100">
      <div className="container mx-auto px-4 py-3 grid grid-cols-3 sm:grid-cols-6 gap-2 max-w-4xl">
        {MARCAS.map((m, i) => (
          <Link key={m.nombre} to={`/marcas/${m.nombre.toLowerCase()}`} style={{ animationDelay: `${i * 50}ms` }}
            className="animate-rise rounded-lg border border-gray-100 px-2 py-1 transition hover:border-primary hover:shadow-md">
            <img src={m.logo} alt={m.nombre} className="w-full h-10 object-contain" />
          </Link>
        ))}
      </div>
    </section>
  );
}
