import { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { Filter, Search, X } from 'lucide-react';
import FilterSidebar from './FilterSidebar';
import SortControls from './SortControls';
import ProductGrid from './ProductGrid';
import Button from '../ui/Button';
import { useProductFilters } from '../../hooks/useProductFilters';
import { useCatalogo } from '../../hooks/useCatalogo';
import categorias from '../../data/categories.json';

const PESTANAS = categorias.filter((c) => c.name !== 'Otros').slice(0, 7);

/** Catálogo con pestañas, filtros y paginación. marcaFija se usa en /marcas/:marca. */
export default function ProductCatalog({ marcaFija = '' }) {
  const { productos, cargando, error } = useCatalogo();
  const [filtrosAbiertos, setFiltrosAbiertos] = useState(false);
  const {
    filters, filteredProducts, priceRange, page, setPage, updateFilter, resetFilters, activeFiltersCount,
  } = useProductFilters(productos, { marcaFija });

  const sidebarProps = {
    filters,
    priceRange,
    activeFiltersCount,
    marcaFija,
    onFilterChange: updateFilter,
    onResetFilters: resetFilters,
  };

  const chips = [
    ['searchQuery', filters.searchQuery && `"${filters.searchQuery}"`],
    ['selectedCategory', filters.selectedCategory],
    ['selectedBrand', !marcaFija && filters.selectedBrand],
    ['selectedModel', filters.selectedModel],
    ['selectedYear', filters.selectedYear],
  ].filter(([, texto]) => texto);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="relative max-w-2xl mx-auto mb-8">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
        <input
          type="search"
          aria-label="Buscar en el catálogo"
          placeholder="Buscar por nombre, SKU, modelo..."
          value={filters.searchQuery}
          onChange={(e) => updateFilter('searchQuery', e.target.value)}
          className="w-full pl-12 pr-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-primary"
        />
      </div>

      <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 mb-10">
        {[{ name: '', label: 'Todos' }, ...PESTANAS].map((c) => (
          <button
            key={c.name}
            type="button"
            onClick={() => updateFilter('selectedCategory', c.name)}
            aria-pressed={filters.selectedCategory === c.name}
            className={`pb-1 border-b-2 font-medium transition-colors ${filters.selectedCategory === c.name ? 'text-primary border-primary' : 'text-gray-500 border-transparent hover:text-primary'}`}
          >
            {c.label ?? c.name}
          </button>
        ))}
      </div>

      <div className="flex flex-col lg:flex-row gap-8 items-start">
        <FilterSidebar {...sidebarProps} />
        <AnimatePresence>
          {filtrosAbiertos && (
            <FilterSidebar {...sidebarProps} isMobileOpen onMobileClose={() => setFiltrosAbiertos(false)} />
          )}
        </AnimatePresence>

        <div className="flex-1 min-w-0 w-full">
          <div className="lg:hidden mb-4">
            <Button variant="outline" icon={<Filter className="w-4 h-4" />} onClick={() => setFiltrosAbiertos(true)} className="w-full">
              Filtros{activeFiltersCount > 0 && ` (${activeFiltersCount})`}
            </Button>
          </div>

          {chips.length > 0 && (
            <div className="mb-4 flex flex-wrap gap-2">
              {chips.map(([key, texto]) => (
                <button key={key} type="button" onClick={() => updateFilter(key, '')} className="inline-flex items-center gap-1 px-3 py-1 bg-red-100 text-red-800 text-sm rounded-full hover:bg-red-200">
                  {texto} <X className="w-3 h-3" aria-label="Quitar filtro" />
                </button>
              ))}
            </div>
          )}

          <div className="mb-6">
            <SortControls sortBy={filters.sortBy} onSortChange={(v) => updateFilter('sortBy', v)} totalProducts={filteredProducts.length} />
          </div>

          {error ? (
            <p className="text-center py-16 text-gray-600">No pudimos cargar los productos. Recarga la página.</p>
          ) : (
            <ProductGrid products={filteredProducts} isLoading={cargando} page={page} onPageChange={setPage} />
          )}
        </div>
      </div>
    </div>
  );
}
