import { useCallback, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { coincide, porRelevancia } from '../services/catalogo';

const PARAMS = {
  searchQuery: 'q',
  selectedCategory: 'categoria',
  selectedBrand: 'marca',
  selectedModel: 'modelo',
  selectedYear: 'anio',
  minPrice: 'min',
  maxPrice: 'max',
  inStockOnly: 'stock',
  sortBy: 'orden',
};

// Cambiar un filtro deja sin efecto los que dependen de él
const DEPENDIENTES = { selectedBrand: ['modelo', 'anio'], selectedModel: ['anio'] };

const SORTS = {
  relevance: porRelevancia,
  'price-asc': (a, b) => a.precioFinal - b.precioFinal,
  'price-desc': (a, b) => b.precioFinal - a.precioFinal,
  newest: (a, b) => b.fecha.localeCompare(a.fecha),
  discount: (a, b) => b.descuento - a.descuento || porRelevancia(a, b),
};

function coincideVehiculo(producto, { selectedBrand, selectedModel, selectedYear }) {
  if (!selectedBrand) return true;
  if (!selectedModel) return producto.vehiculos.includes(selectedBrand);
  const anio = Number(selectedYear);
  return producto.compatibilidades.some((c) =>
    c.marca === selectedBrand &&
    c.modelo === selectedModel &&
    // Sin años registrados no se descarta: se confirma por WhatsApp
    (!anio || !c.desde || (anio >= c.desde && anio <= c.hasta)));
}

export function useProductFilters(products, { marcaFija = '' } = {}) {
  const [params, setParams] = useSearchParams();

  const priceRange = useMemo(() => {
    if (products.length === 0) return { min: 0, max: 0 };
    const precios = products.map((p) => p.precioFinal);
    return {
      min: Math.floor(Math.min(...precios) / 1000) * 1000,
      max: Math.ceil(Math.max(...precios) / 1000) * 1000,
    };
  }, [products]);

  const filters = useMemo(() => {
    const leer = (key) => params.get(PARAMS[key]) ?? '';
    return {
      searchQuery: leer('searchQuery'),
      selectedCategory: leer('selectedCategory'),
      selectedBrand: marcaFija || leer('selectedBrand'),
      selectedModel: leer('selectedModel'),
      selectedYear: leer('selectedYear'),
      minPrice: Number(leer('minPrice')) || priceRange.min,
      maxPrice: Number(leer('maxPrice')) || priceRange.max,
      inStockOnly: leer('inStockOnly') === '1',
      sortBy: SORTS[leer('sortBy')] ? leer('sortBy') : 'relevance',
    };
  }, [params, priceRange, marcaFija]);

  const page = Number(params.get('pagina')) || 1;

  const filteredProducts = useMemo(() => products
    .filter((p) =>
      coincideVehiculo(p, filters) &&
      (!filters.selectedCategory || p.categoria === filters.selectedCategory) &&
      p.precioFinal >= filters.minPrice &&
      p.precioFinal <= filters.maxPrice &&
      (!filters.inStockOnly || p.stock > 0) &&
      (!filters.searchQuery || coincide(p, filters.searchQuery)))
    .sort(SORTS[filters.sortBy]), [products, filters]);

  // Cualquier cambio de filtro vuelve a la página 1
  const updateFilter = useCallback((name, value) => {
    setParams((previos) => {
      const next = new URLSearchParams(previos);
      const key = PARAMS[name];
      if (value === '' || value === false) next.delete(key);
      else next.set(key, value === true ? '1' : String(value));
      DEPENDIENTES[name]?.forEach((dependiente) => next.delete(dependiente));
      next.delete('pagina');
      return next;
    }, { replace: true, preventScrollReset: true });
  }, [setParams]);

  const setPage = useCallback((value) => {
    setParams((previos) => {
      const next = new URLSearchParams(previos);
      next.set('pagina', String(value));
      return next;
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [setParams]);

  const resetFilters = useCallback(() => setParams({}, { replace: true }), [setParams]);

  const activeFiltersCount = [
    filters.searchQuery,
    filters.selectedCategory,
    !marcaFija && filters.selectedBrand,
    filters.selectedModel,
    filters.selectedYear,
    filters.minPrice > priceRange.min || filters.maxPrice < priceRange.max,
    filters.inStockOnly,
  ].filter(Boolean).length;

  return { filters, filteredProducts, priceRange, page, setPage, updateFilter, resetFilters, activeFiltersCount };
}

export default useProductFilters;
