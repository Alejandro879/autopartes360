import React, { useState, useEffect, useCallback } from 'react';
import { Helmet } from 'react-helmet-async';
import { AnimatePresence } from 'framer-motion';
import { Filter, Search, X } from 'lucide-react';
import FilterSidebar from './FilterSidebar';
import SortControls from './SortControls';
import ProductGrid from './ProductGrid';
import Button from '../ui/Button';
import { useProductFilters } from '../../hooks/useProductFilters';
import productsData from '../../data/products.json';

/**
 * Componente ProductCatalog - Componente principal del catálogo
 */
const ProductCatalog = () => {
    // Cargar productos desde JSON
    const [products, setProducts] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);

    // Hook de filtros
    const {
        filters,
        filteredProducts,
        priceRange,
        updateFilter,
        resetFilters,
        filteredCount,
        activeFiltersCount,
        hasActiveFilters
    } = useProductFilters(products);

    // Cargar productos al montar el componente
    useEffect(() => {
        // Simular carga de datos
        const loadProducts = async () => {
            setIsLoading(true);
            try {
                // En producción, esto podría ser una llamada a API
                await new Promise(resolve => setTimeout(resolve, 500));
                setProducts(productsData);
            } catch (error) {
                console.error('Error loading products:', error);
            } finally {
                setIsLoading(false);
            }
        };

        loadProducts();
    }, []);

    // Manejar agregar al carrito (por implementar)
    const handleAddToCart = useCallback((product) => {
        console.log('Agregar al carrito:', product);
        // TODO: Implementar lógica de carrito
        alert(`${product.name} agregado al carrito`);
    }, []);

    // Manejar ver detalles (por implementar)
    const handleViewDetails = useCallback((product) => {
        console.log('Ver detalles:', product);
        // TODO: Implementar modal o navegación a página de detalles
        alert(`Ver detalles de: ${product.name}`);
    }, []);

    // Manejar cambio de filtros
    const handleFilterChange = useCallback((filterName, value) => {
        console.log(`Filter changed 2: ${filterName} = ${value}`);
        updateFilter(filterName, value);
    }, [updateFilter]);

    // Manejar cambio de ordenamiento
    const handleSortChange = useCallback((sortValue) => {
        updateFilter('sortBy', sortValue);
    }, [updateFilter]);

    // Manejar búsqueda
    const handleSearchChange = useCallback((e) => {
        updateFilter('searchQuery', e.target.value);
    }, [updateFilter]);

    // Limpiar búsqueda
    const clearSearch = useCallback(() => {
        updateFilter('searchQuery', '');
    }, [updateFilter]);

    // Cerrar filtro móvil
    const closeMobileFilter = useCallback(() => {
        setIsMobileFilterOpen(false);
    }, []);

    // Abrir filtro móvil
    const openMobileFilter = useCallback(() => {
        setIsMobileFilterOpen(true);
    }, []);

    return (
        <>
            {/* SEO Meta Tags */}
            <Helmet>
                <title>Catálogo de Repuestos - Autopartes360</title>
                <meta
                    name="description"
                    content="Encuentra repuestos originales y alternativos para CHERY, MG, FOTON, MAXUS, CHANGAN y CHEVROLET. Envío gratis en Chile."
                />
                <meta
                    name="keywords"
                    content="repuestos automotrices, autopartes chile, repuestos chery, repuestos mg, repuestos maxus"
                />
            </Helmet>

            {/* Contenedor Principal */}
            <div className="min-h-screen bg-gray-50">
                {/* Header del Catálogo */}
                <div className="bg-gradient-to-r from-gray-900 to-gray-800 text-white py-12">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="animate-fade-in">
                            <h1 className="text-3xl md:text-4xl font-bold mb-2">
                                Catálogo de Repuestos
                            </h1>
                            <p className="text-gray-300 text-lg">
                                Encuentra el repuesto perfecto para tu vehículo
                            </p>
                        </div>

                        {/* Barra de búsqueda */}
                        <div className="mt-6 relative max-w-2xl animate-fade-in-delay">
                            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                            <input
                                type="text"
                                placeholder="Buscar por nombre, SKU, marca..."
                                value={filters.searchQuery}
                                onChange={handleSearchChange}
                                className="w-full pl-12 pr-12 py-3 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-red-500"
                            />
                            {filters.searchQuery && (
                                <button
                                    onClick={clearSearch}
                                    className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                                >
                                    <X className="w-5 h-5" />
                                </button>
                            )}
                        </div>
                    </div>
                </div>

                {/* Contenido Principal */}
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                    <div className="flex flex-col lg:flex-row gap-8">
                        {/* Sidebar de Filtros - Desktop */}
                        <FilterSidebar
                            filters={filters}
                            onFilterChange={handleFilterChange}
                            onResetFilters={resetFilters}
                            activeFiltersCount={activeFiltersCount}
                            isMobileOpen={false}
                            priceRange={priceRange}
                        />

                        {/* Sidebar de Filtros - Mobile */}
                        <AnimatePresence>
                            {isMobileFilterOpen && (
                                <FilterSidebar
                                    filters={filters}
                                    onFilterChange={handleFilterChange}
                                    onResetFilters={resetFilters}
                                    activeFiltersCount={activeFiltersCount}
                                    isMobileOpen={true}
                                    onMobileClose={closeMobileFilter}
                                    priceRange={priceRange}
                                />
                            )}
                        </AnimatePresence>

                        {/* Área de Productos */}
                        <div className="flex-1 min-w-0">
                            {/* Botón de filtros móvil */}
                            <div className="lg:hidden mb-4">
                                <Button
                                    variant="outline"
                                    size="md"
                                    icon={<Filter className="w-4 h-4" />}
                                    onClick={openMobileFilter}
                                    className="w-full"
                                >
                                    Filtros
                                    {activeFiltersCount > 0 && (
                                        <span className="ml-2 bg-red-600 text-white text-xs font-bold px-2 py-0.5 rounded-full">
                                            {activeFiltersCount}
                                        </span>
                                    )}
                                </Button>
                            </div>

                            {/* Filtros activos */}
                            {hasActiveFilters && (
                                <div className="mb-4 flex flex-wrap gap-2 animate-fade-in">
                                    {filters.selectedBrand && (
                                        <span className="inline-flex items-center gap-1 px-3 py-1 bg-red-100 text-red-800 text-sm rounded-full">
                                            Marca: {filters.selectedBrand}
                                            <button
                                                onClick={() => handleFilterChange('selectedBrand', '')}
                                                className="hover:bg-red-200 rounded-full p-0.5"
                                            >
                                                <X className="w-3 h-3" />
                                            </button>
                                        </span>
                                    )}
                                    {filters.selectedModel && (
                                        <span className="inline-flex items-center gap-1 px-3 py-1 bg-red-100 text-red-800 text-sm rounded-full">
                                            Modelo: {filters.selectedModel}
                                            <button
                                                onClick={() => handleFilterChange('selectedModel', '')}
                                                className="hover:bg-red-200 rounded-full p-0.5"
                                            >
                                                <X className="w-3 h-3" />
                                            </button>
                                        </span>
                                    )}
                                    {filters.selectedCategory && (
                                        <span className="inline-flex items-center gap-1 px-3 py-1 bg-red-100 text-red-800 text-sm rounded-full">
                                            {filters.selectedCategory}
                                            <button
                                                onClick={() => handleFilterChange('selectedCategory', '')}
                                                className="hover:bg-red-200 rounded-full p-0.5"
                                            >
                                                <X className="w-3 h-3" />
                                            </button>
                                        </span>
                                    )}
                                </div>
                            )}

                            {/* Controles de ordenamiento */}
                            <div className="mb-6">
                                <SortControls
                                    sortBy={filters.sortBy}
                                    onSortChange={handleSortChange}
                                    totalProducts={filteredCount}
                                />
                            </div>

                            {/* Grid de productos */}
                            <ProductGrid
                                products={filteredProducts}
                                isLoading={isLoading}
                                onAddToCart={handleAddToCart}
                                onViewDetails={handleViewDetails}
                                itemsPerPage={12}
                            />
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default ProductCatalog;
