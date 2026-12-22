import React, { useCallback } from 'react';
import { DollarSign } from 'lucide-react';
import CollapsibleSection from '../CollapsibleSection';

/**
 * Formatea un precio en formato CLP
 * @param {number} price - Precio a formatear
 * @returns {string} Precio formateado
 */
const formatPrice = (price) => {
    return new Intl.NumberFormat('es-CL', {
        style: 'currency',
        currency: 'CLP',
        minimumFractionDigits: 0
    }).format(price);
};

/**
 * Componente PriceFilter - Filtro de rango de precios
 * @param {Object} props
 * @param {Object} props.filters - Estado actual de los filtros
 * @param {Function} props.onFilterChange - Función para actualizar un filtro
 * @param {boolean} props.isExpanded - Si la sección está expandida
 * @param {Function} props.onToggle - Función para toggle de expansión
 * @param {Object} props.priceRange - Rango de precios {min, max}
 */
const PriceFilter = ({
    filters,
    onFilterChange,
    isExpanded,
    onToggle,
    priceRange = { min: 0, max: 500000 }
}) => {
    // Manejar cambio de precio mínimo
    const handleMinPriceChange = useCallback((e) => {
        const value = parseInt(e.target.value);
        onFilterChange('minPrice', value);
    }, [onFilterChange]);

    // Manejar cambio de precio máximo
    const handleMaxPriceChange = useCallback((e) => {
        const value = parseInt(e.target.value);
        onFilterChange('maxPrice', value);
    }, [onFilterChange]);

    const minPrice = filters.minPrice ?? priceRange.min;
    const maxPrice = filters.maxPrice ?? priceRange.max;

    return (
        <CollapsibleSection
            title="Rango de Precio"
            id="price"
            isExpanded={isExpanded}
            onToggle={onToggle}
        >
            <div className="space-y-3">
                {/* Display del rango actual */}
                <div className="flex items-center gap-2">
                    <DollarSign className="w-4 h-4 text-gray-500" />
                    <span className="text-sm text-gray-700">
                        {formatPrice(minPrice)} - {formatPrice(maxPrice)}
                    </span>
                </div>

                {/* Slider precio mínimo */}
                <div className="space-y-2">
                    <label className="text-xs text-gray-600">Precio mínimo</label>
                    <input
                        type="range"
                        min={priceRange.min}
                        max={priceRange.max}
                        step="5000"
                        value={minPrice}
                        onChange={handleMinPriceChange}
                        className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-red-600"
                    />
                </div>

                {/* Slider precio máximo */}
                <div className="space-y-2">
                    <label className="text-xs text-gray-600">Precio máximo</label>
                    <input
                        type="range"
                        min={priceRange.min}
                        max={priceRange.max}
                        step="5000"
                        value={maxPrice}
                        onChange={handleMaxPriceChange}
                        className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-red-600"
                    />
                </div>
            </div>
        </CollapsibleSection>
    );
};

export default PriceFilter;
