import { useState, useEffect, useCallback, useMemo } from 'react';
import { useLocalStorage } from './useLocalStorage';
import { initialFilterState } from '../types/index';

/**
 * Hook personalizado para manejar el filtrado de productos
 * @param {Array} products - Array de productos a filtrar
 * @returns {Object} - Estado y funciones para filtrado
 */
export function useProductFilters(products = []) {
  // Estado de filtros con persistencia
  const [filters, setFilters] = useLocalStorage('autopartes360-filters', initialFilterState);
  
  // Estado local para productos filtrados
  const [filteredProducts, setFilteredProducts] = useState([]);

  /**
   * Calcula el rango de precios de los productos
   */
  const priceRange = useMemo(() => {
    if (!products || products.length === 0) {
      return { min: 0, max: 500000 };
    }
    
    const prices = products.map(p => p.price);
    return {
      min: Math.floor(Math.min(...prices) / 1000) * 1000,
      max: Math.ceil(Math.max(...prices) / 1000) * 1000
    };
  }, [products]);

  /**
   * Función para filtrar productos según los filtros aplicados
   */
  const filterProducts = useCallback((productsToFilter, currentFilters) => {
    if (!productsToFilter || productsToFilter.length === 0) {
      return [];
    }

    let result = [...productsToFilter];

    // Filtro por marca de vehículo
    if (currentFilters.selectedBrand && currentFilters.selectedBrand !== '') {
      result = result.filter(product => 
        product.compatibleBrands && 
        product.compatibleBrands.includes(currentFilters.selectedBrand)
      );
    }

    // Filtro por modelo de vehículo
    if (currentFilters.selectedModel && currentFilters.selectedModel !== '') {
      result = result.filter(product =>
        product.compatibleModels && 
        product.compatibleModels.some(model => 
          model.toLowerCase().includes(currentFilters.selectedModel.toLowerCase())
        )
      );
    }

    // Filtro por año de vehículo
    if (currentFilters.selectedYear && currentFilters.selectedYear !== '') {
      result = result.filter(product =>
        product.compatibleYears && 
        product.compatibleYears.some(yearRange => {
          const selectedYear = currentFilters.selectedYear.toString();
          // Manejar rangos como "2018-2022" o años individuales "2020"
          if (typeof yearRange === 'string' && yearRange.includes('-')) {
            const [startYear, endYear] = yearRange.split('-').map(y => parseInt(y));
            const yearNum = parseInt(selectedYear);
            return yearNum >= startYear && yearNum <= endYear;
          }
          return yearRange.toString() === selectedYear;
        })
      );
    }

    // Filtro por categoría principal
    if (currentFilters.selectedCategory && currentFilters.selectedCategory !== '') {
      result = result.filter(product =>
        product.category && 
        product.category.toLowerCase() === currentFilters.selectedCategory.toLowerCase()
      );
    }

    // Filtro por subcategorías
    if (currentFilters.selectedSubcategories && currentFilters.selectedSubcategories.length > 0) {
      result = result.filter(product =>
        product.subcategory && 
        currentFilters.selectedSubcategories.some(sub =>
          sub.toLowerCase() === product.subcategory.toLowerCase()
        )
      );
    }

    // Filtro por rango de precios
    const minPrice = currentFilters.minPrice ?? 0;
    const maxPrice = currentFilters.maxPrice ?? 500000;
    if (minPrice > 0 || maxPrice < 500000) {
      result = result.filter(product =>
        product.price >= minPrice && product.price <= maxPrice
      );
    }

    // Filtro solo productos en stock
    if (currentFilters.inStockOnly) {
      result = result.filter(product => product.stock > 0);
    }

    // Filtro por búsqueda de texto
    if (currentFilters.searchQuery && currentFilters.searchQuery.trim() !== '') {
      const query = currentFilters.searchQuery.toLowerCase().trim();
      result = result.filter(product =>
        (product.name && product.name.toLowerCase().includes(query)) ||
        (product.description && product.description.toLowerCase().includes(query)) ||
        (product.sku && product.sku.toLowerCase().includes(query)) ||
        (product.brand && product.brand.toLowerCase().includes(query))
      );
    }

    // Ordenamiento
    switch (currentFilters.sortBy) {
      case 'price-asc':
        result.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        result.sort((a, b) => b.price - a.price);
        break;
      case 'newest':
        result.sort((a, b) => {
          const dateA = new Date(a.createdAt || 0);
          const dateB = new Date(b.createdAt || 0);
          return dateB - dateA;
        });
        break;
      case 'discount':
        result.sort((a, b) => (b.discount || 0) - (a.discount || 0));
        break;
      case 'relevance':
      default:
        // Los productos destacados primero
        result.sort((a, b) => {
          if (a.isFeatured && !b.isFeatured) return -1;
          if (!a.isFeatured && b.isFeatured) return 1;
          return 0;
        });
        break;
    }

    return result;
  }, []);

  /**
   * Efecto para aplicar filtros cuando cambian
   */
  useEffect(() => {
    // Simular procesamiento con debounce
    const timer = setTimeout(() => {
      const filtered = filterProducts(products, filters);
      setFilteredProducts(filtered);
    }, 100);

    return () => clearTimeout(timer);
  }, [products, filters, filterProducts]);

  /**
   * Actualizar un filtro específico
   */
  const updateFilter = useCallback((filterName, value) => {
    setFilters(prev => ({
      ...prev,
      [filterName]: value
    }));
  }, [setFilters]);

  /**
   * Actualizar múltiples filtros a la vez
   */
  const updateFilters = useCallback((newFilters) => {
    setFilters(prev => ({
      ...prev,
      ...newFilters
    }));
  }, [setFilters]);

  /**
   * Resetear todos los filtros
   */
  const resetFilters = useCallback(() => {
    setFilters(initialFilterState);
  }, [setFilters]);

  /**
   * Resetear filtros de vehículo en cascada
   */
  const resetVehicleFilters = useCallback((level = 'all') => {
    setFilters(prev => {
      const newFilters = { ...prev };
      
      if (level === 'all' || level === 'brand') {
        newFilters.selectedBrand = '';
        newFilters.selectedModel = '';
        newFilters.selectedYear = '';
      } else if (level === 'model') {
        newFilters.selectedModel = '';
        newFilters.selectedYear = '';
      } else if (level === 'year') {
        newFilters.selectedYear = '';
      }
      
      return newFilters;
    });
  }, [setFilters]);

  /**
   * Agregar/quitar subcategoría
   */
  const toggleSubcategory = useCallback((subcategory) => {
    setFilters(prev => {
      const subcategories = prev.selectedSubcategories;
      const exists = subcategories.includes(subcategory);
      
      return {
        ...prev,
        selectedSubcategories: exists
          ? subcategories.filter(s => s !== subcategory)
          : [...subcategories, subcategory]
      };
    });
  }, [setFilters]);

  /**
   * Contar filtros activos
   */
  const activeFiltersCount = useMemo(() => {
    let count = 0;
    if (filters.selectedBrand) count++;
    if (filters.selectedModel) count++;
    if (filters.selectedYear) count++;
    if (filters.selectedCategory) count++;
    if (filters.selectedSubcategories.length > 0) count++;
    if (filters.minPrice > priceRange.min || filters.maxPrice < priceRange.max) count++;
    if (filters.inStockOnly) count++;
    if (filters.searchQuery) count++;
    return count;
  }, [filters, priceRange]);

  /**
   * Verificar si hay filtros aplicados
   */
  const hasActiveFilters = useMemo(() => {
    return activeFiltersCount > 0;
  }, [activeFiltersCount]);

  return {
    // Estado
    filters,
    filteredProducts,
    priceRange,
    
    // Métodos
    updateFilter,
    updateFilters,
    resetFilters,
    resetVehicleFilters,
    toggleSubcategory,
    
    // Estadísticas
    totalProducts: products.length,
    filteredCount: filteredProducts.length,
    activeFiltersCount,
    hasActiveFilters
  };
}

export default useProductFilters;
