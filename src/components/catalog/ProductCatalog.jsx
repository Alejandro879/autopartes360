import { useState } from 'react';
import { RotateCcw, Search, SlidersHorizontal, X } from 'lucide-react';
import FilterPanel from './FilterPanel';
import ProductGrid from './ProductGrid';
import ProductStrip from './ProductStrip';
import Drawer from '../ui/Drawer';
import Dropdown from '../ui/Dropdown';
import { useProductFilters } from '../../hooks/useProductFilters';
import { useCatalogo } from '../../hooks/useCatalogo';
import { useVistos } from '../../hooks/useStore';
import { sortOptions } from '../../types/index';
import { formatCLP } from '../../config';
import categorias from '../../data/categories.json';

const PESTANAS = categorias.filter((c) => c.name !== 'Otros').slice(0, 9);

/** Catálogo con categorías, filtros y paginación. marcaFija se usa en /marcas/:marca. */
export default function ProductCatalog({ marcaFija = '' }) {
  const { productos, cargando, error } = useCatalogo();
  const { vistos } = useVistos();
  const [filtrosAbiertos, setFiltrosAbiertos] = useState(false);
  const {
    filters, filteredProducts, facetas, priceRange, conPrecio, page, setPage,
    updateFilter, updateFilters, resetFilters, activeFiltersCount,
  } = useProductFilters(productos, { marcaFija });

  const panel = { filters, facetas, priceRange, marcaFija, onChange: updateFilters };
  const limpiar = () => updateFilters({ searchQuery: '', selectedCategory: '', selectedBrand: '', selectedModel: '', selectedYear: '', minPrice: '', maxPrice: '', inStockOnly: false });

  const chips = [
    [filters.searchQuery && `"${filters.searchQuery}"`, { searchQuery: '' }],
    [filters.selectedCategory, { selectedCategory: '' }],
    [!marcaFija && filters.selectedBrand, { selectedBrand: '' }],
    [filters.selectedModel, { selectedModel: '' }],
    [filters.selectedYear, { selectedYear: '' }],
    [conPrecio && `${formatCLP(filters.minPrice)} – ${formatCLP(filters.maxPrice)}`, { minPrice: '', maxPrice: '' }],
    [filters.inStockOnly && 'En stock', { inStockOnly: false }],
  ].filter(([texto]) => texto);

  const recientes = vistos.map((sku) => productos.find((p) => p.sku === sku)).filter(Boolean).slice(0, 4);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 md:py-8">
      <div className="relative mb-4">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" aria-hidden="true" />
        <input
          type="search"
          aria-label="Buscar en el catálogo"
          placeholder="Buscar por nombre, SKU, modelo..."
          value={filters.searchQuery}
          onChange={(e) => updateFilter('searchQuery', e.target.value)}
          className="field pl-12 py-3 text-base"
        />
      </div>

      <div className="scroll-x flex gap-2 overflow-x-auto pb-1 mb-6">
        {[{ name: '', label: 'Todos' }, ...PESTANAS].map((c) => (
          <button
            key={c.name}
            type="button"
            onClick={() => updateFilter('selectedCategory', c.name)}
            aria-pressed={filters.selectedCategory === c.name}
            className={`shrink-0 rounded-full border px-4 py-1.5 text-sm font-medium transition active:scale-95 ${filters.selectedCategory === c.name ? 'bg-primary border-primary text-white shadow' : 'border-gray-200 text-gray-600 hover:border-primary hover:text-primary'}`}
          >
            {c.label ?? c.name}
          </button>
        ))}
      </div>

      <div className="flex gap-8 items-start">
        <aside aria-label="Filtros" className="hidden lg:block w-64 shrink-0 rounded-xl border border-gray-200 p-4 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-bold text-gray-900">Filtros</h2>
            {activeFiltersCount > 0 && (
              <button type="button" onClick={limpiar} className="flex items-center gap-1 text-xs font-semibold text-primary hover:underline">
                <RotateCcw className="w-3 h-3" /> Limpiar
              </button>
            )}
          </div>
          <FilterPanel {...panel} />
        </aside>

        <div id="resultados" className="flex-1 min-w-0 scroll-mt-32">
          <div className="flex items-center justify-between gap-3 mb-4">
            <button type="button" onClick={() => setFiltrosAbiertos(true)} className="btn-outline lg:hidden">
              <SlidersHorizontal className="w-4 h-4" /> Filtros{activeFiltersCount > 0 && ` (${activeFiltersCount})`}
            </button>
            <p className="hidden lg:block text-sm text-gray-600" role="status">
              <strong className="text-gray-900">{filteredProducts.length}</strong> {filteredProducts.length === 1 ? 'producto' : 'productos'}
            </p>
            <div className="w-52">
              <Dropdown value={filters.sortBy} onChange={(v) => updateFilter('sortBy', v)} options={sortOptions} clearable={false} aria-label="Ordenar por" />
            </div>
          </div>

          {chips.length > 0 && (
            <div className="mb-4 flex flex-wrap gap-2">
              {chips.map(([texto, cambios]) => (
                <button key={texto} type="button" onClick={() => updateFilters(cambios)} aria-label={`Quitar filtro ${texto}`} className="animate-pop inline-flex items-center gap-1.5 px-3 py-1 bg-red-50 text-red-800 text-sm rounded-full hover:bg-red-100">
                  {texto} <X className="w-3 h-3" />
                </button>
              ))}
            </div>
          )}

          {error ? (
            <p className="text-center py-16 text-gray-600">No pudimos cargar los productos. Recarga la página.</p>
          ) : (
            <ProductGrid products={filteredProducts} isLoading={cargando} page={page} onPageChange={setPage} onReset={resetFilters} />
          )}
        </div>
      </div>

      <ProductStrip titulo="Vistos recientemente" productos={recientes} />

      <Drawer
        open={filtrosAbiertos}
        onClose={() => setFiltrosAbiertos(false)}
        titulo="Filtros"
        side="bottom"
        footer={(
          <div className="flex gap-3">
            <button type="button" onClick={limpiar} disabled={activeFiltersCount === 0} className="btn-outline">Limpiar</button>
            <button type="button" onClick={() => setFiltrosAbiertos(false)} className="btn-primary flex-1">
              Ver {filteredProducts.length} productos
            </button>
          </div>
        )}
      >
        <div className="pb-40"><FilterPanel {...panel} /></div>
      </Drawer>
    </div>
  );
}
