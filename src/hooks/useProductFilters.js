import { useCallback, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { coincide, porRelevancia } from '../services/catalogo';
import vehiculos from '../data/vehicleHierarchy.json';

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

function coincideVehiculo(producto, marca, modelo, anio) {
  if (!marca) return true;
  if (!modelo) return producto.vehiculos.includes(marca);
  return producto.compatibilidades.some((c) =>
    c.marca === marca &&
    c.modelo === modelo &&
    // Sin años registrados no se descarta: se confirma por WhatsApp
    (!anio || !c.desde || (Number(anio) >= c.desde && Number(anio) <= c.hasta)));
}

/** omitir permite contar las opciones de un filtro sin aplicarse a sí mismo. */
function pasa(p, f, omitir) {
  return (
    (omitir === 'vehiculo' || coincideVehiculo(p, f.selectedBrand, f.selectedModel, f.selectedYear)) &&
    (omitir === 'categoria' || !f.selectedCategory || p.categoria === f.selectedCategory) &&
    p.precioFinal >= f.minPrice &&
    p.precioFinal <= f.maxPrice &&
    (omitir === 'stock' || !f.inStockOnly || p.stock > 0) &&
    (!f.searchQuery || coincide(p, f.searchQuery))
  );
}

const sumar = (mapa, clave) => mapa.set(clave, (mapa.get(clave) ?? 0) + 1);

// Solo se ofrecen opciones con resultados (más la ya elegida)
const opciones = (nombres, conteo, elegida) =>
  nombres
    .filter((n) => conteo.get(n) || n === elegida)
    .map((n) => ({ value: n, label: n, count: conteo.get(n) ?? 0 }));

function contarOpciones(products, f) {
  const marcas = new Map();
  const modelos = new Map();
  const anios = new Map();
  const categorias = new Map();
  const listaAnios = vehiculos[f.selectedBrand]?.years[f.selectedModel] ?? [];
  let conStock = 0;

  for (const p of products) {
    if (pasa(p, f, 'vehiculo')) {
      p.vehiculos.forEach((marca) => sumar(marcas, marca));
      if (f.selectedBrand) {
        new Set(p.compatibilidades.filter((c) => c.marca === f.selectedBrand).map((c) => c.modelo))
          .forEach((modelo) => sumar(modelos, modelo));
      }
      listaAnios.forEach((anio) => coincideVehiculo(p, f.selectedBrand, f.selectedModel, anio) && sumar(anios, anio));
    }
    if (pasa(p, f, 'categoria')) sumar(categorias, p.categoria);
    if (p.stock > 0 && pasa(p, f, 'stock')) conStock += 1;
  }

  return {
    marcas: opciones(Object.keys(vehiculos), marcas, f.selectedBrand),
    modelos: opciones(vehiculos[f.selectedBrand]?.models ?? [], modelos, f.selectedModel),
    anios: opciones([...listaAnios].reverse(), anios, f.selectedYear),
    sinAnios: Boolean(f.selectedModel) && listaAnios.length === 0,
    categorias: opciones([...categorias.keys()].sort((a, b) => a.localeCompare(b, 'es')), categorias, f.selectedCategory),
    conStock,
  };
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
    const precio = (key, defecto) => {
      const v = Number(leer(key)) || defecto;
      return Math.min(Math.max(v, priceRange.min), priceRange.max);
    };
    const a = precio('minPrice', priceRange.min);
    const b = precio('maxPrice', priceRange.max);
    return {
      searchQuery: leer('searchQuery'),
      selectedCategory: leer('selectedCategory'),
      selectedBrand: marcaFija || leer('selectedBrand'),
      selectedModel: leer('selectedModel'),
      selectedYear: leer('selectedYear'),
      minPrice: Math.min(a, b),
      maxPrice: Math.max(a, b),
      inStockOnly: leer('inStockOnly') === '1',
      sortBy: SORTS[leer('sortBy')] ? leer('sortBy') : 'relevance',
    };
  }, [params, priceRange, marcaFija]);

  const page = Number(params.get('pagina')) || 1;

  const filteredProducts = useMemo(
    () => products.filter((p) => pasa(p, filters)).sort(SORTS[filters.sortBy]),
    [products, filters],
  );
  const facetas = useMemo(() => contarOpciones(products, filters), [products, filters]);

  // Cualquier cambio de filtro vuelve a la página 1
  const updateFilters = useCallback((cambios) => {
    setParams((previos) => {
      const next = new URLSearchParams(previos);
      Object.entries(cambios).forEach(([name, value]) => {
        const key = PARAMS[name];
        if (value === '' || value === false) next.delete(key);
        else next.set(key, value === true ? '1' : String(value));
        DEPENDIENTES[name]?.forEach((dependiente) => next.delete(dependiente));
      });
      next.delete('pagina');
      return next;
    }, { replace: true, preventScrollReset: true });
  }, [setParams]);

  const updateFilter = useCallback((name, value) => updateFilters({ [name]: value }), [updateFilters]);

  const setPage = useCallback((value) => {
    setParams((previos) => {
      const next = new URLSearchParams(previos);
      next.set('pagina', String(value));
      return next;
    });
    document.getElementById('resultados')?.scrollIntoView({ behavior: 'smooth' });
  }, [setParams]);

  const resetFilters = useCallback(() => setParams({}, { replace: true, preventScrollReset: true }), [setParams]);

  const conPrecio = filters.minPrice > priceRange.min || filters.maxPrice < priceRange.max;
  const activeFiltersCount = [
    filters.searchQuery,
    filters.selectedCategory,
    !marcaFija && filters.selectedBrand,
    filters.selectedModel,
    filters.selectedYear,
    conPrecio,
    filters.inStockOnly,
  ].filter(Boolean).length;

  return { filters, filteredProducts, facetas, priceRange, conPrecio, page, setPage, updateFilter, updateFilters, resetFilters, activeFiltersCount };
}

export default useProductFilters;
