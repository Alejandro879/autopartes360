import React, { useState, useCallback } from 'react';
import { motion } from 'framer-motion';
import { Filter, X, RotateCcw } from 'lucide-react';
import Button from '../ui/Button';
import {
    VehicleFilter,
    CategoryFilter,
    PriceFilter,
    StockFilter
} from './filters';

/**
 * Componente FilterSidebar - Barra lateral con todos los filtros
 * 
 * @param {Object} props
 * @param {Object} props.filters - Estado actual de los filtros
 * @param {Function} props.onFilterChange - Función para actualizar un filtro específico
 * @param {Function} props.onResetFilters - Función para resetear todos los filtros
 * @param {number} props.activeFiltersCount - Cantidad de filtros activos
 * @param {boolean} props.isMobileOpen - Si el sidebar móvil está abierto
 * @param {Function} props.onMobileClose - Función para cerrar el sidebar móvil
 * @param {Object} props.priceRange - Rango de precios {min, max}
 */
const FilterSidebar = ({
    filters,
    onFilterChange,
    onResetFilters,
    activeFiltersCount = 0,
    isMobileOpen = false,
    onMobileClose,
    priceRange = { min: 0, max: 0 },
    marcaFija = ''
}) => {
    // Estado de secciones colapsables
    const [expandedSections, setExpandedSections] = useState({
        vehicle: true,
        category: true,
        price: true,
        stock: true
    });

    // Toggle sección expandida
    const toggleSection = useCallback((section) => {
        setExpandedSections(prev => ({
            ...prev,
            [section]: !prev[section]
        }));
    }, []);

    // Crear componentes motion
    const MotionDiv = motion.div;
    const MotionAside = motion.aside;

    // Contenido del sidebar
    const sidebarContent = (
        <div className="h-full min-h-0 flex flex-col bg-white">
            {/* Header */}
            <div className="flex items-center justify-between p-4 border-b border-gray-200">
                <div className="flex items-center gap-2">
                    <Filter className="w-5 h-5 text-gray-700" />
                    <h2 className="text-lg font-bold text-gray-900">Filtros</h2>
                    {activeFiltersCount > 0 && (
                        <span className="bg-red-600 text-white text-xs font-bold px-2 py-1 rounded-full">
                            {activeFiltersCount}
                        </span>
                    )}
                </div>
                {isMobileOpen && (
                    <button
                        onClick={onMobileClose}
                        className="lg:hidden"
                        aria-label="Cerrar filtros"
                    >
                        <X className="w-6 h-6 text-gray-500" />
                    </button>
                )}
            </div>

            {/* Filtros */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
                {/* Filtros de Vehículo */}
                <VehicleFilter
                    marcaFija={marcaFija}
                    filters={filters}
                    onFilterChange={onFilterChange}
                    isExpanded={expandedSections.vehicle}
                    onToggle={toggleSection}
                />

                {/* Filtros de Categoría */}
                <CategoryFilter
                    filters={filters}
                    onFilterChange={onFilterChange}
                    isExpanded={expandedSections.category}
                    onToggle={toggleSection}
                />

                {/* Filtro de Precio */}
                <PriceFilter
                    filters={filters}
                    onFilterChange={onFilterChange}
                    isExpanded={expandedSections.price}
                    onToggle={toggleSection}
                    priceRange={priceRange}
                />

                {/* Filtro de Stock */}
                <StockFilter
                    filters={filters}
                    onFilterChange={onFilterChange}
                    isExpanded={expandedSections.stock}
                    onToggle={toggleSection}
                />
            </div>

            {/* Footer con botón de reset */}
            <div className="p-4 border-t border-gray-200">
                <Button
                    variant="outline"
                    size="md"
                    icon={<RotateCcw className="w-4 h-4" />}
                    onClick={onResetFilters}
                    disabled={activeFiltersCount === 0}
                    className="w-full"
                >
                    Limpiar Filtros
                </Button>
            </div>
        </div>
    );

    // Desktop: Sidebar fijo
    if (!isMobileOpen) {
        return (
            <aside className="hidden lg:flex flex-col w-72 shrink-0 max-h-[calc(100vh-2rem)] sticky top-4 overflow-hidden rounded-lg shadow-lg border border-gray-200">
                {sidebarContent}
            </aside>
        );
    }

    // Mobile: Modal/Drawer
    return (
        <>
            {/* Overlay */}
            <MotionDiv
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
                onClick={onMobileClose}
            />

            {/* Drawer */}
            <MotionAside
                initial={{ x: '-100%' }}
                animate={{ x: 0 }}
                exit={{ x: '-100%' }}
                transition={{ type: 'spring', damping: 20 }}
                className="fixed left-0 top-0 h-full w-80 z-50 lg:hidden shadow-2xl"
            >
                {sidebarContent}
            </MotionAside>
        </>
    );
};

export default FilterSidebar;
