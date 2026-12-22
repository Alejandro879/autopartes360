import React, { useCallback } from 'react';
import Checkbox from '../../ui/Checkbox';
import CollapsibleSection from '../CollapsibleSection';

/**
 * Componente StockFilter - Filtro de disponibilidad de stock
 * @param {Object} props
 * @param {Object} props.filters - Estado actual de los filtros
 * @param {Function} props.onFilterChange - Función para actualizar un filtro
 * @param {boolean} props.isExpanded - Si la sección está expandida
 * @param {Function} props.onToggle - Función para toggle de expansión
 */
const StockFilter = ({
    filters,
    onFilterChange,
    isExpanded,
    onToggle
}) => {
    // Manejar cambio de filtro de stock
    const handleStockChange = useCallback((checked) => {
        onFilterChange('inStockOnly', checked);
    }, [onFilterChange]);

    return (
        <CollapsibleSection
            title="Disponibilidad"
            id="stock"
            isExpanded={isExpanded}
            onToggle={onToggle}
        >
            <Checkbox
                label="Solo productos en stock"
                checked={filters.inStockOnly || false}
                onChange={handleStockChange}
            />
        </CollapsibleSection>
    );
};

export default StockFilter;
