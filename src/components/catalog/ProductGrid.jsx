import { AlertCircle } from 'lucide-react';
import ProductCard from './ProductCard';
import Button from '../ui/Button';

export default function ProductGrid({ products, isLoading, page, onPageChange, onReset, itemsPerPage = 12 }) {
  const grid = 'grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-3 md:gap-5';

  if (isLoading) {
    return (
      <div className={grid} aria-label="Cargando productos">
        {Array.from({ length: itemsPerPage }, (_, i) => (
          <div key={i} className="animate-pulse">
            <div className="aspect-square bg-gray-200 rounded" />
            <div className="h-4 bg-gray-200 rounded mt-3" />
            <div className="h-9 bg-gray-200 rounded mt-3" />
          </div>
        ))}
      </div>
    );
  }

  if (products.length === 0) {
    return (
      <div className="flex flex-col items-center py-16 px-4 text-center">
        <AlertCircle className="w-16 h-16 text-gray-400 mb-4" />
        <h3 className="text-xl font-semibold text-gray-700 mb-2">No se encontraron productos</h3>
        <p className="text-gray-500 max-w-md mb-5">Intenta con otra búsqueda o quita algún filtro.</p>
        <button type="button" onClick={onReset} className="btn-primary">Limpiar filtros</button>
      </div>
    );
  }

  const totalPages = Math.ceil(products.length / itemsPerPage);
  const current = Math.min(Math.max(1, page), totalPages);
  const start = (current - 1) * itemsPerPage;
  const pages = [...new Set([1, current - 1, current, current + 1, totalPages])]
    .filter((p) => p >= 1 && p <= totalPages);

  return (
    <div className="space-y-8">
      <p className="text-sm text-gray-600">
        Mostrando {start + 1} a {Math.min(start + itemsPerPage, products.length)} de {products.length} productos
      </p>
      <div className={grid}>
        {products.slice(start, start + itemsPerPage).map((product, i) => (
          <ProductCard key={product.sku} product={product} index={i} />
        ))}
      </div>
      {totalPages > 1 && (
        <nav aria-label="Paginación" className="flex flex-wrap items-center justify-center gap-2">
          <Button variant="outline" size="sm" onClick={() => onPageChange(current - 1)} disabled={current === 1}>Anterior</Button>
          {pages.map((p, i) => (
            <span key={p} className="flex items-center gap-2">
              {i > 0 && p - pages[i - 1] > 1 && <span className="text-gray-500">…</span>}
              <Button variant={p === current ? 'primary' : 'ghost'} size="sm" onClick={() => onPageChange(p)} className="min-w-[40px]">{p}</Button>
            </span>
          ))}
          <Button variant="outline" size="sm" onClick={() => onPageChange(current + 1)} disabled={current === totalPages}>Siguiente</Button>
        </nav>
      )}
    </div>
  );
}
